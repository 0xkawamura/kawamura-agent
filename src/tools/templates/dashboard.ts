import { BASE_CSS, BASE_HTML_HEAD, MINI_LINE_GRAPH } from "../designSystem.js";

export const dashboardTemplate = {
  slots: [
    "DASHBOARD_TITLE",
    "BRAND_NAME",
    "METRIC_1_LABEL", "METRIC_1_VALUE", "METRIC_1_UNIT",
    "METRIC_2_LABEL", "METRIC_2_VALUE", "METRIC_2_UNIT",
    "METRIC_3_LABEL", "METRIC_3_VALUE", "METRIC_3_UNIT",
    "METRIC_4_LABEL", "METRIC_4_VALUE", "METRIC_4_UNIT",
    "TABLE_TITLE",
    "ROW_1_NAME", "ROW_1_VALUE", "ROW_1_STATUS",
    "ROW_2_NAME", "ROW_2_VALUE", "ROW_2_STATUS",
    "ROW_3_NAME", "ROW_3_VALUE", "ROW_3_STATUS",
    "EMOJI_ICON",
  ],
  files: {
    "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{DASHBOARD_TITLE}} — {{BRAND_NAME}}</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>{{EMOJI_ICON}}</text></svg>">
${BASE_HTML_HEAD}
  <link rel="stylesheet" href="style.css">
</head>
<body class="bg-black text-white" style="font-family: 'Plus Jakarta Sans', sans-serif; min-height: 100vh;">

  <!-- SIDEBAR -->
  <aside id="sidebar">
    <div style="padding: 32px 24px;">
      <svg width="140" height="32" viewBox="0 0 140 32" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin-bottom:40px;">
        <rect x="0" y="4" width="20" height="20" rx="3" fill="white"/>
        <rect x="4" y="8" width="12" height="12" rx="2" fill="black"/>
        <text x="27" y="20" fill="white" font-size="15" font-weight="700" font-family="Plus Jakarta Sans, sans-serif" letter-spacing="-0.3">{{BRAND_NAME}}</text>
      </svg>
      <nav class="sidebar-nav">
        <button class="sidebar-item active" onclick="setTab('overview')">
          <i data-lucide="layout-dashboard" style="width:18px;height:18px;stroke-width:1.5;"></i>
          Overview
        </button>
        <button class="sidebar-item" onclick="setTab('analytics')">
          <i data-lucide="bar-chart-2" style="width:18px;height:18px;stroke-width:1.5;"></i>
          Analytics
        </button>
        <button class="sidebar-item" onclick="setTab('table')">
          <i data-lucide="list" style="width:18px;height:18px;stroke-width:1.5;"></i>
          {{TABLE_TITLE}}
        </button>
        <button class="sidebar-item" onclick="setTab('settings')">
          <i data-lucide="settings" style="width:18px;height:18px;stroke-width:1.5;"></i>
          Settings
        </button>
      </nav>
    </div>
    <div style="padding: 24px; margin-top: auto; border-top: 1px solid rgba(255,255,255,0.08);">
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--accent-lime),var(--accent-purple));"></div>
        <div>
          <p style="font-size:clamp(12px,1.05vw,16px);font-weight:600;">Admin</p>
          <p style="font-size:clamp(11px,0.9vw,14px);color:rgba(255,255,255,0.5);">admin@{{BRAND_NAME}}.io</p>
        </div>
      </div>
    </div>
  </aside>

  <!-- MAIN CONTENT -->
  <main id="main-content">
    <!-- TOP BAR -->
    <div class="topbar">
      <div>
        <h1 style="font-size:clamp(18px,2vw,28px);font-weight:700;letter-spacing:-0.02em;" id="page-title">{{DASHBOARD_TITLE}}</h1>
        <p style="font-size:clamp(11px,0.9vw,14px);color:rgba(255,255,255,0.5);margin-top:2px;" id="page-subtitle">Real-time overview</p>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <button id="refresh-btn" class="btn-secondary" style="padding:8px 16px;font-size:13px;" onclick="refreshData()">
          <i data-lucide="refresh-cw" style="width:14px;height:14px;stroke-width:1.5;"></i>
          Refresh
        </button>
        <span class="tag accent" id="live-badge">● Live</span>
      </div>
    </div>

    <!-- OVERVIEW TAB -->
    <div id="tab-overview" class="tab-content active">
      <!-- METRIC CARDS -->
      <div class="metrics-grid">
        <div class="glass-card metric-card fade-in">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;position:relative;z-index:1;">
            <i data-lucide="activity" style="width:24px;height:24px;stroke-width:1.5;color:var(--accent-lime);"></i>
            <span class="tag accent" style="font-size:11px;">+12%</span>
          </div>
          <div style="position:relative;z-index:1;">
            <div style="display:flex;align-items:baseline;gap:6px;">
              <span class="text-stat metric-val" data-target="{{METRIC_1_VALUE}}">0</span>
              <span class="text-stat-unit">{{METRIC_1_UNIT}}</span>
            </div>
            <p class="text-label" style="color:rgba(255,255,255,0.6);margin-top:4px;">{{METRIC_1_LABEL}}</p>
          </div>
        </div>
        <div class="glass-card metric-card fade-in">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;position:relative;z-index:1;">
            <i data-lucide="trending-up" style="width:24px;height:24px;stroke-width:1.5;color:var(--accent-lime);"></i>
            <span class="tag accent" style="font-size:11px;">+8%</span>
          </div>
          <div style="position:relative;z-index:1;">
            <div style="display:flex;align-items:baseline;gap:6px;">
              <span class="text-stat metric-val" data-target="{{METRIC_2_VALUE}}">0</span>
              <span class="text-stat-unit">{{METRIC_2_UNIT}}</span>
            </div>
            <p class="text-label" style="color:rgba(255,255,255,0.6);margin-top:4px;">{{METRIC_2_LABEL}}</p>
          </div>
        </div>
        <div class="glass-card metric-card fade-in">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;position:relative;z-index:1;">
            <i data-lucide="users" style="width:24px;height:24px;stroke-width:1.5;color:var(--accent-purple);"></i>
            <span class="tag" style="font-size:11px;">+5%</span>
          </div>
          <div style="position:relative;z-index:1;">
            <div style="display:flex;align-items:baseline;gap:6px;">
              <span class="text-stat metric-val" data-target="{{METRIC_3_VALUE}}">0</span>
              <span class="text-stat-unit">{{METRIC_3_UNIT}}</span>
            </div>
            <p class="text-label" style="color:rgba(255,255,255,0.6);margin-top:4px;">{{METRIC_3_LABEL}}</p>
          </div>
        </div>
        <div class="glass-card metric-card fade-in">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;position:relative;z-index:1;">
            <i data-lucide="dollar-sign" style="width:24px;height:24px;stroke-width:1.5;color:var(--accent-purple);"></i>
            <span class="tag" style="font-size:11px;">+20%</span>
          </div>
          <div style="position:relative;z-index:1;">
            <div style="display:flex;align-items:baseline;gap:6px;">
              <span class="text-stat metric-val" data-target="{{METRIC_4_VALUE}}">0</span>
              <span class="text-stat-unit">{{METRIC_4_UNIT}}</span>
            </div>
            <p class="text-label" style="color:rgba(255,255,255,0.6);margin-top:4px;">{{METRIC_4_LABEL}}</p>
          </div>
        </div>
      </div>

      <!-- CHART ROW -->
      <div style="display:grid;grid-template-columns:2fr 1fr;gap:clamp(12px,1.5vw,24px);margin-top:clamp(12px,1.5vw,24px);">
        <div class="glass-card fade-in" style="padding:clamp(20px,2.5vw,32px);">
          <div style="position:relative;z-index:1;">
            <h3 class="text-h3" style="margin-bottom:4px;">Performance Over Time</h3>
            <p class="text-body" style="color:rgba(255,255,255,0.5);margin-bottom:24px;">Last 30 days</p>
            <div id="chart-container" style="height:120px;display:flex;align-items:flex-end;gap:4px;">
            </div>
          </div>
        </div>
        <div class="glass-card fade-in" style="padding:clamp(20px,2.5vw,32px);">
          <div style="position:relative;z-index:1;">
            <h3 class="text-h3" style="margin-bottom:4px;">Trend</h3>
            <p class="text-body" style="color:rgba(255,255,255,0.5);margin-bottom:16px;">Growth trajectory</p>
            ${MINI_LINE_GRAPH}
            <p style="margin-top:12px;font-size:clamp(22px,3vw,40px);font-weight:700;color:var(--accent-lime);">+34%</p>
            <p class="text-label" style="color:rgba(255,255,255,0.6);">vs last month</p>
          </div>
        </div>
      </div>
    </div>

    <!-- TABLE TAB -->
    <div id="tab-table" class="tab-content" style="display:none;">
      <div class="glass-card" style="padding:clamp(20px,2.5vw,32px);">
        <div style="position:relative;z-index:1;">
          <h2 class="text-h2" style="margin-bottom:24px;">{{TABLE_TITLE}}</h2>
          <table style="width:100%;border-collapse:collapse;">
            <thead>
              <tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
                <th style="text-align:left;padding:12px 0;font-size:clamp(11px,0.9vw,14px);color:rgba(255,255,255,0.5);font-weight:500;">Name</th>
                <th style="text-align:right;padding:12px 0;font-size:clamp(11px,0.9vw,14px);color:rgba(255,255,255,0.5);font-weight:500;">Value</th>
                <th style="text-align:right;padding:12px 0;font-size:clamp(11px,0.9vw,14px);color:rgba(255,255,255,0.5);font-weight:500;">Status</th>
              </tr>
            </thead>
            <tbody id="data-table">
              <tr style="border-bottom:1px solid rgba(255,255,255,0.05);">
                <td style="padding:16px 0;font-size:clamp(13px,1.1vw,18px);">{{ROW_1_NAME}}</td>
                <td style="padding:16px 0;text-align:right;font-size:clamp(13px,1.1vw,18px);font-weight:600;color:var(--accent-lime);">{{ROW_1_VALUE}}</td>
                <td style="padding:16px 0;text-align:right;"><span class="tag accent">{{ROW_1_STATUS}}</span></td>
              </tr>
              <tr style="border-bottom:1px solid rgba(255,255,255,0.05);">
                <td style="padding:16px 0;font-size:clamp(13px,1.1vw,18px);">{{ROW_2_NAME}}</td>
                <td style="padding:16px 0;text-align:right;font-size:clamp(13px,1.1vw,18px);font-weight:600;color:var(--accent-lime);">{{ROW_2_VALUE}}</td>
                <td style="padding:16px 0;text-align:right;"><span class="tag">{{ROW_2_STATUS}}</span></td>
              </tr>
              <tr>
                <td style="padding:16px 0;font-size:clamp(13px,1.1vw,18px);">{{ROW_3_NAME}}</td>
                <td style="padding:16px 0;text-align:right;font-size:clamp(13px,1.1vw,18px);font-weight:600;color:var(--accent-purple);">{{ROW_3_VALUE}}</td>
                <td style="padding:16px 0;text-align:right;"><span class="tag">{{ROW_3_STATUS}}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ANALYTICS TAB -->
    <div id="tab-analytics" class="tab-content" style="display:none;">
      <div class="glass-card" style="padding:clamp(20px,2.5vw,32px);text-align:center;">
        <div style="position:relative;z-index:1;">
          <i data-lucide="bar-chart-2" style="width:48px;height:48px;stroke-width:1;color:rgba(255,255,255,0.3);margin-bottom:16px;"></i>
          <h2 class="text-h2" style="margin-bottom:8px;">Analytics Coming Soon</h2>
          <p class="text-body" style="color:rgba(255,255,255,0.5);">Detailed analytics will be available here.</p>
        </div>
      </div>
    </div>

    <!-- SETTINGS TAB -->
    <div id="tab-settings" class="tab-content" style="display:none;">
      <div class="glass-card" style="padding:clamp(20px,2.5vw,32px);">
        <div style="position:relative;z-index:1;">
          <h2 class="text-h2" style="margin-bottom:24px;">Settings</h2>
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
              <div>
                <p class="text-body" style="font-weight:600;">Dark Mode</p>
                <p class="text-label" style="color:rgba(255,255,255,0.5);margin-top:2px;">Always enabled</p>
              </div>
              <div style="width:44px;height:24px;background:var(--accent-lime);border-radius:12px;cursor:pointer;position:relative;">
                <div style="position:absolute;right:4px;top:4px;width:16px;height:16px;border-radius:50%;background:#000;"></div>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 0;">
              <div>
                <p class="text-body" style="font-weight:600;">Notifications</p>
                <p class="text-label" style="color:rgba(255,255,255,0.5);margin-top:2px;">Real-time alerts</p>
              </div>
              <div id="notif-toggle" style="width:44px;height:24px;background:rgba(255,255,255,0.15);border-radius:12px;cursor:pointer;position:relative;" onclick="toggleNotif()">
                <div id="notif-dot" style="position:absolute;left:4px;top:4px;width:16px;height:16px;border-radius:50%;background:rgba(255,255,255,0.6);transition:all 300ms;"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>

  <script src="script.js"></script>
  <script>lucide.createIcons();</script>
