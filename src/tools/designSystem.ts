/**
 * Design System — extracted from UI_REFERENCE.md
 * All hackathon templates must use these constants for consistent,
 * high-scoring visual output.
 *
 * v2: Added starfield, scanlines, neon glow, pulse animations, enhanced glassmorphism
 */

export const BASE_CSS = `
/* ============================================
   DESIGN SYSTEM — Seedstr Hackathon
   Premium dark glassmorphism + neon UI
   ============================================ */

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --accent-lime: #D2FF55;
  --accent-purple: #B750B2;
  --bg: #050508;
  --bg-surface: #0c0f18;
  --font: 'Plus Jakarta Sans', sans-serif;
  --font-mono: 'JetBrains Mono', 'Courier New', monospace;
}

html {
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: rgba(210,255,85,0.35) #050508;
}

body {
  background: var(--bg);
  color: rgba(255, 255, 255, 1);
  font-family: var(--font);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
}

/* ── Custom Scrollbar ── */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: rgba(210,255,85,0.35); border-radius: 999px; }

/* ── Background ── */
.page-bg {
  background:
    radial-gradient(ellipse at 20% 50%, rgba(178, 80, 178, 0.12) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 20%, rgba(210, 255, 85, 0.06) 0%, transparent 50%),
    var(--bg);
  min-height: 100vh;
}

/* ── Starfield Background ── */
.starfield {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.star-layer {
  position: absolute;
  inset: -18%;
  pointer-events: none;
}

.star-layer-far {
  background-image:
    radial-gradient(circle at 8% 16%, rgba(210,255,85,0.28) 0 1px, transparent 1.2px),
    radial-gradient(circle at 22% 71%, rgba(255,255,255,0.22) 0 1px, transparent 1.2px),
    radial-gradient(circle at 39% 38%, rgba(183,80,178,0.22) 0 1px, transparent 1.2px),
    radial-gradient(circle at 57% 83%, rgba(255,255,255,0.18) 0 1px, transparent 1.2px),
    radial-gradient(circle at 73% 21%, rgba(210,255,85,0.18) 0 1px, transparent 1.2px),
    radial-gradient(circle at 89% 62%, rgba(255,255,255,0.22) 0 1px, transparent 1.2px),
    radial-gradient(circle at 15% 90%, rgba(183,80,178,0.16) 0 1px, transparent 1.2px),
    radial-gradient(circle at 95% 10%, rgba(255,255,255,0.20) 0 1px, transparent 1.2px),
    radial-gradient(circle at 44% 55%, rgba(210,255,85,0.12) 0 1px, transparent 1.2px);
  background-size: 420px 420px;
  animation: star-drift 120s linear infinite;
}

.star-layer-near {
  background-image:
    radial-gradient(circle at 14% 48%, rgba(255,255,255,0.32) 0 1.2px, transparent 1.4px),
    radial-gradient(circle at 31% 12%, rgba(210,255,85,0.28) 0 1.2px, transparent 1.4px),
    radial-gradient(circle at 48% 66%, rgba(255,255,255,0.26) 0 1.2px, transparent 1.4px),
    radial-gradient(circle at 64% 27%, rgba(183,80,178,0.24) 0 1.2px, transparent 1.4px),
    radial-gradient(circle at 81% 76%, rgba(255,255,255,0.28) 0 1.2px, transparent 1.4px);
  background-size: 300px 300px;
  animation: star-drift 80s linear infinite reverse, star-pulse 9s ease-in-out infinite;
}

.star-comet {
  position: absolute;
  width: 28%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(210,255,85,0.45), transparent);
  filter: blur(0.4px);
  opacity: 0;
  max-width: 240px;
}

.star-comet-a {
  top: 22%;
  left: -20%;
  animation: comet-run 22s linear infinite;
}

.star-comet-b {
  top: 58%;
  left: -32%;
  animation: comet-run 28s linear infinite;
  animation-delay: 10s;
}

/* ── Scanlines Overlay ── */
.scanlines::after {
  content: "";
  position: fixed;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 3px,
    rgba(210,255,85,0.013) 3px,
    rgba(210,255,85,0.013) 6px
  );
  pointer-events: none;
  z-index: 9998;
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
  transition: border-color 500ms ease-in-out, transform 500ms ease-in-out, box-shadow 500ms ease-in-out;
  box-shadow: 0 20px 50px rgba(0,0,3,0.65), inset 0 1px 0 rgba(255,255,255,0.12);
}

.glass-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 60%; height: 60%;
  background: radial-gradient(
    ellipse at top left,
    rgba(255, 255, 255, 0.10) 0%,
    transparent 70%
  );
  pointer-events: none;
}

.glass-card:hover {
  border-color: rgba(255, 255, 255, 0.22);
  transform: translateY(-2px);
  box-shadow: 0 28px 60px rgba(0,0,3,0.75), 0 0 0 1px rgba(210,255,85,0.08), inset 0 1px 0 rgba(255,255,255,0.14);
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

/* ── Accent + Neon ── */
.accent-lime   { color: var(--accent-lime); }
.accent-purple { color: var(--accent-purple); }
.bg-accent-lime   { background: var(--accent-lime); color: #000; }
.bg-accent-purple { background: var(--accent-purple); color: #fff; }

.neon-lime {
  color: var(--accent-lime);
  text-shadow: 0 0 8px rgba(210,255,85,0.65), 0 0 28px rgba(210,255,85,0.2);
}

.neon-purple {
  color: var(--accent-purple);
  text-shadow: 0 0 8px rgba(183,80,178,0.65), 0 0 28px rgba(183,80,178,0.2);
}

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
  background: linear-gradient(to bottom, rgba(5,5,8,0.85) 0%, transparent 100%);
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
.input:focus { border-color: rgba(210,255,85,0.5); box-shadow: 0 0 0 3px rgba(210,255,85,0.08); }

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
  position: relative;
  z-index: 10;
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
.font-mono { font-family: var(--font-mono); }

/* ── SVG Mini Line Graph ── */
.graph-svg { width: 140px; }

/* ── Scroll Transitions ── */
.fade-in {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 600ms ease, transform 600ms ease;
}

.fade-in.visible {
  opacity: 1;
  transform: translateY(0);
}

.slide-up {
  opacity: 0;
  transform: translateY(36px);
  transition: opacity 700ms ease, transform 700ms ease;
}

.slide-up.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ── Animation Keyframes ── */
@keyframes star-drift {
  0%   { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-140px, 160px, 0); }
}

@keyframes star-pulse {
  0%, 100% { opacity: 0.65; }
  50%       { opacity: 1; }
}

@keyframes comet-run {
  0%   { opacity: 0; transform: translate3d(-8%, -12%, 0) rotate(18deg); }
  18%  { opacity: 0.55; }
  30%  { opacity: 0; transform: translate3d(112%, 42%, 0) rotate(18deg); }
  100% { opacity: 0; transform: translate3d(112%, 42%, 0) rotate(18deg); }
}

@keyframes glow-pulse {
  0%, 100% {
    box-shadow: 0 0 8px rgba(210,255,85,0.35), 0 0 20px rgba(210,255,85,0.10);
  }
  50% {
    box-shadow: 0 0 16px rgba(210,255,85,0.65), 0 0 40px rgba(210,255,85,0.22), 0 0 60px rgba(210,255,85,0.08);
  }
}

@keyframes text-flicker {
  0%, 100% { opacity: 1; }
  91%       { opacity: 1; }
  92%       { opacity: 0.42; }
  93%       { opacity: 1; }
  95%       { opacity: 0.72; }
  96%       { opacity: 1; }
}

@keyframes pulse-ring {
  0%   { transform: scale(0.5); opacity: 0.7; }
  100% { transform: scale(1.8); opacity: 0; }
}

@keyframes orbit-spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

@keyframes orbit-spin-rev {
  from { transform: rotate(0deg); }
  to   { transform: rotate(-360deg); }
}

@keyframes float-up-down {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-12px); }
}

/* ── Animation Utility Classes ── */
.animate-glow-pulse    { animation: glow-pulse 2.5s ease-in-out infinite; }
.animate-text-flicker  { animation: text-flicker 6s linear infinite; }
.animate-pulse-ring    { animation: pulse-ring 2.5s ease-out infinite; }
.animate-orbit-spin    { animation: orbit-spin 35s linear infinite; }
.animate-orbit-rev     { animation: orbit-spin-rev 50s linear infinite; }
.animate-float         { animation: float-up-down 4s ease-in-out infinite; }
`;

