import { mkdirSync, writeFileSync, existsSync, rmSync, readdirSync, statSync, readFileSync } from "fs";
import { join, dirname, basename } from "path";
import { tmpdir } from "os";
import { randomUUID } from "crypto";
import archiver from "archiver";
import { createWriteStream } from "fs";
import { logger } from "../utils/logger.js";
import { classifyPrompt, type ClassificationResult } from "./promptClassifier.js";
import { getTemplate } from "./templateLibrary.js";
import { validateProjectFiles, formatValidationErrors } from "./validator.js";

export interface ProjectFile {
  path: string; // Relative path within the project (e.g., "src/index.html")
  content: string; // File content
}

export interface ProjectBuildResult {
  success: boolean;
  projectDir: string;
  zipPath: string;
  files: string[];
  totalSize: number;
  error?: string;
}

/**
 * ProjectBuilder - Creates project files and packages them into a zip
 */
export class ProjectBuilder {
  private projectDir: string;
  private files: Map<string, string> = new Map();

  constructor(projectName?: string) {
    const name = projectName || `project-${randomUUID().slice(0, 8)}`;
    this.projectDir = join(tmpdir(), "seedstr-builds", name);
    
    // Clean up if exists
    if (existsSync(this.projectDir)) {
      rmSync(this.projectDir, { recursive: true, force: true });
    }
    
    // Create project directory
    mkdirSync(this.projectDir, { recursive: true });
    logger.debug(`Created project directory: ${this.projectDir}`);
  }

  /**
   * Add a file to the project
   */
  addFile(relativePath: string, content: string): void {
    // Normalize path separators
    const normalizedPath = relativePath.replace(/\\/g, "/");
    this.files.set(normalizedPath, content);
    
    // Write file to disk
    const fullPath = join(this.projectDir, normalizedPath);
    const dir = dirname(fullPath);
    
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }
    
    writeFileSync(fullPath, content, "utf-8");
    logger.debug(`Added file: ${normalizedPath} (${content.length} bytes)`);
  }

  /**
   * Add multiple files at once
   */
  addFiles(files: ProjectFile[]): void {
    for (const file of files) {
      this.addFile(file.path, file.content);
    }
  }

  /**
   * Get list of all files in the project
   */
  getFiles(): string[] {
    return Array.from(this.files.keys());
  }

  /**
   * Get the project directory path
   */
  getProjectDir(): string {
    return this.projectDir;
  }

  /**
   * Calculate total size of all files
   */
  private getTotalSize(): number {
    let total = 0;
    for (const content of this.files.values()) {
      total += Buffer.byteLength(content, "utf-8");
    }
    return total;
  }

  /**
   * Package the project into a zip file
   */
  async createZip(zipName?: string): Promise<ProjectBuildResult> {
    const name = zipName || `${basename(this.projectDir)}.zip`;
    const zipPath = join(dirname(this.projectDir), name);

    return new Promise((resolve) => {
      try {
        const output = createWriteStream(zipPath);
        const archive = archiver("zip", {
          zlib: { level: 9 }, // Maximum compression
        });

        output.on("close", () => {
          logger.debug(`Created zip: ${zipPath} (${archive.pointer()} bytes)`);
          resolve({
            success: true,
            projectDir: this.projectDir,
            zipPath,
            files: this.getFiles(),
            totalSize: archive.pointer(),
          });
        });

        archive.on("error", (err) => {
          logger.error("Archive error:", err);
          resolve({
            success: false,
            projectDir: this.projectDir,
            zipPath: "",
            files: this.getFiles(),
            totalSize: 0,
            error: err.message,
          });
        });

        archive.pipe(output);

        // Add all files in the project directory
        archive.directory(this.projectDir, false);

        archive.finalize();
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        logger.error("Failed to create zip:", message);
        resolve({
          success: false,
          projectDir: this.projectDir,
          zipPath: "",
          files: this.getFiles(),
          totalSize: 0,
          error: message,
        });
      }
    });
  }

  /**
   * Clean up the project directory
   */
  cleanup(): void {
    try {
      if (existsSync(this.projectDir)) {
        rmSync(this.projectDir, { recursive: true, force: true });
        logger.debug(`Cleaned up project directory: ${this.projectDir}`);
      }
    } catch (error) {
      logger.error("Failed to cleanup project directory:", error);
    }
  }
}

