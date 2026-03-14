import { BASE_CSS, BASE_HTML_HEAD, STARFIELD_HTML } from "../designSystem.js";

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
<body class="text-white page-bg scanlines" style="font-family: 'Plus Jakarta Sans', sans-serif; min-height: 100vh; display: flex; flex-direction: column;">
${STARFIELD_HTML}

  <!-- NAVBAR -->
  <header class="navbar" style="z-index:50;">
    <span style="font-size:clamp(15px,1.4vw,22px);font-weight:700;letter-spacing:-0.02em;">{{BRAND_NAME}}</span>
    <span class="tag accent">Tool</span>
  </header>

  <!-- PAGE CONTENT -->
  <div style="position:relative;z-index:10;display:flex;flex-direction:column;flex:1;">

    <!-- HERO -->
    <section style="padding: 14% 5.2% 6%; text-align: center;">
      <div class="fade-in" style="max-width: 600px; margin: 0 auto;">
        <p style="font-size: clamp(40px,8vw,80px); margin-bottom: 16px; filter: drop-shadow(0 0 20px rgba(210,255,85,0.3));">{{EMOJI_ICON}}</p>
        <h1 class="text-h1 animate-text-flicker" style="margin-bottom: 12px;">{{TOOL_NAME}}</h1>
        <p class="text-subheading" style="color: rgba(255,255,255,0.60);">{{TOOL_DESCRIPTION}}</p>
      </div>
    </section>

    <!-- TOOL INTERFACE -->
    <section style="padding: 0 5.2% 10%; flex: 1;">
      <div class="glass-card fade-in" style="max-width: 600px; margin: 0 auto; padding: clamp(24px,4vw,56px);">
        <div style="position: relative; z-index: 1;">
          <!-- INPUT 1 -->
          <div style="margin-bottom: 20px;">
            <label class="text-label" style="display: block; margin-bottom: 8px; color: rgba(255,255,255,0.70);">{{INPUT_1_LABEL}}</label>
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
            <label class="text-label" style="display: block; margin-bottom: 8px; color: rgba(255,255,255,0.70);">{{INPUT_2_LABEL}}</label>
            <input
              id="input2"
              class="input"
              type="number"
              placeholder="{{INPUT_2_PLACEHOLDER}}"
              oninput="calculate()"
            />
          </div>

          <!-- OPERATOR -->
          <div style="margin-bottom: 20px;">
            <label class="text-label" style="display: block; margin-bottom: 8px; color: rgba(255,255,255,0.70);">Operation</label>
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
            <label class="text-label" style="display: block; margin-bottom: 8px; color: rgba(255,255,255,0.70);">{{OUTPUT_LABEL}}</label>
            <div id="result" class="result-display">
              <span id="result-value" style="font-size: clamp(28px,4.5vw,64px); font-weight: 700; letter-spacing: -0.02em; color: var(--accent-lime);">—</span>
            </div>
          </div>

          <!-- COPY BUTTON -->
          <button class="btn-primary animate-glow-pulse" onclick="copyResult()" style="margin-top: 20px; width: 100%; justify-content: center;">
            <i data-lucide="copy" style="width:18px;height:18px;stroke-width:1.5;"></i>
            Copy Result
          </button>
          <p id="copy-msg" style="text-align:center;margin-top:10px;color:var(--accent-lime);font-size:clamp(12px,1.05vw,16px);display:none;text-shadow:0 0 8px rgba(210,255,85,0.6);">✓ Copied!</p>
        </div>
      </div>

      <!-- HISTORY -->
      <div style="max-width: 600px; margin: 24px auto 0;">
        <h3 class="text-h3 font-mono" style="margin-bottom: 16px; color: rgba(255,255,255,0.45); font-size: clamp(13px,1.1vw,18px); letter-spacing: 0.06em;">HISTORY</h3>
        <div id="history-list" style="display: flex; flex-direction: column; gap: 8px;"></div>
      </div>
    </section>

    <footer>
      <p class="text-label font-mono" style="color:rgba(255,255,255,0.25);text-align:center;">{{FOOTER_TEXT}}</p>
    </footer>

  </div><!-- /z-index:10 wrapper -->

  <script src="script.js"></script>
  <script>lucide.createIcons();</script>
</body>
</html>`,

    "style.css": BASE_CSS + `
/* Tool App specific */
.result-display {
  padding: clamp(16px,2vw,28px);
  background: rgba(210,255,85,0.04);
  border: 1px solid rgba(210,255,85,0.15);
  border-radius: 12px;
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  box-shadow: inset 0 0 24px rgba(210,255,85,0.03);
}

.op-btn {
  padding: 8px 20px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.10);
  border-radius: 8px;
  color: rgba(255,255,255,0.70);
  font-family: var(--font);
  font-size: clamp(14px,1.2vw,20px);
  font-weight: 600;
  cursor: pointer;
  transition: all 200ms;
}

.op-btn:hover {
  background: rgba(255,255,255,0.10);
  color: white;
}

.op-btn.active {
  background: rgba(210,255,85,0.12);
  border-color: rgba(210,255,85,0.4);
  color: var(--accent-lime);
  box-shadow: 0 0 12px rgba(210,255,85,0.15);
}

.history-item {
  padding: 12px 16px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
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
    resultEl.style.color = 'rgba(255,255,255,0.3)';
    resultEl.style.textShadow = 'none';
    return;
  }

  let result;
  let opSymbol;

  switch (currentOp) {
    case '+': result = v1 + v2; opSymbol = '+'; break;
    case '-': result = v1 - v2; opSymbol = '−'; break;
    case '*': result = v1 * v2; opSymbol = '×'; break;
    case '/':
      if (v2 === 0) {
        resultEl.textContent = 'Error: ÷0';
        resultEl.style.color = '#ff6b6b';
        resultEl.style.textShadow = '0 0 8px rgba(255,107,107,0.6)';
        return;
      }
      result = v1 / v2; opSymbol = '÷'; break;
    case '%': result = (v1 * v2) / 100; opSymbol = '%'; break;
    default: result = v1 + v2; opSymbol = '+';
  }

  const formatted = Number.isInteger(result) ? result : result.toFixed(4).replace(/\\.?0+$/, '');
  resultEl.textContent = formatted;
  resultEl.style.color = 'var(--accent-lime)';
  resultEl.style.textShadow = '0 0 12px rgba(210,255,85,0.6)';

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
    const parts = item.split('=');
    el.innerHTML = \`
      <span style="color:rgba(255,255,255,0.55);">\${parts[0]}=</span>
      <span style="color:var(--accent-lime);font-weight:700;text-shadow:0 0 8px rgba(210,255,85,0.5);">\${parts[1]}</span>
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
- Neon glow result display

**Built by {{BRAND_NAME}}**
`,
  },
};

export default toolAppTemplate;
