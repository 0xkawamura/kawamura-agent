import { logger } from "../utils/logger.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Validate a project's generated files before zipping and submitting.
 * Catches common issues that would score < 5/10 on Functionality.
 */
export function validateProjectFiles(files: Record<string, string>): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // 1. index.html must exist
  if (!files["index.html"]) {
    errors.push("Missing index.html — required for all front-end projects");
    return { valid: false, errors, warnings };
  }

  const html = files["index.html"];

  // 2. HTML structure checks
  if (!html.includes("<!DOCTYPE html")) {
    errors.push("index.html missing <!DOCTYPE html>");
  }
  if (!/<html/i.test(html)) {
    errors.push("index.html missing <html> tag");
  }
  if (!/<head/i.test(html)) {
    errors.push("index.html missing <head> tag");
  }
  if (!/<body/i.test(html)) {
    errors.push("index.html missing <body> tag");
  }

  // 3. Minimum content length
  if (html.length < 500) {
    errors.push(`index.html too short (${html.length} chars) — likely empty or incomplete`);
  }

  // 4. Check all local CSS references exist
  const cssRefs = [...html.matchAll(/href=["']([^"'#?]+\.css)["']/gi)].map(m => m[1]);
  for (const ref of cssRefs) {
    const normalized = ref.replace(/^\.\//, "");
    if (!normalized.startsWith("http") && !files[normalized]) {
      errors.push(`index.html references missing CSS file: "${ref}"`);
    }
  }

  // 5. Check all local JS references exist
  const jsRefs = [...html.matchAll(/src=["']([^"'#?]+\.js)["']/gi)].map(m => m[1]);
  for (const ref of jsRefs) {
    const normalized = ref.replace(/^\.\//, "");
    // Skip CDN references
    if (normalized.startsWith("http") || normalized.startsWith("//")) continue;
    if (!files[normalized]) {
      errors.push(`index.html references missing JS file: "${ref}"`);
    }
  }

  // 6. Check for unfilled template slots
  const slotPattern = /\{\{[A-Z_]+\}\}/g;
  for (const [filename, content] of Object.entries(files)) {
    const slots = content.match(slotPattern) || [];
    if (slots.length > 0) {
      const unique = [...new Set(slots)];
      errors.push(`${filename} has unfilled template slots: ${unique.join(", ")}`);
    }
  }

  // 7. Basic JS syntax check — balanced braces
  if (files["script.js"]) {
    const js = files["script.js"];
    let depth = 0;
    let inString = false;
    let stringChar = "";
    for (let i = 0; i < js.length; i++) {
      const c = js[i];
      const prev = i > 0 ? js[i - 1] : "";
      if (inString) {
        if (c === stringChar && prev !== "\\") inString = false;
      } else if (c === '"' || c === "'" || c === "`") {
        inString = true;
        stringChar = c;
      } else if (c === "{") {
        depth++;
      } else if (c === "}") {
        depth--;
        if (depth < 0) {
          errors.push("script.js has unbalanced braces (more } than {)");
          break;
        }
      }
    }
    if (depth > 0 && !errors.some(e => e.includes("braces"))) {
      errors.push(`script.js has unbalanced braces (${depth} unclosed {)`);
    }
  }

  // 8. Warnings (non-fatal)
  if (!html.includes("Plus Jakarta Sans") && !html.includes("fonts.googleapis")) {
    warnings.push("index.html may be missing Plus Jakarta Sans font (recommended for design score)");
  }
  if (!html.includes("glass-card")) {
    warnings.push("No glassmorphism cards found — consider adding .glass-card for design score");
  }
  if (!html.includes("clamp(")) {
    warnings.push("No clamp() typography found — consider adding for responsive design score");
  }
  if (!files["README.md"]) {
    warnings.push("Missing README.md — recommended for completeness");
  }

  const valid = errors.length === 0;

  if (valid) {
    logger.info(`Validation passed${warnings.length > 0 ? ` (${warnings.length} warnings)` : ""}`);
  } else {
    logger.warn(`Validation failed with ${errors.length} error(s):\n${errors.map(e => "  - " + e).join("\n")}`);
  }

  if (warnings.length > 0) {
    logger.debug(`Validation warnings:\n${warnings.map(w => "  - " + w).join("\n")}`);
  }

  return { valid, errors, warnings };
}

/**
 * Format validation errors into a prompt hint for retry generation
 */
export function formatValidationErrors(result: ValidationResult): string {
  if (result.valid) return "";

  return `\n\n## VALIDATION ERRORS — Fix these before finalizing:\n${
    result.errors.map(e => `- ${e}`).join("\n")
  }${
    result.warnings.length > 0
      ? `\n\nWarnings (fix if possible):\n${result.warnings.map(w => `- ${w}`).join("\n")}`
      : ""
  }`;
}

export default validateProjectFiles;
