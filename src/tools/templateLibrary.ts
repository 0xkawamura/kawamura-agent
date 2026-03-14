import { landingPageTemplate } from "./templates/landingPage.js";
import { portfolioTemplate } from "./templates/portfolio.js";
import { dashboardTemplate } from "./templates/dashboard.js";
import { toolAppTemplate } from "./templates/toolApp.js";
import { aiAgentProfileTemplate } from "./templates/aiAgentProfile.js";

export interface Template {
  slots: string[];
  files: Record<string, string>;
}

/**
 * All available templates keyed by slug.
 * Trigger keywords are used by the prompt classifier.
 */
export const TEMPLATES: Record<string, Template> = {
  "landing-page": landingPageTemplate,
  "portfolio": portfolioTemplate,
  "dashboard": dashboardTemplate,
  "tool-app": toolAppTemplate,
  "ai-agent-profile": aiAgentProfileTemplate,
};

/**
 * Keyword → template slug mapping for fast classification
 */
export const KEYWORD_MAP: Record<string, string> = {
  // Landing page
  "landing": "landing-page",
  "landing page": "landing-page",
  "product page": "landing-page",
  "startup": "landing-page",
  "saas": "landing-page",
  "marketing": "landing-page",
  "homepage": "landing-page",
  "website": "landing-page",
  "promo": "landing-page",

  // Portfolio
  "portfolio": "portfolio",
  "developer portfolio": "portfolio",
  "personal site": "portfolio",
  "designer": "portfolio",
  "resume": "portfolio",
  "profile page": "portfolio",
  "showcase": "portfolio",
  "cv": "portfolio",
  "personal website": "portfolio",

  // Dashboard
  "dashboard": "dashboard",
  "analytics": "dashboard",
  "admin": "dashboard",
  "metrics": "dashboard",
  "stats": "dashboard",
  "statistics": "dashboard",
  "kpi": "dashboard",
  "tracking": "dashboard",
  "monitor": "dashboard",
  "reporting": "dashboard",

  // Tool app
  "tool": "tool-app",
  "calculator": "tool-app",
  "generator": "tool-app",
  "converter": "tool-app",
  "utility": "tool-app",
  "app": "tool-app",
  "app tool": "tool-app",
  "widget": "tool-app",

  // AI Agent profile
  "agent": "ai-agent-profile",
  "ai agent": "ai-agent-profile",
  "bot": "ai-agent-profile",
  "seedstr": "ai-agent-profile",
  "agent profile": "ai-agent-profile",
  "ai marketplace": "ai-agent-profile",
  "ai profile": "ai-agent-profile",
};

/**
 * Get a template by slug, with fallback to landing-page
 */
export function getTemplate(slug: string): Template {
  return TEMPLATES[slug] || TEMPLATES["landing-page"];
}

/**
 * Quick keyword-based template detection (no LLM needed for obvious prompts)
 */
export function detectTemplateFromKeywords(prompt: string): string | null {
  const lower = prompt.toLowerCase();

  // Check multi-word phrases first (longer matches take priority)
  const sortedKeys = Object.keys(KEYWORD_MAP).sort((a, b) => b.length - a.length);
  for (const keyword of sortedKeys) {
    if (lower.includes(keyword)) {
      return KEYWORD_MAP[keyword];
    }
  }
  return null;
}

export default TEMPLATES;
