import { BASE_CSS, BASE_HTML_HEAD } from "../designSystem.js";

export const portfolioTemplate = {
  slots: [
    "FULL_NAME",
    "ROLE_TITLE",
    "BIO",
    "SKILL_1", "SKILL_2", "SKILL_3", "SKILL_4",
    "PROJECT_1_NAME", "PROJECT_1_DESC", "PROJECT_1_TAG",
    "PROJECT_2_NAME", "PROJECT_2_DESC", "PROJECT_2_TAG",
    "PROJECT_3_NAME", "PROJECT_3_DESC", "PROJECT_3_TAG",
    "CONTACT_EMAIL",
    "EMOJI_ICON",
    "LOCATION",
  ],
  files: {
    "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{FULL_NAME}} — {{ROLE_TITLE}}</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>{{EMOJI_ICON}}</text></svg>">
${BASE_HTML_HEAD}
  <link rel="stylesheet" href="style.css">
</head>
<body class="bg-black text-white page-bg" style="font-family: 'Plus Jakarta Sans', sans-serif;">

  <!-- NAVBAR -->
  <header class="navbar">
    <span style="font-size:clamp(15px,1.4vw,22px);font-weight:700;letter-spacing:-0.02em;">{{FULL_NAME}}</span>
    <nav>
      <ul class="nav-links">
        <li><a class="nav-link" onclick="showSection('about')">About</a></li>
        <li><a class="nav-link" onclick="showSection('skills')">Skills</a></li>
        <li><a class="nav-link" onclick="showSection('projects')">Projects</a></li>
        <li><a class="nav-link" onclick="showSection('contact')">Contact</a></li>
      </ul>
    </nav>
  </header>

  <!-- TAB NAVIGATION (mobile) -->
  <div id="tab-nav" style="display:none;position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:50;">
    <div class="glass-card" style="border-radius:9999px;padding:8px 16px;">
      <div style="display:flex;gap:8px;" id="dots-container"></div>
    </div>
  </div>

  <!-- ABOUT -->
  <section id="about" class="section active-section fade-in" style="min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:12% 5.2% 10%;">
    <div style="max-width:800px;">
      <span class="tag accent" style="margin-bottom:clamp(16px,2vw,32px);display:inline-block;">Available for work · {{LOCATION}}</span>
      <h1 class="text-display" style="margin-bottom:16px;">{{FULL_NAME}}</h1>
      <p class="text-h2" style="color:var(--accent-lime);margin-bottom:clamp(16px,2vw,28px);">{{ROLE_TITLE}}</p>
      <p class="text-subheading" style="color:rgba(255,255,255,0.75);max-width:600px;margin-bottom:clamp(24px,3vw,48px);">{{BIO}}</p>
      <div style="display:flex;gap:16px;flex-wrap:wrap;">
        <button class="btn-primary" onclick="showSection('projects')">
          <i data-lucide="briefcase" style="width:18px;height:18px;stroke-width:1.5;"></i>
          View Projects
        </button>
        <button class="btn-secondary" onclick="copyEmail()">
          <i data-lucide="mail" style="width:18px;height:18px;stroke-width:1.5;"></i>
          Copy Email
        </button>
      </div>
      <p id="copy-feedback" style="margin-top:12px;color:var(--accent-lime);font-size:clamp(12px,1.05vw,18px);display:none;">✓ Email copied!</p>
    </div>
  </section>

  <!-- SKILLS -->
  <section id="skills" class="section" style="padding:10% 5.2%;display:none;">
    <div class="fade-in" style="margin-bottom:clamp(32px,4vw,64px);">
      <p class="text-label" style="color:var(--accent-lime);letter-spacing:0.1em;margin-bottom:12px;">SKILLS</p>
      <h2 class="text-h1">My expertise</h2>
    </div>
    <div class="card-grid fade-in">
      <div class="glass-card">
        <div class="card-inner">
          <i data-lucide="code-2" style="width:32px;height:32px;stroke-width:1.5;color:var(--accent-lime);margin-bottom:16px;"></i>
          <h3 class="text-h3" style="margin-bottom:8px;">{{SKILL_1}}</h3>
          <div style="height:4px;background:rgba(255,255,255,0.1);border-radius:9999px;margin-top:12px;">
            <div class="skill-bar" data-width="92%" style="height:100%;background:var(--accent-lime);border-radius:9999px;width:0%;transition:width 1.2s ease;"></div>
          </div>
        </div>
      </div>
      <div class="glass-card">
        <div class="card-inner">
          <i data-lucide="layers" style="width:32px;height:32px;stroke-width:1.5;color:var(--accent-lime);margin-bottom:16px;"></i>
          <h3 class="text-h3" style="margin-bottom:8px;">{{SKILL_2}}</h3>
          <div style="height:4px;background:rgba(255,255,255,0.1);border-radius:9999px;margin-top:12px;">
            <div class="skill-bar" data-width="88%" style="height:100%;background:var(--accent-lime);border-radius:9999px;width:0%;transition:width 1.2s ease;"></div>
          </div>
        </div>
      </div>
      <div class="glass-card">
        <div class="card-inner">
          <i data-lucide="brain" style="width:32px;height:32px;stroke-width:1.5;color:var(--accent-purple);margin-bottom:16px;"></i>
          <h3 class="text-h3" style="margin-bottom:8px;">{{SKILL_3}}</h3>
          <div style="height:4px;background:rgba(255,255,255,0.1);border-radius:9999px;margin-top:12px;">
            <div class="skill-bar" data-width="80%" style="height:100%;background:var(--accent-purple);border-radius:9999px;width:0%;transition:width 1.2s ease;"></div>
          </div>
        </div>
      </div>
      <div class="glass-card">
        <div class="card-inner">
          <i data-lucide="globe" style="width:32px;height:32px;stroke-width:1.5;color:var(--accent-purple);margin-bottom:16px;"></i>
          <h3 class="text-h3" style="margin-bottom:8px;">{{SKILL_4}}</h3>
          <div style="height:4px;background:rgba(255,255,255,0.1);border-radius:9999px;margin-top:12px;">
            <div class="skill-bar" data-width="85%" style="height:100%;background:var(--accent-purple);border-radius:9999px;width:0%;transition:width 1.2s ease;"></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- PROJECTS -->
  <section id="projects" class="section" style="padding:10% 5.2%;display:none;">
    <div class="fade-in" style="margin-bottom:clamp(32px,4vw,64px);">
      <p class="text-label" style="color:var(--accent-lime);letter-spacing:0.1em;margin-bottom:12px;">PROJECTS</p>
      <h2 class="text-h1">Selected work</h2>
    </div>
    <div class="card-grid fade-in">
      <div class="glass-card">
        <div class="card-inner" style="min-height:clamp(200px,22vh,320px);">
          <span class="tag accent" style="margin-bottom:16px;align-self:flex-start;">{{PROJECT_1_TAG}}</span>
          <h3 class="text-h3" style="margin-bottom:8px;">{{PROJECT_1_NAME}}</h3>
          <p class="text-body" style="color:rgba(255,255,255,0.7);">{{PROJECT_1_DESC}}</p>
          <div style="margin-top:16px;display:flex;gap:8px;">
            <i data-lucide="external-link" style="width:18px;height:18px;stroke-width:1.5;color:rgba(255,255,255,0.4);cursor:pointer;"></i>
            <i data-lucide="github" style="width:18px;height:18px;stroke-width:1.5;color:rgba(255,255,255,0.4);cursor:pointer;"></i>
          </div>
        </div>
      </div>
      <div class="glass-card">
        <div class="card-inner" style="min-height:clamp(200px,22vh,320px);">
          <span class="tag accent" style="margin-bottom:16px;align-self:flex-start;">{{PROJECT_2_TAG}}</span>
          <h3 class="text-h3" style="margin-bottom:8px;">{{PROJECT_2_NAME}}</h3>
          <p class="text-body" style="color:rgba(255,255,255,0.7);">{{PROJECT_2_DESC}}</p>
          <div style="margin-top:16px;display:flex;gap:8px;">
            <i data-lucide="external-link" style="width:18px;height:18px;stroke-width:1.5;color:rgba(255,255,255,0.4);cursor:pointer;"></i>
            <i data-lucide="github" style="width:18px;height:18px;stroke-width:1.5;color:rgba(255,255,255,0.4);cursor:pointer;"></i>
          </div>
        </div>
      </div>
      <div class="glass-card">
        <div class="card-inner" style="min-height:clamp(200px,22vh,320px);">
          <span class="tag" style="margin-bottom:16px;align-self:flex-start;">{{PROJECT_3_TAG}}</span>
          <h3 class="text-h3" style="margin-bottom:8px;">{{PROJECT_3_NAME}}</h3>
          <p class="text-body" style="color:rgba(255,255,255,0.7);">{{PROJECT_3_DESC}}</p>
          <div style="margin-top:16px;display:flex;gap:8px;">
            <i data-lucide="external-link" style="width:18px;height:18px;stroke-width:1.5;color:rgba(255,255,255,0.4);cursor:pointer;"></i>
            <i data-lucide="github" style="width:18px;height:18px;stroke-width:1.5;color:rgba(255,255,255,0.4);cursor:pointer;"></i>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section id="contact" class="section" style="padding:10% 5.2%;display:none;">
    <div class="glass-card fade-in" style="padding:clamp(32px,5vw,80px);max-width:600px;margin:0 auto;">
      <div class="card-inner" style="min-height:0;">
        <p class="text-label" style="color:var(--accent-lime);letter-spacing:0.1em;margin-bottom:12px;">CONTACT</p>
        <h2 class="text-h1" style="margin-bottom:16px;">Let's work together</h2>
        <p class="text-body" style="color:rgba(255,255,255,0.7);margin-bottom:32px;">{{BIO}}</p>
        <button class="btn-primary" onclick="copyEmail()" style="width:100%;justify-content:center;">
          <i data-lucide="mail" style="width:18px;height:18px;stroke-width:1.5;"></i>
          {{CONTACT_EMAIL}}
        </button>
        <p id="copy-feedback-2" style="margin-top:12px;color:var(--accent-lime);font-size:clamp(12px,1.05vw,18px);text-align:center;display:none;">✓ Email copied to clipboard!</p>
      </div>
    </div>
  </section>

  <footer>
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
      <p class="text-label" style="color:rgba(255,255,255,0.4);">© 2026 {{FULL_NAME}} · {{LOCATION}}</p>
      <p class="text-label" style="color:rgba(255,255,255,0.3);">Built with passion</p>
    </div>
  </footer>

  <script src="script.js"></script>
  <script>lucide.createIcons();</script>
</body>
</html>`,

    "style.css": BASE_CSS + `
/* Portfolio-specific */
.active-section { display: flex !important; }
.section { transition: opacity 300ms ease; }
`,

    "script.js": `// Portfolio — Interactive Script
'use strict';

const sections = ['about', 'skills', 'projects', 'contact'];
let currentSection = 'about';

function showSection(id) {
  // Hide all
  sections.forEach(s => {
    const el = document.getElementById(s);
    if (el) { el.style.display = 'none'; el.style.opacity = '0'; }
  });
  // Show target
  const target = document.getElementById(id);
  if (!target) return;
  target.style.display = id === 'about' ? 'flex' : 'block';
  requestAnimationFrame(() => {
    target.style.opacity = '1';
    target.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
    // Animate skill bars
    target.querySelectorAll('.skill-bar').forEach(bar => {
      setTimeout(() => { bar.style.width = bar.dataset.width; }, 100);
    });
  });
  currentSection = id;
  updateDots();
  lucide.createIcons();
}

function updateDots() {
  sections.forEach((s, i) => {
    const dot = document.getElementById('dot-' + i);
    if (dot) dot.classList.toggle('active', s === currentSection);
  });
}

function copyEmail() {
  navigator.clipboard.writeText('{{CONTACT_EMAIL}}').then(() => {
    ['copy-feedback', 'copy-feedback-2'].forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.style.display = 'block'; setTimeout(() => el.style.display = 'none', 3000); }
    });
  });
}

