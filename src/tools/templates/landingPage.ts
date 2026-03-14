import { BASE_CSS, BASE_HTML_HEAD, STARFIELD_HTML, ORBIT_DECORATION } from "../designSystem.js";

export const landingPageTemplate = {
  slots: [
    "BRAND_NAME",
    "TAGLINE",
    "DESCRIPTION",
    "FEATURE_1_TITLE", "FEATURE_1_DESC",
    "FEATURE_2_TITLE", "FEATURE_2_DESC",
    "FEATURE_3_TITLE", "FEATURE_3_DESC",
    "CTA_TEXT",
    "EMOJI_ICON",
    "FOOTER_TEXT",
  ],
  files: {
    "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{BRAND_NAME}} — {{TAGLINE}}</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>{{EMOJI_ICON}}</text></svg>">
${BASE_HTML_HEAD}
  <link rel="stylesheet" href="style.css">
</head>
<body class="text-white page-bg scanlines" style="font-family: 'Plus Jakarta Sans', sans-serif;">
${STARFIELD_HTML}

  <!-- NAVBAR -->
  <header class="navbar" style="z-index:50;">
    <svg width="160" height="36" viewBox="0 0 160 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="6" width="22" height="22" rx="4" fill="white"/>
      <rect x="5" y="11" width="12" height="12" rx="2" fill="black"/>
      <text x="30" y="24" fill="white" font-size="17" font-weight="700" font-family="Plus Jakarta Sans, sans-serif" letter-spacing="-0.3">{{BRAND_NAME}}</text>
    </svg>
    <nav>
      <ul class="nav-links" style="display: flex; gap: clamp(16px,2vw,32px); list-style: none;">
        <li><a class="nav-link" onclick="scrollTo('features')">Features</a></li>
        <li><a class="nav-link" onclick="scrollTo('about')">About</a></li>
        <li><a class="nav-link" onclick="scrollTo('contact')">Contact</a></li>
      </ul>
    </nav>
    <a href="#contact" class="btn-primary animate-glow-pulse" style="font-size: clamp(12px,1vw,16px); padding: 10px 20px;">Get Started</a>
  </header>

  <!-- PAGE CONTENT (z-index above starfield) -->
  <div style="position:relative;z-index:10;">

    <!-- HERO -->
    <section id="hero" style="min-height: 100vh; display: flex; flex-direction: column; justify-content: center; padding: 12% 5.2% 10%; position: relative; overflow: hidden;">
      ${ORBIT_DECORATION}
      <div class="fade-in" style="max-width: 900px; position: relative; z-index: 5;">
        <span class="tag accent" style="margin-bottom: clamp(16px,2vw,32px); display: inline-block;">{{CTA_TEXT}}</span>
        <h1 class="text-display animate-text-flicker" style="margin-bottom: clamp(16px,2vw,28px);">
          {{TAGLINE}}
        </h1>
        <p class="text-subheading" style="color: rgba(255,255,255,0.72); max-width: 600px; margin-bottom: clamp(24px,3vw,48px);">
          {{DESCRIPTION}}
        </p>
        <div style="display: flex; gap: 16px; flex-wrap: wrap;">
          <a href="#features" class="btn-primary animate-glow-pulse">
            <i data-lucide="arrow-right" style="width:18px;height:18px;stroke-width:1.5;"></i>
            Explore Features
          </a>
          <a href="#about" class="btn-secondary">Learn More</a>
        </div>
      </div>
    </section>

    <!-- FEATURES -->
    <section id="features" style="padding: 10% 5.2%;">
      <div style="margin-bottom: clamp(32px,4vw,64px);" class="fade-in">
        <p class="text-label neon-lime" style="letter-spacing: 0.12em; margin-bottom: 12px;">FEATURES</p>
        <h2 class="text-h1" style="max-width: 600px;">Everything you need to succeed</h2>
      </div>
      <div class="card-grid fade-in">
        <div class="glass-card">
          <div class="card-inner">
            <i data-lucide="zap" style="width:32px;height:32px;stroke-width:1.5;color:var(--accent-lime);margin-bottom:16px;filter:drop-shadow(0 0 8px rgba(210,255,85,0.6));"></i>
            <h3 class="text-h3" style="margin-bottom:12px;">{{FEATURE_1_TITLE}}</h3>
            <p class="text-body" style="color:rgba(255,255,255,0.72);">{{FEATURE_1_DESC}}</p>
          </div>
        </div>
        <div class="glass-card">
          <div class="card-inner">
            <i data-lucide="shield" style="width:32px;height:32px;stroke-width:1.5;color:var(--accent-lime);margin-bottom:16px;filter:drop-shadow(0 0 8px rgba(210,255,85,0.6));"></i>
            <h3 class="text-h3" style="margin-bottom:12px;">{{FEATURE_2_TITLE}}</h3>
            <p class="text-body" style="color:rgba(255,255,255,0.72);">{{FEATURE_2_DESC}}</p>
          </div>
        </div>
        <div class="glass-card">
          <div class="card-inner">
            <i data-lucide="trending-up" style="width:32px;height:32px;stroke-width:1.5;color:var(--accent-purple);margin-bottom:16px;filter:drop-shadow(0 0 8px rgba(183,80,178,0.6));"></i>
            <h3 class="text-h3" style="margin-bottom:12px;">{{FEATURE_3_TITLE}}</h3>
            <p class="text-body" style="color:rgba(255,255,255,0.72);">{{FEATURE_3_DESC}}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- STATS -->
    <section id="about" style="padding: 10% 5.2%; border-top: 1px solid rgba(255,255,255,0.07);">
      <div class="fade-in" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: clamp(24px,3vw,48px);">
        <div>
          <div class="text-stat neon-lime">10x</div>
          <p class="text-body" style="color:rgba(255,255,255,0.55);margin-top:8px;">Faster delivery</p>
        </div>
        <div>
          <div class="text-stat">99%</div>
          <p class="text-body" style="color:rgba(255,255,255,0.55);margin-top:8px;">Uptime guaranteed</p>
        </div>
        <div>
          <div class="text-stat neon-purple">24/7</div>
          <p class="text-body" style="color:rgba(255,255,255,0.55);margin-top:8px;">Always available</p>
        </div>
      </div>
    </section>

    <!-- CONTACT / CTA -->
    <section id="contact" style="padding: 10% 5.2%;">
      <div class="glass-card fade-in" style="padding: clamp(32px,5vw,80px); text-align: center; max-width: 700px; margin: 0 auto;">
        <div class="card-inner" style="min-height: 0; justify-content: center; text-align: center;">
          <h2 class="text-h1" style="margin-bottom:16px;">Ready to get started?</h2>
          <p class="text-body" style="color:rgba(255,255,255,0.65);margin-bottom:32px;">{{DESCRIPTION}}</p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <button class="btn-primary animate-glow-pulse" id="cta-btn" onclick="handleCTA()">
              <i data-lucide="rocket" style="width:18px;height:18px;stroke-width:1.5;"></i>
              {{CTA_TEXT}}
            </button>
          </div>
          <p id="cta-feedback" style="margin-top:16px;color:var(--accent-lime);font-size:clamp(12px,1.05vw,18px);display:none;text-shadow:0 0 8px rgba(210,255,85,0.6);">
            ✓ Thanks! We'll be in touch soon.
          </p>
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
        <p class="text-label" style="color:rgba(255,255,255,0.35);">{{FOOTER_TEXT}}</p>
        <div style="display:flex;gap:16px;">
          <a href="#" style="color:rgba(255,255,255,0.35);text-decoration:none;font-size:clamp(12px,1.05vw,16px);">Privacy</a>
          <a href="#" style="color:rgba(255,255,255,0.35);text-decoration:none;font-size:clamp(12px,1.05vw,16px);">Terms</a>
        </div>
      </div>
    </footer>

  </div><!-- /z-index:10 wrapper -->

  <script src="script.js"></script>
  <script>lucide.createIcons();</script>
</body>
</html>`,

    "style.css": BASE_CSS,

    "script.js": `// Landing Page — Interactive Script
'use strict';

// Smooth scroll
function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// CTA button feedback
function handleCTA() {
  const btn = document.getElementById('cta-btn');
  const feedback = document.getElementById('cta-feedback');
  btn.disabled = true;
  btn.innerHTML = '<i data-lucide="check" style="width:18px;height:18px;stroke-width:1.5;"></i> Done!';
  feedback.style.display = 'block';
  lucide.createIcons();
}

// Scroll-triggered fade-in
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Navbar scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.background = 'rgba(5,5,8,0.92)';
    navbar.style.backdropFilter = 'blur(20px)';
    navbar.style.paddingTop = '16px';
  } else {
    navbar.style.background = 'linear-gradient(to bottom, rgba(5,5,8,0.85) 0%, transparent 100%)';
    navbar.style.paddingTop = '4%';
  }
});

// Init — trigger visible fade-ins on load
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fade-in').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) el.classList.add('visible');
  });
});`,

    "README.md": `# {{BRAND_NAME}}

> {{TAGLINE}}

## About

{{DESCRIPTION}}

## Features

- **{{FEATURE_1_TITLE}}** — {{FEATURE_1_DESC}}
- **{{FEATURE_2_TITLE}}** — {{FEATURE_2_DESC}}
- **{{FEATURE_3_TITLE}}** — {{FEATURE_3_DESC}}

## Usage

Open \`index.html\` in any modern browser. No build step required.

## Tech Stack

- HTML5 + CSS3 + Vanilla JS
- Tailwind CSS (CDN)
- Lucide Icons (CDN)
- Plus Jakarta Sans + JetBrains Mono (Google Fonts)
`,
  },
};

export default landingPageTemplate;
