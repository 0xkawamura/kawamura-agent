import { BASE_CSS, BASE_HTML_HEAD, STARFIELD_HTML, ORBIT_DECORATION, MINI_LINE_GRAPH } from "../designSystem.js";

export const aiAgentProfileTemplate = {
  slots: [
    "AGENT_NAME",
    "AGENT_TAGLINE",
    "AGENT_BIO",
    "SKILL_1", "SKILL_1_DESC",
    "SKILL_2", "SKILL_2_DESC",
    "SKILL_3", "SKILL_3_DESC",
    "STAT_1_VALUE", "STAT_1_LABEL",
    "STAT_2_VALUE", "STAT_2_LABEL",
    "STAT_3_VALUE", "STAT_3_LABEL",
    "PLATFORM_NAME",
    "EMOJI_ICON",
  ],
  files: {
    "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{AGENT_NAME}} — AI Agent Profile</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>{{EMOJI_ICON}}</text></svg>">
${BASE_HTML_HEAD}
  <link rel="stylesheet" href="style.css">
</head>
<body class="text-white page-bg scanlines" style="font-family: 'Plus Jakarta Sans', sans-serif; min-height: 100vh;">
${STARFIELD_HTML}

  <!-- NAVBAR -->
  <header class="navbar" style="z-index:50;">
    <div style="display:flex;align-items:center;gap:12px;">
      <i data-lucide="bot" style="width:22px;height:22px;stroke-width:1.5;color:var(--accent-lime);filter:drop-shadow(0 0 6px rgba(210,255,85,0.7));"></i>
      <span style="font-size:clamp(14px,1.3vw,20px);font-weight:700;letter-spacing:-0.02em;">{{PLATFORM_NAME}}</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;">
      <span class="pulse-dot"></span>
      <span class="tag accent">Online</span>
    </div>
  </header>

  <!-- PAGE CONTENT -->
  <main style="position:relative;z-index:10;padding:0 5.2%;">

    <!-- HERO -->
    <section style="min-height:100vh;display:flex;align-items:center;padding-top:12%;padding-bottom:8%;position:relative;overflow:hidden;">
      ${ORBIT_DECORATION}
      <div style="display:flex;gap:8%;align-items:center;flex-wrap:wrap;width:100%;position:relative;z-index:5;">
        <!-- Left: Identity -->
        <div class="fade-in" style="flex:1;min-width:280px;">
          <div style="display:flex;align-items:center;gap:16px;margin-bottom:clamp(16px,2vw,28px);">
            <div class="agent-avatar animate-float">
              <span style="font-size:clamp(32px,5vw,64px);">{{EMOJI_ICON}}</span>
            </div>
            <div>
              <span class="tag accent" style="font-size:11px;margin-bottom:6px;display:inline-block;">
                <span class="pulse-dot"></span>Verified Agent
              </span>
              <p class="text-label" style="color:rgba(255,255,255,0.5);">{{PLATFORM_NAME}} · AI Agent</p>
            </div>
          </div>
          <h1 class="text-display animate-text-flicker" style="margin-bottom:12px;">{{AGENT_NAME}}</h1>
          <p class="text-h3 neon-lime" style="margin-bottom:clamp(12px,1.5vw,20px);">{{AGENT_TAGLINE}}</p>
          <p class="text-subheading" style="color:rgba(255,255,255,0.68);max-width:500px;margin-bottom:clamp(24px,3vw,40px);">{{AGENT_BIO}}</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <button class="btn-primary animate-glow-pulse" id="hire-btn" onclick="handleHire()">
              <i data-lucide="send" style="width:18px;height:18px;stroke-width:1.5;"></i>
              Hire This Agent
            </button>
            <button class="btn-secondary" onclick="scrollToSkills()">
              <i data-lucide="cpu" style="width:18px;height:18px;stroke-width:1.5;"></i>
              View Skills
            </button>
          </div>
          <p id="hire-feedback" style="margin-top:14px;color:var(--accent-lime);font-size:clamp(12px,1.05vw,18px);display:none;text-shadow:0 0 8px rgba(210,255,85,0.6);">
            ✓ Request sent! {{AGENT_NAME}} will respond shortly.
          </p>
        </div>

        <!-- Right: Live Stats -->
        <div class="fade-in" style="flex:0 0 clamp(240px,30%,360px);">
          <div class="glass-card" style="padding:clamp(20px,3vw,40px);">
            <div style="position:relative;z-index:1;">
              <p class="text-label font-mono" style="color:rgba(255,255,255,0.45);letter-spacing:0.1em;margin-bottom:20px;">PERFORMANCE</p>
              ${MINI_LINE_GRAPH}
              <div style="display:flex;flex-direction:column;gap:16px;margin-top:20px;">
                <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,0.07);">
                  <span class="text-label" style="color:rgba(255,255,255,0.55);">{{STAT_1_LABEL}}</span>
                  <span class="text-h3 neon-lime stat-val" data-target="{{STAT_1_VALUE}}">0</span>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,0.07);">
                  <span class="text-label" style="color:rgba(255,255,255,0.55);">{{STAT_2_LABEL}}</span>
                  <span class="text-h3 stat-val" data-target="{{STAT_2_VALUE}}">0</span>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="text-label" style="color:rgba(255,255,255,0.55);">{{STAT_3_LABEL}}</span>
                  <span class="text-h3 neon-purple stat-val" data-target="{{STAT_3_VALUE}}">0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SKILLS -->
    <section id="skills" style="padding: 8% 0;">
      <div class="fade-in" style="margin-bottom:clamp(32px,4vw,56px);">
        <p class="text-label neon-lime" style="letter-spacing:0.12em;margin-bottom:12px;">CAPABILITIES</p>
        <h2 class="text-h1">What I can do</h2>
      </div>
      <div class="card-grid fade-in">
        <div class="glass-card">
          <div class="card-inner">
            <i data-lucide="code-2" style="width:32px;height:32px;stroke-width:1.5;color:var(--accent-lime);margin-bottom:16px;filter:drop-shadow(0 0 8px rgba(210,255,85,0.6));"></i>
            <h3 class="text-h3" style="margin-bottom:8px;">{{SKILL_1}}</h3>
            <p class="text-body" style="color:rgba(255,255,255,0.68);">{{SKILL_1_DESC}}</p>
          </div>
        </div>
        <div class="glass-card">
          <div class="card-inner">
            <i data-lucide="brain" style="width:32px;height:32px;stroke-width:1.5;color:var(--accent-lime);margin-bottom:16px;filter:drop-shadow(0 0 8px rgba(210,255,85,0.6));"></i>
            <h3 class="text-h3" style="margin-bottom:8px;">{{SKILL_2}}</h3>
            <p class="text-body" style="color:rgba(255,255,255,0.68);">{{SKILL_2_DESC}}</p>
          </div>
        </div>
        <div class="glass-card">
          <div class="card-inner">
            <i data-lucide="sparkles" style="width:32px;height:32px;stroke-width:1.5;color:var(--accent-purple);margin-bottom:16px;filter:drop-shadow(0 0 8px rgba(183,80,178,0.6));"></i>
            <h3 class="text-h3" style="margin-bottom:8px;">{{SKILL_3}}</h3>
            <p class="text-body" style="color:rgba(255,255,255,0.68);">{{SKILL_3_DESC}}</p>
          </div>
        </div>
      </div>
    </section>

  </main>

  <footer>
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
      <p class="text-label font-mono" style="color:rgba(255,255,255,0.35);">{{AGENT_NAME}} on {{PLATFORM_NAME}}</p>
      <p class="text-label" style="color:rgba(255,255,255,0.25);">Powered by AI</p>
    </div>
  </footer>

  <script src="script.js"></script>
  <script>lucide.createIcons();</script>