</body>
</html>`,

    "style.css": BASE_CSS + `
/* Dashboard layout */
body { display: flex; }

#sidebar {
  width: 220px;
  min-height: 100vh;
  background: rgba(255,255,255,0.03);
  border-right: 1px solid rgba(255,255,255,0.08);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

#main-content {
  flex: 1;
  padding: clamp(16px,2.5vw,32px);
  overflow-y: auto;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: clamp(16px,2vw,32px);
  padding-bottom: clamp(12px,1.5vw,20px);
  border-bottom: 1px solid rgba(255,255,255,0.08);
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: rgba(255,255,255,0.6);
  font-family: var(--font);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 200ms;
  text-align: left;
  width: 100%;
}

.sidebar-item:hover { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.9); }
.sidebar-item.active { background: rgba(255,255,255,0.08); color: white; }

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: clamp(10px,1.5vw,20px);
}

.metric-card { padding: clamp(16px,2vw,28px); }
.metric-card .card-inner { min-height: 0; padding: 0; }

.tab-content.active { display: block; }

.bar-item {
  flex: 1;
  background: rgba(210,255,85,0.3);
  border-radius: 4px 4px 0 0;
  transition: height 800ms ease;
  min-width: 0;
}
`,

    "script.js": `// Dashboard — Interactive Script
