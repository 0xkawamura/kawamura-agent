import { BASE_CSS, BASE_HTML_HEAD } from "../designSystem.js";

export const toolAppTemplate = {
  slots: [
    "TOOL_NAME",
    "TOOL_DESCRIPTION",
    "BRAND_NAME",
    "INPUT_1_LABEL", "INPUT_1_PLACEHOLDER",
    "INPUT_2_LABEL", "INPUT_2_PLACEHOLDER",
    "OUTPUT_LABEL",
    "EMOJI_ICON",
    "FOOTER_TEXT",
  ],
  files: {
    "index.html": `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{TOOL_NAME}} — {{BRAND_NAME}}</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>{{EMOJI_ICON}}</text></svg>">
${BASE_HTML_HEAD}
  <link rel="stylesheet" href="style.css">
</head>
<body class="bg-black text-white page-bg" style="font-family: 'Plus Jakarta Sans', sans-serif; min-height: 100vh; display: flex; flex-direction: column;">

  <!-- NAVBAR -->
  <header class="navbar">
    <span style="font-size:clamp(15px,1.4vw,22px);font-weight:700;letter-spacing:-0.02em;">{{BRAND_NAME}}</span>
    <span class="tag accent">Tool</span>
  </header>

  <!-- HERO -->
  <section style="padding: 14% 5.2% 6%; text-align: center;">
    <div class="fade-in" style="max-width: 600px; margin: 0 auto;">
      <p style="font-size: clamp(40px,8vw,80px); margin-bottom: 16px;">{{EMOJI_ICON}}</p>
      <h1 class="text-h1" style="margin-bottom: 12px;">{{TOOL_NAME}}</h1>
      <p class="text-subheading" style="color: rgba(255,255,255,0.6);">{{TOOL_DESCRIPTION}}</p>
    </div>
  </section>

  <!-- TOOL INTERFACE -->
  <section style="padding: 0 5.2% 10%; flex: 1;">
    <div class="glass-card fade-in" style="max-width: 600px; margin: 0 auto; padding: clamp(24px,4vw,56px);">
      <div style="position: relative; z-index: 1;">
        <!-- INPUT 1 -->
        <div style="margin-bottom: 20px;">
          <label class="text-label" style="display: block; margin-bottom: 8px; color: rgba(255,255,255,0.75);">{{INPUT_1_LABEL}}</label>
          <input
            id="input1"
            class="input"
            type="number"
            placeholder="{{INPUT_1_PLACEHOLDER}}"
            oninput="calculate()"
          />
        </div>

        <!-- INPUT 2 -->
        <div style="margin-bottom: 20px;">
          <label class="text-label" style="display: block; margin-bottom: 8px; color: rgba(255,255,255,0.75);">{{INPUT_2_LABEL}}</label>
          <input
            id="input2"
            class="input"
            type="number"
            placeholder="{{INPUT_2_PLACEHOLDER}}"
            oninput="calculate()"
          />
        </div>

        <!-- OPERATOR (for calculator-style tools) -->
        <div style="margin-bottom: 20px;">
          <label class="text-label" style="display: block; margin-bottom: 8px; color: rgba(255,255,255,0.75);">Operation</label>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;" id="op-btns">
            <button class="op-btn active" data-op="+" onclick="selectOp(this)">+</button>
            <button class="op-btn" data-op="-" onclick="selectOp(this)">−</button>
            <button class="op-btn" data-op="*" onclick="selectOp(this)">×</button>
            <button class="op-btn" data-op="/" onclick="selectOp(this)">÷</button>
            <button class="op-btn" data-op="%" onclick="selectOp(this)">%</button>
          </div>
        </div>

        <!-- DIVIDER -->
        <div class="divider" style="margin: 24px 0;"></div>

        <!-- OUTPUT -->
        <div>
          <label class="text-label" style="display: block; margin-bottom: 8px; color: rgba(255,255,255,0.75);">{{OUTPUT_LABEL}}</label>
          <div id="result" class="result-display">
            <span id="result-value" style="font-size: clamp(28px,4.5vw,64px); font-weight: 700; letter-spacing: -0.02em; color: var(--accent-lime);">—</span>
          </div>
        </div>

        <!-- COPY BUTTON -->
        <button class="btn-primary" onclick="copyResult()" style="margin-top: 20px; width: 100%; justify-content: center;">
          <i data-lucide="copy" style="width:18px;height:18px;stroke-width:1.5;"></i>
          Copy Result
        </button>
        <p id="copy-msg" style="text-align:center;margin-top:10px;color:var(--accent-lime);font-size:clamp(12px,1.05vw,16px);display:none;">✓ Copied!</p>
      </div>
    </div>

    <!-- HISTORY -->
    <div style="max-width: 600px; margin: 24px auto 0;">
      <h3 class="text-h3" style="margin-bottom: 16px; color: rgba(255,255,255,0.6);">History</h3>
      <div id="history-list" style="display: flex; flex-direction: column; gap: 8px;"></div>
    </div>
  </section>

  <footer>
    <p class="text-label" style="color:rgba(255,255,255,0.3);text-align:center;">{{FOOTER_TEXT}}</p>
  </footer>

  <script src="script.js"></script>
  <script>lucide.createIcons();</script>
</body>
</html>`,

    "style.css": BASE_CSS + `
/* Tool App specific */
.result-display {
  padding: clamp(16px,2vw,28px);
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 12px;
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.op-btn {
  padding: 8px 20px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 8px;
  color: rgba(255,255,255,0.75);
  font-family: var(--font);
  font-size: clamp(14px,1.2vw,20px);
  font-weight: 600;
  cursor: pointer;
  transition: all 200ms;
}

.op-btn:hover {
  background: rgba(255,255,255,0.12);
  color: white;
}

.op-btn.active {
  background: rgba(210,255,85,0.15);
  border-color: rgba(210,255,85,0.4);
  color: var(--accent-lime);
}

.history-item {
  padding: 12px 16px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: clamp(12px,1.05vw,16px);
  animation: slideIn 200ms ease;
}

@keyframes slideIn {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}
`,

    "script.js": `// Tool App — Interactive Script
'use strict';

let currentOp = '+';
const history = [];

function selectOp(btn) {
  document.querySelectorAll('.op-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentOp = btn.dataset.op;
  calculate();
}

function calculate() {
  const v1 = parseFloat(document.getElementById('input1').value);
  const v2 = parseFloat(document.getElementById('input2').value);
  const resultEl = document.getElementById('result-value');

  if (isNaN(v1) || isNaN(v2)) {
    resultEl.textContent = '—';
    resultEl.style.color = 'rgba(255,255,255,0.4)';
    return;
  }

  let result;
  let opSymbol;

  switch (currentOp) {
    case '+': result = v1 + v2; opSymbol = '+'; break;
    case '-': result = v1 - v2; opSymbol = '−'; break;
    case '*': result = v1 * v2; opSymbol = '×'; break;
    case '/':
      if (v2 === 0) { resultEl.textContent = 'Error: ÷0'; resultEl.style.color = '#ff6b6b'; return; }
      result = v1 / v2; opSymbol = '÷'; break;
    case '%': result = (v1 * v2) / 100; opSymbol = '%'; break;
    default: result = v1 + v2; opSymbol = '+';
  }

  const formatted = Number.isInteger(result) ? result : result.toFixed(4).replace(/\\.?0+$/, '');
  resultEl.textContent = formatted;
  resultEl.style.color = 'var(--accent-lime)';

  // Add to history
  const expr = \`\${v1} \${opSymbol} \${v2} = \${formatted}\`;
  addHistory(expr);
}

function addHistory(expr) {
  history.unshift(expr);
  if (history.length > 5) history.pop();

  const list = document.getElementById('history-list');
  list.innerHTML = '';
  history.forEach(item => {
    const el = document.createElement('div');
    el.className = 'history-item';
    el.innerHTML = \`
      <span style="color:rgba(255,255,255,0.7);">\${item.split('=')[0]}=</span>
      <span style="color:var(--accent-lime);font-weight:700;">\${item.split('=')[1]}</span>
    \`;
    list.appendChild(el);
  });
}

function copyResult() {
  const val = document.getElementById('result-value').textContent;
  if (val === '—') return;
  navigator.clipboard.writeText(val).then(() => {
    const msg = document.getElementById('copy-msg');
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', 2000);
  });
}

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  if (e.key === 'Enter') calculate();
  if (e.key === 'c' && (e.ctrlKey || e.metaKey)) copyResult();
});

// Fade-in
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));`,

    "README.md": `# {{TOOL_NAME}}

> {{TOOL_DESCRIPTION}}

## Usage

1. Open \`index.html\` in any modern browser
2. Enter values in the input fields
3. Select an operation
4. See the result instantly
5. Copy result with the button or Ctrl+C

## Features

- Real-time calculation as you type
- Multiple operations: +, −, ×, ÷, %
- Calculation history (last 5)
- Keyboard shortcut: Enter to calculate, Ctrl+C to copy

**Built by {{BRAND_NAME}}**
`,
  },
};

export default toolAppTemplate;