/**
 * Build a project from a list of files and return the zip path
 */
export async function buildProject(
  projectName: string,
  files: ProjectFile[]
): Promise<ProjectBuildResult> {
  const builder = new ProjectBuilder(projectName);
  builder.addFiles(files);
  return builder.createZip();
}

/**
 * Get the zip file as a Buffer for uploading
 */
export function getZipBuffer(zipPath: string): Buffer {
  return readFileSync(zipPath);
}

/**
 * Clean up a project's files and zip
 */
export function cleanupProject(projectDir: string, zipPath?: string): void {
  try {
    if (existsSync(projectDir)) {
      rmSync(projectDir, { recursive: true, force: true });
    }
    if (zipPath && existsSync(zipPath)) {
      rmSync(zipPath, { force: true });
    }
  } catch (error) {
    logger.error("Failed to cleanup:", error);
  }
}

export default ProjectBuilder;

// ─────────────────────────────────────────────────────────────────────────────
// Template-aware pipeline
// ─────────────────────────────────────────────────────────────────────────────

export interface TemplateBuildResult extends ProjectBuildResult {
  templateSlug: string;
  classification: ClassificationResult;
  validationPassed: boolean;
}

/**
 * Fill template slots using classification result + raw prompt context.
 * Any slots not filled by the classifier are populated with sensible defaults.
 */
function fillSlots(templateFiles: Record<string, string>, slots: Record<string, string>, prompt: string): Record<string, string> {
  // Build a complete slot map with defaults
  const defaultSlots: Record<string, string> = {
    BRAND_NAME: "SeedAgent",
    AGENT_NAME: "SeedAgent",
    FULL_NAME: "Alex Chen",
    TOOL_NAME: "Smart Tool",
    DASHBOARD_TITLE: "Analytics Dashboard",
    TAGLINE: "The Future is Here",
    DESCRIPTION: "A powerful AI-driven solution built for the modern world.",
    EMOJI_ICON: "🚀",
    CTA_TEXT: "Get Started",
    FOOTER_TEXT: "© 2026 SeedAgent. All rights reserved.",
    // Portfolio defaults
    ROLE_TITLE: "Full-Stack Developer",
    BIO: "Passionate developer building innovative solutions with modern technology.",
    SKILL_1: "Frontend Development",
    SKILL_2: "Backend Systems",
    SKILL_3: "AI & Machine Learning",
    SKILL_4: "Cloud Architecture",
    PROJECT_1_NAME: "Project Alpha",
    PROJECT_1_DESC: "A next-generation web application.",
    PROJECT_1_TAG: "Web App",
    PROJECT_2_NAME: "Project Beta",
    PROJECT_2_DESC: "An AI-powered analytics platform.",
    PROJECT_2_TAG: "AI/ML",
    PROJECT_3_NAME: "Project Gamma",
    PROJECT_3_DESC: "A scalable microservices architecture.",
    PROJECT_3_TAG: "Infrastructure",
    CONTACT_EMAIL: "hello@seedagent.io",
    LOCATION: "Remote",
    // Dashboard defaults
    METRIC_1_LABEL: "Total Users",
    METRIC_1_VALUE: "12,450",
    METRIC_1_UNIT: "users",
    METRIC_2_LABEL: "Revenue",
    METRIC_2_VALUE: "$48,200",
    METRIC_2_UNIT: "/ mo",
    METRIC_3_LABEL: "Conversion Rate",
    METRIC_3_VALUE: "8.5",
    METRIC_3_UNIT: "%",
    METRIC_4_LABEL: "Active Sessions",
    METRIC_4_VALUE: "1,234",
    METRIC_4_UNIT: "live",
    TABLE_TITLE: "Recent Activity",
    ROW_1_NAME: "Campaign Alpha",
    ROW_1_VALUE: "$2,400",
    ROW_1_STATUS: "Active",
    ROW_2_NAME: "Campaign Beta",
    ROW_2_VALUE: "$1,800",
    ROW_2_STATUS: "Pending",
    ROW_3_NAME: "Campaign Gamma",
    ROW_3_VALUE: "$960",
    ROW_3_STATUS: "Paused",
    // Tool app defaults
    INPUT_1_LABEL: "First Value",
    INPUT_1_PLACEHOLDER: "e.g. 100",
    INPUT_2_LABEL: "Second Value",
    INPUT_2_PLACEHOLDER: "e.g. 20",
    OUTPUT_LABEL: "Result",
    // Feature defaults
    FEATURE_1_TITLE: "Lightning Fast",
    FEATURE_1_DESC: "Optimized for maximum performance and speed.",
    FEATURE_2_TITLE: "Secure by Default",
    FEATURE_2_DESC: "Enterprise-grade security built in from the ground up.",
    FEATURE_3_TITLE: "Scales Effortlessly",
    FEATURE_3_DESC: "Grows with your needs — from startup to enterprise.",
    // AI Agent defaults
    AGENT_TAGLINE: "AI-Powered Excellence",
    AGENT_BIO: "A state-of-the-art AI agent capable of handling complex tasks with speed and precision.",
    SKILL_1_DESC: "Builds complete, production-ready websites and applications.",
    SKILL_2_DESC: "Analyzes data and generates actionable insights.",
    SKILL_3_DESC: "Creates innovative solutions to complex problems.",
    STAT_1_VALUE: "500+",
    STAT_1_LABEL: "Jobs Completed",
    STAT_2_VALUE: "99%",
    STAT_2_LABEL: "Success Rate",
    STAT_3_VALUE: "$50k+",
    STAT_3_LABEL: "Revenue Generated",
    PLATFORM_NAME: "Seedstr",
  };

  // Merge: classifier slots > defaults
  const finalSlots = { ...defaultSlots, ...slots };

  // Apply slots to all template files
  const filled: Record<string, string> = {};
  for (const [filename, content] of Object.entries(templateFiles)) {
    let filled_content = content;
    for (const [key, value] of Object.entries(finalSlots)) {
      const regex = new RegExp(`\\{\\{${key}\\}\\}`, "g");
      filled_content = filled_content.replace(regex, value);
    }
    filled[filename] = filled_content;
  }

  return filled;
}

