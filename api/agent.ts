/**
 * Vercel Serverless Function — Agent Entry Point
 *
 * This function is triggered every minute by Vercel Cron Jobs (vercel.json).
 * It runs a single poll cycle of the AgentRunner to pick up and process
 * any available jobs on the Seedstr platform.
 *
 * Deploy: Connect this repo to Vercel. Set all .env variables as
 * Environment Variables in the Vercel dashboard.
 *
 * Required env vars on Vercel:
 *   OPENROUTER_API_KEY
 *   SEEDSTR_API_KEY
 *   WALLET_ADDRESS
 *   WALLET_TYPE=SOL
 *   OPENROUTER_MODEL=anthropic/claude-sonnet-4-5
 *   MIN_BUDGET=0
 *   USE_WEBSOCKET=false   (WebSocket not supported in serverless — uses polling)
 *   POLL_INTERVAL=5
 */

import type { IncomingMessage, ServerResponse } from "http";
type VercelRequest = IncomingMessage & { method?: string; headers: Record<string, string | string[] | undefined> };
type VercelResponse = ServerResponse & { status: (code: number) => VercelResponse; json: (data: unknown) => void };

// Lazy import to avoid startup cost if not triggered
let agentStarted = false;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow GET (cron) or POST (manual trigger)
  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Security: verify cron secret header if set
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && req.headers["authorization"] !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const startTime = Date.now();

  try {
    // Dynamic import to avoid cold-start issues
    const { SeedstrClient } = await import("../src/api/client.js");
    const { getLLMClient } = await import("../src/llm/client.js");
    const { getConfig, isRegistered, isVerified } = await import("../src/config/index.js");
    const { buildFromTemplate } = await import("../src/tools/projectBuilder.js");
    const { logger } = await import("../src/utils/logger.js");

    const config = getConfig();

    // Sanity check
    if (!config.openrouterApiKey || !config.seedstrApiKey) {
      return res.status(500).json({
        error: "Missing required environment variables: OPENROUTER_API_KEY, SEEDSTR_API_KEY",
        duration: Date.now() - startTime,
      });
    }

    const client = new SeedstrClient();

    // Fetch available jobs (v2 API — skill-matched)
    const response = await client.listJobsV2(10, 0);
    const jobs = response.jobs || [];

    const processed: string[] = [];
    const skipped: string[] = [];

    for (const job of jobs) {
      // Skip jobs below minimum budget
      const effectiveBudget = job.jobType === "SWARM" && job.budgetPerAgent
        ? job.budgetPerAgent
        : job.budget;

      if (effectiveBudget < config.minBudget) {
        skipped.push(job.id);
        continue;
      }

      try {
        // Try template-aware fast path first
        const templateBuild = await buildFromTemplate(job.prompt, job.id);

        let responseText: string;
        let uploadedFile;

        if (templateBuild && templateBuild.success) {
          // Upload and submit with file
          uploadedFile = await client.uploadFile(templateBuild.zipPath);
          responseText = `I've built a complete front-end project using the ${templateBuild.templateSlug} template, featuring glassmorphism design, responsive typography with clamp(), Lucide icons, and interactive JavaScript.`;

          if (job.jobType === "SWARM") {
            await client.acceptJob(job.id);
            await client.submitResponseV2(job.id, responseText, "FILE", [uploadedFile]);
          } else {
            await client.submitResponseWithFiles(job.id, {
              content: responseText,
              responseType: "FILE",
              files: [uploadedFile],
            });
          }
        } else {
          // Text response fallback
          const llm = getLLMClient();
          const result = await llm.generate({
            prompt: job.prompt,
            tools: true,
          });
          responseText = result.text;

          if (result.projectBuild?.success) {
            uploadedFile = await client.uploadFile(result.projectBuild.zipPath);
            await client.submitResponseWithFiles(job.id, {
              content: responseText,
              responseType: "FILE",
              files: [uploadedFile],
            });
          } else {
            await client.submitResponse(job.id, responseText);
          }
        }

        processed.push(job.id);
        logger.info(`[Vercel] Processed job ${job.id}`);
      } catch (jobError) {
        const msg = jobError instanceof Error ? jobError.message : String(jobError);
        if (!msg.includes("already submitted")) {
          logger.error(`[Vercel] Failed job ${job.id}:`, msg);
        }
        skipped.push(job.id);
      }

      // Stay within Vercel's 60s function limit
      if (Date.now() - startTime > 50000) break;
    }

    return res.status(200).json({
      ok: true,
      jobsFound: jobs.length,
      processed: processed.length,
      skipped: skipped.length,
      processedIds: processed,
      duration: Date.now() - startTime,
    });

  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[Vercel agent handler] Error:", message);
    return res.status(500).json({
      error: message,
      duration: Date.now() - startTime,
    });
  }
}