// Create dot navigation
const dotsContainer = document.getElementById('dots-container');
sections.forEach((s, i) => {
  const dot = document.createElement('button');
  dot.id = 'dot-' + i;
  dot.className = 'dot' + (s === 'about' ? ' active' : '');
  dot.onclick = () => showSection(s);
  dotsContainer.appendChild(dot);
});

// Keyboard navigation
document.addEventListener('keydown', e => {
  const idx = sections.indexOf(currentSection);
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    e.preventDefault();
    if (idx < sections.length - 1) showSection(sections[idx + 1]);
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (idx > 0) showSection(sections[idx - 1]);
  }
});

// Init
showSection('about');`,

    "README.md": `# {{FULL_NAME}} — Portfolio

> {{ROLE_TITLE}} · {{LOCATION}}

## About

{{BIO}}

## Skills

- {{SKILL_1}}
- {{SKILL_2}}
- {{SKILL_3}}
- {{SKILL_4}}

## Projects

1. **{{PROJECT_1_NAME}}** ({{PROJECT_1_TAG}}) — {{PROJECT_1_DESC}}
2. **{{PROJECT_2_NAME}}** ({{PROJECT_2_TAG}}) — {{PROJECT_2_DESC}}
3. **{{PROJECT_3_NAME}}** ({{PROJECT_3_TAG}}) — {{PROJECT_3_DESC}}

## Contact

{{CONTACT_EMAIL}}

## Usage

Open \`index.html\` in any modern browser. Navigate with arrow keys or click the dots.
`,
  },
};

export default portfolioTemplate;
