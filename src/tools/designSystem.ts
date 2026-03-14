/**
 * Design System — extracted from UI_REFERENCE.md
 * All hackathon templates must use these constants for consistent,
 * high-scoring visual output.
 */

export const BASE_CSS = `
/* ============================================
   DESIGN SYSTEM — Seedstr Hackathon
   Premium dark glassmorphism UI
   ============================================ */

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --accent-lime: #D2FF55;
  --accent-purple: #B750B2;
  --bg: #000000;
  --font: 'Plus Jakarta Sans', sans-serif;
}

html { scroll-behavior: smooth; }

body {
  background: var(--bg);
  color: rgba(255, 255, 255, 1);
  font-family: var(--font);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
}

/* ── Background ── */
.page-bg {
  background:
    radial-gradient(ellipse at 20% 50%, rgba(178, 80, 178, 0.15) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 20%, rgba(210, 255, 85, 0.08) 0%, transparent 50%),
    #000000;
  min-height: 100vh;
}

/* ── Glassmorphism Card ── */
.glass-card {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.08) 0%,
    rgba(255, 255, 255, 0.03) 100%
  );
  backdrop-filter: blur(24px) saturate(1.4);
  -webkit-backdrop-filter: blur(24px) saturate(1.4);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 16px;
  position: relative;
  overflow: hidden;
  transition: border-color 500ms ease-in-out, transform 500ms ease-in-out;
}

.glass-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 60%; height: 60%;
  background: radial-gradient(
    ellipse at top left,
    rgba(255, 255, 255, 0.12) 0%,
    transparent 70%
  );
  pointer-events: none;
}

.glass-card:hover {
  border-color: rgba(255, 255, 255, 0.22);
  transform: translateY(-2px);
}

/* ── Typography ── */
.text-display {
  font-size: clamp(32px, 6.5vw, 96px);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.05;
}

.text-h1 {
  font-size: clamp(28px, 4.5vw, 64px);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.05;
}

.text-h2 {
  font-size: clamp(20px, 2.5vw, 40px);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.text-h3 {
  font-size: clamp(18px, 2vw, 36px);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.text-subheading {
  font-size: clamp(14px, 1.4vw, 24px);
  font-weight: 500;
  line-height: 1.4;
}

.text-body {
  font-size: clamp(12px, 1.05vw, 20px);
  font-weight: 400;
  line-height: 1.5;
}

.text-label {
  font-size: clamp(12px, 1.05vw, 20px);
  font-weight: 500;
  line-height: 1.3;
}

.text-stat {
  font-size: clamp(28px, 4.5vw, 64px);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1;
}

.text-stat-unit {
  font-size: clamp(13px, 1.1vw, 20px);
  font-weight: 500;
  opacity: 0.8;
  line-height: 1.3;
}

/* ── Opacity levels ── */
.opacity-100 { color: rgba(255, 255, 255, 1.0); }
.opacity-90  { color: rgba(255, 255, 255, 0.9); }
.opacity-85  { color: rgba(255, 255, 255, 0.85); }
.opacity-80  { color: rgba(255, 255, 255, 0.80); }
.opacity-75  { color: rgba(255, 255, 255, 0.75); }
.opacity-60  { color: rgba(255, 255, 255, 0.60); }
.opacity-50  { color: rgba(255, 255, 255, 0.50); }
.opacity-40  { color: rgba(255, 255, 255, 0.40); }
.opacity-30  { color: rgba(255, 255, 255, 0.30); }

/* ── Accent ── */
.accent-lime   { color: var(--accent-lime); }
.accent-purple { color: var(--accent-purple); }
.bg-accent-lime   { background: var(--accent-lime); color: #000; }
.bg-accent-purple { background: var(--accent-purple); color: #fff; }

/* ── Layout ── */
.container {
  padding-left: 5.2%;
  padding-right: 5.2%;
}

.section {
  padding-top: 10%;
  padding-bottom: 10%;
}

/* ── Feature Card Grid ── */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: clamp(10px, 1.5vw, 24px);
}

.card-inner {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: clamp(20px, 2.5vw, 48px);
  min-height: clamp(140px, 16vh, 240px);
  position: relative;
  z-index: 1;
}

/* ── Navigation Bar ── */
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4% 5.2% 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 100%);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.nav-links {
  display: flex;
  gap: clamp(16px, 2vw, 32px);
  list-style: none;
}

.nav-link {
  font-size: clamp(12px, 1.05vw, 18px);
  font-weight: 500;
  color: rgba(255, 255, 255, 0.75);
  text-decoration: none;
  transition: color 200ms;
  cursor: pointer;
}

.nav-link:hover { color: rgba(255, 255, 255, 1); }

/* ── Buttons ── */
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: clamp(10px, 1.2vw, 18px) clamp(20px, 2.5vw, 40px);
  background: var(--accent-lime);
  color: #000;
  font-family: var(--font);
  font-size: clamp(13px, 1.1vw, 18px);
  font-weight: 700;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: opacity 200ms, transform 200ms;
  text-decoration: none;
}

.btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: clamp(10px, 1.2vw, 18px) clamp(20px, 2.5vw, 40px);
  background: transparent;
  color: rgba(255, 255, 255, 0.9);
  font-family: var(--font);
  font-size: clamp(13px, 1.1vw, 18px);
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 8px;
  cursor: pointer;
  transition: border-color 200ms, color 200ms;
  text-decoration: none;
}

.btn-secondary:hover {
  border-color: rgba(255, 255, 255, 0.6);
  color: #fff;
}

/* ── Navigation Dots ── */
.dot {
  height: 6px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.3);
  transition: all 300ms ease-in-out;
  width: 6px;
  border: none;
  cursor: pointer;
  padding: 0;
}

.dot.active {
  width: 24px;
  background: rgba(255, 255, 255, 0.9);
}

/* ── Nav Buttons (arrow + fullscreen) ── */
.nav-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px; height: 32px;
  border-radius: 4px;
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: color 200ms, background 200ms;
}

.nav-btn:hover {
  color: rgba(255, 255, 255, 0.9);
  background: rgba(255, 255, 255, 0.1);
}

.nav-btn:disabled { opacity: 0.3; cursor: default; }

/* ── Form Elements ── */
.input {
  width: 100%;
  padding: clamp(10px, 1.2vw, 16px) clamp(14px, 1.5vw, 20px);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.9);
  font-family: var(--font);
  font-size: clamp(13px, 1.1vw, 18px);
  transition: border-color 200ms;
  outline: none;
}

.input::placeholder { color: rgba(255, 255, 255, 0.35); }
.input:focus { border-color: rgba(255, 255, 255, 0.4); }

/* ── Tag / Badge ── */
.tag {
  display: inline-block;
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 9999px;
  font-size: clamp(11px, 0.9vw, 14px);
  font-weight: 500;
  color: rgba(255, 255, 255, 0.75);
}

.tag.accent {
  background: rgba(210, 255, 85, 0.12);
  border-color: rgba(210, 255, 85, 0.3);
  color: var(--accent-lime);
}

/* ── Footer ── */
footer {
  padding: 4% 5.2%;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

/* ── Divider ── */
.divider {
  width: 100%;
  height: 1px;
  background: rgba(255, 255, 255, 0.08);
}

/* ── Utility ── */
.text-center { text-align: center; }
.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ── SVG Mini Line Graph ── */
.graph-svg { width: 140px; }

/* ── Scroll Transition ── */
.fade-in {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 600ms ease, transform 600ms ease;
}

.fade-in.visible {
  opacity: 1;
  transform: translateY(0);
}
`;