'use strict';

let notifEnabled = false;
const tabs = ['overview', 'analytics', 'table', 'settings'];

function setTab(id) {
  tabs.forEach(t => {
    const content = document.getElementById('tab-' + t);
    const btn = document.querySelector(\`.sidebar-item[onclick="setTab('\${t}')"]\`);
    if (content) content.style.display = 'none';
    if (btn) btn.classList.remove('active');
  });
  const target = document.getElementById('tab-' + id);
  const activeBtn = document.querySelector(\`.sidebar-item[onclick="setTab('\${id}')"]\`);
  if (target) { target.style.display = 'block'; }
  if (activeBtn) activeBtn.classList.add('active');

  const titles = {
    overview: 'Dashboard Overview',
    analytics: 'Analytics',
    table: '{{TABLE_TITLE}}',
    settings: 'Settings'
  };
  document.getElementById('page-title').textContent = titles[id] || id;
  lucide.createIcons();
}

function refreshData() {
  const btn = document.getElementById('refresh-btn');
  btn.innerHTML = '<i data-lucide="loader" style="width:14px;height:14px;stroke-width:1.5;"></i> Refreshing...';
  lucide.createIcons();
  setTimeout(() => {
    animateCounters();
    renderChart();
    btn.innerHTML = '<i data-lucide="refresh-cw" style="width:14px;height:14px;stroke-width:1.5;"></i> Refresh';
    lucide.createIcons();
  }, 1000);
}

function toggleNotif() {
  notifEnabled = !notifEnabled;
  const toggle = document.getElementById('notif-toggle');
  const dot = document.getElementById('notif-dot');
  if (notifEnabled) {
    toggle.style.background = 'var(--accent-lime)';
    dot.style.left = '24px';
    dot.style.background = '#000';
  } else {
    toggle.style.background = 'rgba(255,255,255,0.15)';
    dot.style.left = '4px';
    dot.style.background = 'rgba(255,255,255,0.6)';
  }
}

function animateCounters() {
  document.querySelectorAll('.metric-val').forEach(el => {
    const raw = el.dataset.target || '0';
    const num = parseFloat(raw.replace(/[^0-9.]/g, '')) || 0;
    const suffix = raw.replace(/[0-9.]/g, '');
    let start = 0;
    const step = num / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= num) {
        el.textContent = num + suffix;
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(start) + suffix;
      }
    }, 16);
  });
}

function renderChart() {
  const container = document.getElementById('chart-container');
  if (!container) return;
  container.innerHTML = '';
  const data = Array.from({length: 30}, () => 20 + Math.random() * 80);
  const max = Math.max(...data);
  data.forEach((val, i) => {
    const bar = document.createElement('div');
    bar.className = 'bar-item';
    bar.style.height = '0%';
    bar.style.background = i > 25 ? 'var(--accent-lime)' : 'rgba(210,255,85,0.3)';
    container.appendChild(bar);
    setTimeout(() => {
      bar.style.height = ((val / max) * 100) + '%';
    }, i * 30);
  });
}

// Fade-in observer
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Init
animateCounters();
renderChart();`,

    "README.md": `# {{DASHBOARD_TITLE}} — {{BRAND_NAME}}

A real-time analytics dashboard for tracking key metrics.

## Metrics

- **{{METRIC_1_LABEL}}**: {{METRIC_1_VALUE}} {{METRIC_1_UNIT}}
- **{{METRIC_2_LABEL}}**: {{METRIC_2_VALUE}} {{METRIC_2_UNIT}}
- **{{METRIC_3_LABEL}}**: {{METRIC_3_VALUE}} {{METRIC_3_UNIT}}
- **{{METRIC_4_LABEL}}**: {{METRIC_4_VALUE}} {{METRIC_4_UNIT}}

## Usage

Open \`index.html\` in any modern browser. No build step required.
`,
  },
};

export default dashboardTemplate;