export const BASE_HTML_HEAD = `  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://unpkg.com/lucide@0.577.0/dist/umd/lucide.js"></script>`;

export const INLINE_SCRIPT_INIT = `lucide.createIcons();`;

/**
 * Starfield HTML markup — inject right after <body> opening tag.
 * The starfield is position:fixed, z-index:0; all page content must be z-index ≥ 10.
 */
export const STARFIELD_HTML = `
  <!-- STARFIELD BACKGROUND -->
  <div class="starfield" aria-hidden="true">
    <div class="star-layer star-layer-far"></div>
    <div class="star-layer star-layer-near"></div>
    <div class="star-comet star-comet-a"></div>
    <div class="star-comet star-comet-b"></div>
  </div>`;

/**
 * Orbit ring decoration — place inside a hero section (position:relative; overflow:hidden).
 * Renders a lime + purple concentric orbit pair on the right side of the screen.
 */
export const ORBIT_DECORATION = `
  <!-- ORBIT DECORATION -->
  <div style="position:absolute;right:-18%;top:50%;transform:translateY(-50%);pointer-events:none;overflow:visible;" aria-hidden="true">
    <div class="animate-orbit-spin" style="width:clamp(280px,42vw,560px);height:clamp(280px,42vw,560px);border-radius:50%;border:1px solid rgba(210,255,85,0.08);position:relative;">
      <div style="position:absolute;top:-5px;left:50%;width:10px;height:10px;border-radius:50%;background:rgba(210,255,85,0.8);box-shadow:0 0 16px rgba(210,255,85,0.9);transform:translateX(-50%);"></div>
    </div>
    <div class="animate-orbit-rev" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:clamp(380px,58vw,760px);height:clamp(380px,58vw,760px);border-radius:50%;border:1px solid rgba(183,80,178,0.05);">
      <div style="position:absolute;bottom:-4px;right:20%;width:6px;height:6px;border-radius:50%;background:rgba(183,80,178,0.7);box-shadow:0 0 12px rgba(183,80,178,0.8);"></div>
    </div>
  </div>`;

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
    fill="none" stroke="#D2FF55" stroke-width="2" stroke-linecap="round"
    filter="drop-shadow(0 0 4px rgba(210,255,85,0.6))"/>
  <path d="M 0 55 C 20 50, 30 40, 50 30 C 70 20, 90 10, 120 5 L 120 60 L 0 60 Z"
    fill="url(#graphGrad)"/>
  <circle cx="0" cy="55" r="4" fill="#B750B2" stroke="white" stroke-width="1.5" filter="drop-shadow(0 0 4px rgba(183,80,178,0.7))"/>
  <circle cx="120" cy="5" r="4" fill="#D2FF55" stroke="white" stroke-width="1.5" filter="drop-shadow(0 0 6px rgba(210,255,85,0.9))"/>
</svg>`;

export default { BASE_CSS, BASE_HTML_HEAD, INLINE_SCRIPT_INIT, STARFIELD_HTML, ORBIT_DECORATION, getInlineFavicon, getInlineLogo, MINI_LINE_GRAPH };