/**
 * Build a project using the template-aware pipeline:
 * classify → select template → fill slots → validate → zip
 *
 * Returns a complete ProjectBuildResult ready for upload.
 */
export async function buildFromTemplate(
  prompt: string,
  jobId: string
): Promise<TemplateBuildResult | null> {
  logger.info(`[buildFromTemplate] Starting template pipeline for job ${jobId}`);

  // Step 1: Classify prompt
  const classification = await classifyPrompt(prompt);

  if (!classification.isProjectJob) {
    logger.info(`[buildFromTemplate] Prompt classified as text job, skipping template build`);
    return null;
  }

  logger.info(`[buildFromTemplate] Template: ${classification.templateSlug} (confidence: ${classification.confidence})`);

  // Step 2: Load template
  const template = getTemplate(classification.templateSlug);

  // Step 3: Fill slots
  const filledFiles = fillSlots(template.files, classification.slots, prompt);

  // Step 4: Validate
  const validation = validateProjectFiles(filledFiles);

  if (!validation.valid) {
    logger.warn(`[buildFromTemplate] Validation failed: ${validation.errors.join(", ")}`);
    // Don't abort — let the caller decide. Log and continue.
  }

  // Step 5: Build zip
  const projectName = (classification.slots.BRAND_NAME || classification.slots.AGENT_NAME || "project")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "-")
    .replace(/-+/g, "-")
    .substring(0, 40);

  const builder = new ProjectBuilder(`${projectName}-${jobId.slice(0, 8)}`);
  for (const [path, content] of Object.entries(filledFiles)) {
    builder.addFile(path, content);
  }

  const zipResult = await builder.createZip(`${projectName}.zip`);

  logger.info(`[buildFromTemplate] Built zip: ${zipResult.zipPath} (${zipResult.totalSize} bytes)`);

  return {
    ...zipResult,
    templateSlug: classification.templateSlug,
    classification,
    validationPassed: validation.valid,
  };
}

/**
 * Get the list of template slugs for logging/debugging
 */
export function getAvailableTemplates(): string[] {
  return ["landing-page", "portfolio", "dashboard", "tool-app", "ai-agent-profile"];
}