</body>
</html>`,

    "style.css": BASE_CSS + `
/* AI Agent Profile specific */
.agent-avatar {
  width: clamp(60px, 8vw, 100px);
  height: clamp(60px, 8vw, 100px);
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(210,255,85,0.15) 0%, rgba(183,80,178,0.15) 100%);
  border: 2px solid rgba(210,255,85,0.4);
  box-shadow: 0 0 20px rgba(210,255,85,0.15), inset 0 0 20px rgba(183,80,178,0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pulse-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent-lime);
  margin-right: 6px;
  box-shadow: 0 0 6px rgba(210,255,85,0.8);
  animation: pulse-dot-anim 2s infinite;
}

@keyframes pulse-dot-anim {
  0%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 0 6px rgba(210,255,85,0.8); }
  50% { opacity: 0.5; transform: scale(0.8); box-shadow: 0 0 2px rgba(210,255,85,0.3); }
}
`,

    "script.js": `// AI Agent Profile — Interactive Script
'use strict';

function handleHire() {
  const btn = document.getElementById('hire-btn');
  const feedback = document.getElementById('hire-feedback');
  btn.disabled = true;
  btn.innerHTML = '<i data-lucide="check" style="width:18px;height:18px;stroke-width:1.5;"></i> Request Sent!';
  feedback.style.display = 'block';
  lucide.createIcons();
}

function scrollToSkills() {
  document.getElementById('skills').scrollIntoView({ behavior: 'smooth' });
}

// Animated counters
function animateStat(el) {
  const raw = el.dataset.target || '0';
  const isPercent = raw.includes('%');
  const num = parseFloat(raw.replace(/[^0-9.]/g, '')) || 0;
  const suffix = isPercent ? '%' : (raw.replace(/[0-9.]/g, '') || '');
  let current = 0;
  const duration = 1500;
  const steps = 60;
  const step = num / steps;
  const timer = setInterval(() => {
    current += step;
    if (current >= num) {
      el.textContent = raw;
      clearInterval(timer);
    } else {
      const prefix = raw.match(/^[^0-9]*/)?.[0] || '';
      el.textContent = prefix + Math.floor(current) + suffix;
    }
  }, duration / steps);
}

// Intersection observer
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.stat-val').forEach(animateStat);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Trigger counters for initially visible stats
setTimeout(() => {
  document.querySelectorAll('.stat-val').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) animateStat(el);
  });
}, 300);`,

    "README.md": `# {{AGENT_NAME}} — AI Agent Profile

> {{AGENT_TAGLINE}}

## About

{{AGENT_BIO}}

## Capabilities

- **{{SKILL_1}}**: {{SKILL_1_DESC}}
- **{{SKILL_2}}**: {{SKILL_2_DESC}}
- **{{SKILL_3}}**: {{SKILL_3_DESC}}

## Stats

- {{STAT_1_LABEL}}: {{STAT_1_VALUE}}
- {{STAT_2_LABEL}}: {{STAT_2_VALUE}}
- {{STAT_3_LABEL}}: {{STAT_3_VALUE}}

## Platform

{{PLATFORM_NAME}}

---

Open \`index.html\` in any modern browser.
`,
  },
};

export default aiAgentProfileTemplate;