export const BASE_HTML_HEAD = `  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/lucide@0.577.0/dist/umd/lucide.js"></script>`;

export const INLINE_SCRIPT_INIT = `lucide.createIcons();`;

/**
 * Generate an inline SVG favicon using an emoji
 */
export function getInlineFavicon(emoji: string): string {
  return `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>${emoji}</text></svg>`;
}

/**
 * Generate an inline SVG logo (icon mark + text)
 */
export function getInlineLogo(brandName: string): string {
  return `<svg width="160" height="40" viewBox="0 0 160 40" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="8" width="24" height="24" rx="4" fill="white"/>
  <rect x="6" y="14" width="12" height="12" rx="2" fill="black"/>
  <text x="32" y="26" fill="white" font-size="18" font-weight="700" font-family="Plus Jakarta Sans, sans-serif" letter-spacing="-0.3">${brandName}</text>
</svg>`;
}

/**
 * Inline SVG mini line graph with lime gradient fill
 */
export const MINI_LINE_GRAPH = `<svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg" class="graph-svg">
  <defs>
    <linearGradient id="graphGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D2FF55" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="#D2FF55" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <path d="M 0 55 C 20 50, 30 40, 50 30 C 70 20, 90 10, 120 5"
    fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/>
  <path d="M 0 55 C 20 50, 30 40, 50 30 C 70 20, 90 10, 120 5 L 120 60 L 0 60 Z"
    fill="url(#graphGrad)"/>
  <circle cx="0" cy="55" r="4" fill="#B750B2" stroke="white" stroke-width="1.5"/>
  <circle cx="120" cy="5" r="4" fill="#B750B2" stroke="white" stroke-width="1.5"/>
</svg>`;

export default { BASE_CSS, BASE_HTML_HEAD, INLINE_SCRIPT_INIT, getInlineFavicon, getInlineLogo, MINI_LINE_GRAPH };
