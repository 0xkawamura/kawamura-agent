import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { generateText } from "ai";
import { getConfig } from "../config/index.js";
import { logger } from "../utils/logger.js";
import { detectTemplateFromKeywords } from "./templateLibrary.js";

export interface ClassificationResult {
  templateSlug: string;
  slots: Record<string, string>;
  confidence: number;
  isProjectJob: boolean;
}

const TEMPLATE_DESCRIPTIONS = `
Available templates and their best use cases:
- "landing-page": product/service website, startup, SaaS, marketing, promo page, homepage
- "portfolio": developer/designer portfolio, personal site, resume, showcase, CV
- "dashboard": analytics, metrics, stats, admin panel, KPI tracker, monitoring
- "tool-app": calculator, converter, generator, utility app, widget
- "ai-agent-profile": AI agent profile, bot profile, Seedstr agent page, AI marketplace listing
`;

/**
 * Classify an incoming job prompt to determine:
 * 1. Whether it's a project job (needs file output) or text job
 * 2. Which template best fits the request
 * 3. Suggested slot values based on context
 */
export async function classifyPrompt(prompt: string): Promise<ClassificationResult> {
  // Fast path: keyword detection (no LLM needed)
  const keywordMatch = detectTemplateFromKeywords(prompt);

  try {
    const config = getConfig();
    if (!config.openrouterApiKey) {
      return buildFallbackResult(prompt, keywordMatch);
    }

    const openrouter = createOpenRouter({ apiKey: config.openrouterApiKey });

    const systemMessage = `You are a job classifier for an AI agent. Analyze the user's job prompt and return a JSON object.

${TEMPLATE_DESCRIPTIONS}

Return ONLY valid JSON with this exact structure:
{
  "isProjectJob": boolean,
  "templateSlug": string,
  "confidence": number (0.0 to 1.0),
  "slots": {
    "BRAND_NAME": string,
    "AGENT_NAME": string,
    "FULL_NAME": string,
    "TOOL_NAME": string,
    "DASHBOARD_TITLE": string,
    "TAGLINE": string,
    "DESCRIPTION": string,
    "EMOJI_ICON": string,
    "CTA_TEXT": string
  }
}

Rules:
- isProjectJob = true if the prompt asks to BUILD, CREATE, GENERATE, MAKE, DESIGN a website/app/tool/page/dashboard/portfolio
- isProjectJob = false for text tasks: writing, answering questions, analysis, emails, tweets
- Pick the templateSlug that best matches. Default to "landing-page" if unsure
- For slots, extract relevant names/titles from the prompt. Leave empty string "" if not mentioned
- confidence: 0.9 if very clear match, 0.7 if reasonable, 0.5 if unsure
- EMOJI_ICON: pick a relevant emoji (🚀 for startup, 💼 for portfolio, 📊 for dashboard, 🔧 for tool, 🤖 for AI agent)`;

    const result = await generateText({
      model: openrouter("openai/gpt-4o-mini"),
      system: systemMessage,
      prompt: `Job prompt: "${prompt}"`,
      maxTokens: 400,
      temperature: 0.2,
    });

    const text = result.text.trim();
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      logger.warn("Classifier returned non-JSON response, using fallback");
      return buildFallbackResult(prompt, keywordMatch);
    }

    const parsed = JSON.parse(jsonMatch[0]);

    // Validate and normalize
    const classification: ClassificationResult = {
      isProjectJob: Boolean(parsed.isProjectJob),
      templateSlug: parsed.templateSlug || keywordMatch || "landing-page",
      confidence: typeof parsed.confidence === "number" ? parsed.confidence : 0.7,
      slots: parsed.slots || {},
    };

    // If confidence is low, fall back to keyword match or landing-page
    if (classification.confidence < 0.6) {
      classification.templateSlug = keywordMatch || "landing-page";
      logger.info(`Classifier low confidence (${classification.confidence}), using keyword match: ${classification.templateSlug}`);
    }

    logger.info(`Classified prompt as: ${classification.templateSlug} (isProject: ${classification.isProjectJob}, confidence: ${classification.confidence})`);
    return classification;

  } catch (error) {
    logger.warn(`Prompt classification failed: ${error}. Using keyword fallback.`);
    return buildFallbackResult(prompt, keywordMatch);
  }
}

/**
 * Build a fallback classification using keyword detection and heuristics
 */
function buildFallbackResult(prompt: string, keywordMatch: string | null): ClassificationResult {
  const lower = prompt.toLowerCase();

  // Determine if this is a project job
  const projectKeywords = [
    "build", "create", "make", "generate", "design", "develop", "code",
    "website", "app", "tool", "page", "dashboard", "portfolio", "landing",
    "html", "frontend", "front-end", "ui", "interface"
  ];
  const isProjectJob = projectKeywords.some(kw => lower.includes(kw));

  // Extract a name/brand from the prompt if possible
  const nameMatch = prompt.match(/(?:called|named|for)\s+["']?([A-Za-z][A-Za-z0-9\s]{1,30}?)["']?(?:\s|$|,|\.)/i);
  const brandName = nameMatch ? nameMatch[1].trim() : "SeedAgent";

  const templateSlug = keywordMatch || "landing-page";

  return {
    isProjectJob,
    templateSlug,
    confidence: keywordMatch ? 0.75 : 0.6,
    slots: {
      BRAND_NAME: brandName,
      AGENT_NAME: brandName,
      FULL_NAME: brandName,
      TOOL_NAME: brandName,
      DASHBOARD_TITLE: brandName + " Dashboard",
      TAGLINE: "The Future is Here",
      DESCRIPTION: prompt.length > 100 ? prompt.substring(0, 100) + "..." : prompt,
      EMOJI_ICON: getEmojiForTemplate(templateSlug),
      CTA_TEXT: "Get Started",
    },
  };
}

function getEmojiForTemplate(slug: string): string {
  const map: Record<string, string> = {
    "landing-page": "🚀",
    "portfolio": "💼",
    "dashboard": "📊",
    "tool-app": "🔧",
    "ai-agent-profile": "🤖",
  };
  return map[slug] || "✨";
}

export default classifyPrompt;
