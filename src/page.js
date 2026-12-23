export const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <style>
    .t,.b{transform-origin:32px 32px}
    .t{animation:ct 11.7s cubic-bezier(.45,0,.2,1) infinite}
    .b{animation:cb 11.7s cubic-bezier(.45,0,.2,1) infinite}
    @keyframes ct{0%,54%{transform:rotate(0deg) translateY(0)}64%{transform:rotate(180deg) translateY(-2.4px)}74%,84%{transform:rotate(180deg) translateY(0)}96%,100%{transform:rotate(360deg) translateY(0)}}
    @keyframes cb{0%,54%{transform:rotate(0deg) translateY(0)}64%{transform:rotate(180deg) translateY(2.4px)}74%,84%{transform:rotate(180deg) translateY(0)}96%,100%{transform:rotate(360deg) translateY(0)}}
    @media(prefers-reduced-motion:reduce){.t,.b{animation:none}}
  </style>
  <rect width="64" height="64" rx="14" fill="#141312"/>
  <path class="t" d="M6 30A22 22 0 0 1 50 30H37A9 9 0 0 0 19 30Z" fill="#faf9f7"/>
  <path class="b" d="M58 34A22 22 0 0 1 14 34H27A9 9 0 0 0 45 34Z" fill="#f38020"/>
</svg>`;

export const PAGE_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>cosm-ui · Benchmark Lab for Constrained Surfaces</title>
<meta name="description" content="Blood-compiled COSM core benchmark lab for Browser, Worker, Node, Bun, Linux headless GPU, and constrained viewports (including 640x480 R36S simulation).">
<link rel="icon" href="./favicon.svg" type="image/svg+xml">
<style>
:root{
  --bg:#141312;--card:#1b1a18;--rec:#100f0e;--line:#2c2a27;--fg:#faf9f7;--mut:#a29d97;
  --brand:#f38020;--gold:#e8b959;--good:#4cc38a;--bad:#e5706b;--blue:#60a5fa;
  --sans:system-ui,-apple-system,"SF Pro Display","Segoe UI",Roboto,sans-serif;
  --mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace;
}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--fg);font:400 14.5px/1.5 var(--sans);-webkit-font-smoothing:antialiased}
a{color:var(--brand);text-decoration:none}
a:hover{text-decoration:underline}
header{position:sticky;top:0;z-index:30;background:rgba(20,19,18,.92);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.hin{max-width:1160px;margin:0 auto;padding:11px 18px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.logo{display:inline-flex;align-items:center;gap:10px;font-weight:700;font-size:16px;color:var(--fg);letter-spacing:-.02em}
.logo svg{width:26px;height:26px;border-radius:7px}
.logo .wt,.logo .wb{transform-origin:32px 32px}
.logo .wt{animation:wt 11.7s cubic-bezier(.45,0,.2,1) infinite}
.logo .wb{animation:wb 11.7s cubic-bezier(.45,0,.2,1) infinite}
@keyframes wt{0%,54%{transform:rotate(0deg)}64%{transform:rotate(180deg) translateY(-2.4px)}74%,84%{transform:rotate(180deg)}96%,100%{transform:rotate(360deg)}}
@keyframes wb{0%,54%{transform:rotate(0deg)}64%{transform:rotate(180deg) translateY(2.4px)}74%,84%{transform:rotate(180deg)}96%,100%{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.logo .wt,.logo .wb{animation:none}}
.badges{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
.pill{font:500 11.5px/1 var(--mono);padding:5px 10px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--mut)}
.pill.live{border-color:rgba(76,195,138,.45);color:var(--good)}
.pill.brand{border-color:rgba(243,128,32,.45);color:var(--brand)}
main{max-width:1160px;margin:0 auto;padding:26px 18px 72px;display:grid;gap:26px}
.hero{display:grid;gap:10px}
h1{margin:0;font-size:clamp(26px,4vw,40px);line-height:1.1;letter-spacing:-.03em}
.lead{margin:0;color:var(--mut);max-width:780px;font-size:15px}
.tabs{display:flex;gap:8px;flex-wrap:wrap;border-bottom:1px solid var(--line);padding-bottom:10px}
.tab{font:600 13px/1 var(--sans);padding:9px 14px;border-radius:9px;border:1px solid var(--line);background:var(--card);color:var(--mut);cursor:pointer}
.tab:hover{border-color:var(--brand);color:var(--fg)}
.tab.active{background:var(--brand);color:#141312;border-color:var(--brand)}
.panel{display:none;gap:18px}
.panel.active{display:grid}
.grid2{display:grid;gap:16px;grid-template-columns:1.08fr .92fr}
.grid3{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
@media(max-width:860px){.grid2{grid-template-columns:1fr}}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;display:grid;gap:12px;align-content:start}
.card h2,.card h3{margin:0;font-size:16px;letter-spacing:-.015em}
.sub{margin:0;color:var(--mut);font-size:12.5px}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between}
.row-l{display:flex;gap:7px;flex-wrap:wrap;align-items:center}
.btn{font:600 12.5px/1 var(--sans);padding:8px 12px;border-radius:8px;border:1px solid var(--line);background:var(--rec);color:var(--fg);cursor:pointer}
.btn:hover{border-color:var(--brand)}
.btn:disabled{opacity:.5;cursor:not-allowed}
.btn.pri{background:var(--brand);color:#141312;border-color:var(--brand)}
.btn.good{background:rgba(76,195,138,.14);color:var(--good);border-color:rgba(76,195,138,.45)}
.btn.bad{background:rgba(229,112,107,.14);color:var(--bad);border-color:rgba(229,112,107,.45)}
.btn.sm{padding:6px 9px;font-size:11.5px}
.stats{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(145px,1fr))}
.st{background:var(--rec);border:1px solid var(--line);border-radius:10px;padding:11px 13px}
.st b{display:block;font-size:19px;font-variant-numeric:tabular-nums;color:var(--gold);font-family:var(--mono)}
.st span{font-size:11px;color:var(--mut);font-family:var(--mono)}
textarea{width:100%;min-height:195px;resize:vertical;border-radius:10px;border:1px solid var(--line);background:var(--rec);color:var(--fg);padding:11px;font:400 12.5px/1.5 var(--mono)}
pre{margin:0;background:var(--rec);border:1px solid var(--line);border-radius:10px;padding:12px;overflow:auto;font:400 12px/1.5 var(--mono);color:#e5e2dc}
.stage-wrap{background:var(--rec);border:1px solid var(--line);border-radius:12px;padding:12px;display:grid;justify-items:center;gap:10px;overflow:auto}
#surface-shell{position:relative;border-radius:12px;overflow:hidden;border:1px solid var(--line);background:#141312;transition:width .18s ease,height .18s ease}
#surface{position:relative;width:100%;height:100%;overflow:hidden;user-select:none;touch-action:pan-y;cursor:pointer}
#surface canvas,#access,#access-overlay,:is(#access,#access-overlay) button{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
:is(#access,#access-overlay) button{background:none;border:0;padding:0;color:transparent}
.r36s-bezel{display:none;width:100%;max-width:680px;background:#1e1c24;border:2px solid #383447;border-radius:18px;padding:14px;gap:12px}
.r36s-bezel.on{display:grid}
.r36s-controls{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:4px 8px}
.dpad{display:grid;grid-template-columns:repeat(3,34px);grid-template-rows:repeat(3,34px);gap:3px}
.dpad button,.abxy button{border:1px solid #49445c;background:#2b2836;color:#faf9f7;border-radius:8px;font:700 12px var(--mono);cursor:pointer}
.dpad button:active,.abxy button:active{background:var(--brand);color:#141312}
.abxy{display:grid;grid-template-columns:repeat(3,36px);grid-template-rows:repeat(3,36px);gap:4px}
.abxy button{border-radius:999px}
.abxy .ba{background:#166534;border-color:#22c55e}
.abxy .bb{background:#7f1d1d;border-color:#ef4444}
.abxy .bx{background:#1e3a8a;border-color:#3b82f6}
.abxy .by{background:#7c2d12;border-color:#f38020}
table{width:100%;border-collapse:collapse;font-size:12.5px}
th,td{text-align:left;padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top}
th{color:var(--mut);font:600 11px var(--mono);text-transform:uppercase;letter-spacing:.04em}
td.num{font-family:var(--mono);font-variant-numeric:tabular-nums;color:var(--gold)}
.bar-track{height:10px;background:var(--rec);border:1px solid var(--line);border-radius:999px;overflow:hidden}
.bar-fill{height:100%;background:linear-gradient(90deg,var(--brand),var(--gold));width:0%;transition:width .12s linear}
.bar-fill.good{background:linear-gradient(90deg,#16a34a,var(--good))}
.bar-fill.blue{background:linear-gradient(90deg,#2563eb,var(--blue))}
.bar-fill.bad{background:linear-gradient(90deg,#b91c1c,var(--bad))}
.race-grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}
.race-box{background:var(--rec);border:1px solid var(--line);border-radius:10px;padding:12px;display:grid;gap:8px}
.race-code{height:110px;overflow:hidden;font:400 11px/1.4 var(--mono);color:var(--mut);white-space:pre-wrap;word-break:break-all;background:#0b0a0a;border-radius:6px;padding:8px}
.log{font:400 12px/1.45 var(--mono);color:var(--good);background:var(--rec);border:1px solid var(--line);border-radius:8px;padding:8px 10px;min-height:36px}
.err{color:var(--bad);font:500 12.5px var(--mono)}
.range-row{display:flex;align-items:center;gap:10px;font:500 12px var(--mono);color:var(--mut)}
input[type=range]{accent-color:var(--brand);flex:1}
</style>
</head>
<body>
<header>
  <div class="hin">
    <div class="logo">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#141312"/>
        <path class="wt" d="M6 30A22 22 0 0 1 50 30H37A9 9 0 0 0 19 30Z" fill="#faf9f7"/>
        <path class="wb" d="M58 34A22 22 0 0 1 14 34H27A9 9 0 0 0 45 34Z" fill="#f38020"/>
      </svg>
      <span>cosm-ui</span>
      <span class="pill brand">benchmark lab</span>
    </div>
    <div class="badges">
      <span class="pill live" id="hdr-renderer">loading blood wasm…</span>
      <span class="pill" id="hdr-wasm">212 KB gz · 0 imports</span>
      <span class="pill" id="hdr-device">detecting device…</span>
    </div>
  </div>
</header>

<main>
  <section class="hero">
    <h1>One Blood UI core. Benchmark it live on your machine.</h1>
    <p class="lead">The same Blood-compiled COSM engine runs in this browser tab, Cloudflare Workers, Node, Bun, and headless Linux (with macOS Metal rebuild and R36S hardware runs tracked below). Every number is measured live on your device or labelled with its exact hardware baseline and status.</p>
  </section>

  <nav class="tabs" role="tablist">
    <button class="tab active" data-tab="live" role="tab">1. Live Surface</button>
    <button class="tab" data-tab="ax" role="tab">2. AX Adoption Bench</button>
    <button class="tab" data-tab="speed" role="tab">3. Speed Bench</button>
    <button class="tab" data-tab="fun" role="tab">4. Fun Bench &amp; R36S</button>
      <a class="btn sm" href="/3d" style="text-decoration:none;border-color:rgba(243,128,32,.55);color:var(--brand);display:inline-flex;align-items:center">5. 3D Game (Blood View.tris) ↗</a>
  </nav>

  <!-- PERSISTENT LIVE BLOOD WASM SURFACE (shared across Live & Fun tabs) -->
  <section class="card" id="shared-stage-card">
    <div class="row">
      <div class="row-l">
        <h2>Live Blood Wasm Surface</h2>
        <span class="pill" id="stage-size-pill">620×440</span>
        <span class="pill" id="stage-bytes-pill">0 B raw · 0 B gz</span>
      </div>
      <div class="row-l">
        <button class="btn sm" data-vp="620x440">Desktop 620×440</button>
        <button class="btn sm" data-vp="640x480">R36S 640×480</button>
        <button class="btn sm" data-vp="375x420">Phone 375×420</button>
        <button class="btn sm" data-vp="280x360">Micro 280×360</button>
      </div>
    </div>
    <div class="stage-wrap">
      <div id="surface-shell" style="width:620px;height:440px">
        <div id="surface" data-height="440" role="group" aria-label="Live Blood COSM surface">
          <canvas id="back" aria-hidden="true"></canvas>
          <canvas id="labels" aria-hidden="true"></canvas>
          <div id="access"></div>
        </div>
      </div>
      <div class="r36s-bezel" id="r36s-bezel">
        <div class="row">
          <span class="pill brand">SIMULATED R36S BEZEL · 640×480 VIEWPORT</span>
          <span class="pill" id="r36s-hint">Keys: Z=A · X=B · A=X · S=Y · Arrows=D-Pad</span>
        </div>
        <div class="r36s-controls">
          <div class="dpad" aria-label="D-pad">
            <div></div><button data-r36s="up">▲</button><div></div>
            <button data-r36s="left">◀</button><button data-r36s="select">•</button><button data-r36s="right">▶</button>
            <div></div><button data-r36s="down">▼</button><div></div>
          </div>
          <div class="pill" id="r36s-wire">wire: —</div>
          <div class="abxy" aria-label="ABXY buttons">
            <div></div><button class="bx" data-r36s="X">X</button><div></div>
            <button class="by" data-r36s="Y">Y</button><div></div><button class="ba" data-r36s="A">A</button>
            <div></div><button class="bb" data-r36s="B">B</button><div></div>
          </div>
        </div>
      </div>
    </div>
    <div class="log" id="press-log">Waiting for Blood Wasm… click any button or toggle above.</div>
    <div class="err" id="error" role="alert" hidden></div>
  </section>

  <!-- TAB 1: LIVE SURFACE + EDITOR -->
  <section class="panel active" id="tab-live">
    <div class="grid2">
      <div class="card">
        <div class="row">
          <h3>COSM Wire Source (live hot-swap)</h3>
          <div class="row-l">
            <button class="btn sm" data-preset="approval">Approval HUD</button>
            <button class="btn sm" data-preset="telemetry">Edge Telemetry</button>
            <button class="btn sm" data-preset="r36s">R36S Deck</button>
            <button class="btn sm" data-preset="incident">Incident</button>
          </div>
        </div>
        <textarea id="cosm-editor" spellcheck="false"></textarea>
        <div class="row">
          <span class="sub" id="editor-meta">Type to hot-swap in place. Toggle #ids keep their state.</span>
          <button class="btn pri" id="btn-apply-cosm">Apply Now</button>
        </div>
      </div>
      <div class="card">
        <h3>Live Wire Telemetry</h3>
        <div class="stats">
          <div class="st"><b id="m-raw">—</b><span>UTF-8 bytes</span></div>
          <div class="st"><b id="m-gz">—</b><span>real gzip bytes</span></div>
          <div class="st"><b id="m-tok">—</b><span>est. tokens (~bytes/4)</span></div>
          <div class="st"><b id="m-swaps">0</b><span>live swaps</span></div>
        </div>
        <p class="sub">No hardcoded byte counts. Gzip size is computed live in your browser using <code>CompressionStream('gzip')</code>. Toggle state is preserved across hot-swaps whenever a toggle keeps its <code>#id</code>.</p>
        <div class="row">
          <button class="btn good" id="btn-copy-receipt">Copy Benchmark Receipt (MD)</button>
          <button class="btn" id="btn-copy-json">Copy JSON</button>
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 2: AX ADOPTION BENCH -->
  <section class="panel" id="tab-ax">
    <div class="card">
      <div class="row">
        <div>
          <h2>AX Adoption Bench · Agent Token &amp; Wire Efficiency</h2>
          <p class="sub">Same Approval HUD rendered as COSM vs React/JSX vs HTML+CSS+JS vs JSON UI Tree. Measured live with real gzip.</p>
        </div>
        <button class="btn pri" id="btn-run-ax">Run AX Showdown</button>
      </div>
      <div class="stats" id="ax-summary">
        <div class="st"><b id="ax-ratio">—</b><span>fewer bytes vs HTML</span></div>
        <div class="st"><b id="ax-tok-save">—</b><span>fewer est. tokens (~B/4)</span></div>
        <div class="st"><b id="ax-patch">—</b><span>1-line patch bytes</span></div>
        <div class="st"><b id="ax-ttfi">—</b><span>est. finish @ 60 tok/s</span></div>
      </div>
      <table>
        <thead>
          <tr><th>Format</th><th>Raw Bytes</th><th>Real Gzip</th><th>Est. Tokens (~B/4)</th><th>vs COSM</th><th>Est. Time @ 60 tok/s</th></tr>
        </thead>
        <tbody id="ax-table">
          <tr><td colspan="6" class="sub">Click "Run AX Showdown" to measure all four formats live.</td></tr>
        </tbody>
      </table>
    </div>

    <div class="card">
      <div class="row">
        <div>
          <h3>Stream Race · Simulated 60 est. tok/s (~240 B/s)</h3>
          <p class="sub">Watch COSM finish and mount on the live Blood Wasm surface while HTML/React are still streaming CSS.</p>
        </div>
        <button class="btn pri" id="btn-stream-race">Start Stream Race</button>
      </div>
      <div class="race-grid">
        <div class="race-box">
          <div class="row"><strong>COSM Wire</strong><span class="pill live" id="race-cosm-st">ready</span></div>
          <div class="bar-track"><div class="bar-fill good" id="race-cosm-bar"></div></div>
          <div class="race-code" id="race-cosm-code"></div>
        </div>
        <div class="race-box">
          <div class="row"><strong>React / JSX</strong><span class="pill" id="race-react-st">ready</span></div>
          <div class="bar-track"><div class="bar-fill blue" id="race-react-bar"></div></div>
          <div class="race-code" id="race-react-code"></div>
        </div>
        <div class="race-box">
          <div class="row"><strong>Raw HTML + CSS + JS</strong><span class="pill" id="race-html-st">ready</span></div>
          <div class="bar-track"><div class="bar-fill bad" id="race-html-bar"></div></div>
          <div class="race-code" id="race-html-code"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 3: SPEED BENCH -->
  <section class="panel" id="tab-speed">
    <div class="grid2">
      <div class="card">
        <div class="row">
          <div>
            <h2>Core Swap Bench (Pure Blood Wasm)</h2>
            <p class="sub">Measures parse + Blood retained layout + frame plane generation. Does NOT include pixel painting.</p>
          </div>
          <button class="btn pri" id="btn-bench-wasm">Run 5,000 Swaps</button>
        </div>
        <div class="stats">
          <div class="st"><b id="sp-med">—</b><span>median µs / swap</span></div>
          <div class="st"><b id="sp-p99">—</b><span>p99 batch µs</span></div>
          <div class="st"><b id="sp-rate">—</b><span>swaps / sec</span></div>
          <div class="st"><b id="sp-cold">—</b><span>wasm cold init ms</span></div>
        </div>
        <div class="row">
          <button class="btn" id="btn-bench-worker">Ping Edge Worker Bench</button>
          <span class="sub" id="worker-bench-out">Tests this Worker / Spore runtime.</span>
        </div>
      </div>

      <div class="card">
        <div class="row">
          <div>
            <h2>Painted Frame Bench (Real GPU / Canvas)</h2>
            <p class="sub">Hot-swaps the live visible surface every <code>requestAnimationFrame</code> for 120 frames.</p>
          </div>
          <button class="btn pri" id="btn-bench-fps">Run 120 Painted Frames</button>
        </div>
        <div class="stats">
          <div class="st"><b id="fps-avg">—</b><span>painted FPS</span></div>
          <div class="st"><b id="fps-p95">—</b><span>p95 frame ms</span></div>
          <div class="st"><b id="fps-drop">—</b><span>frames &gt; 16.7ms</span></div>
          <div class="st"><b id="fps-ren">—</b><span>active renderer</span></div>
        </div>
        <div class="bar-track"><div class="bar-fill" id="fps-bar"></div></div>
      </div>
    </div>

    <div class="card">
      <h3>Constrained Surface Matrix (Measured Baselines + Your Device)</h3>
      <table>
        <thead>
          <tr><th>Target / Hardware</th><th>Runtime</th><th>Payload / Binary</th><th>Measured Speed</th><th>Status</th></tr>
        </thead>
        <tbody id="matrix-body">
          <tr><td><strong>This Browser</strong></td><td id="mx-ren">Blood Wasm</td><td class="num">212 KB gz (0 imports)</td><td class="num" id="mx-you">Run bench above</td><td>Live now</td></tr>
          <tr><td><strong>R36S Handheld</strong> (RK3326, 1 GB, 640×480)</td><td>Target surface (not yet run with this Blood core)</td><td class="num">—</td><td class="num">Unmeasured on hardware</td><td>640×480 viewport simulated in Fun Bench</td></tr>
          <tr><td><strong>Cloudflare Worker</strong> (local workerd, AMD EPYC 9965)</td><td>Blood Wasm</td><td class="num">212 KB gz</td><td class="num">5,000 swaps / 230 ms</td><td>Sandbox baseline (CPU-dependent)</td></tr>
          <tr><td><strong>Bun</strong> (AMD EPYC 9965 Linux x86_64)</td><td>Blood Wasm</td><td class="num">212 KB gz</td><td class="num">20.6 µs median swap</td><td>Sandbox baseline (CPU-dependent)</td></tr>
          <tr><td><strong>Node v22</strong> (AMD EPYC 9965 Linux x86_64)</td><td>Blood Wasm</td><td class="num">212 KB gz</td><td class="num">33.4 µs median swap</td><td>Sandbox baseline (CPU-dependent)</td></tr>
          <tr><td><strong>Linux Headless GPU</strong> (wgpu + lavapipe, AMD EPYC 9965)</td><td>Blood native binary</td><td class="num">1.46 MB ELF</td><td class="num">Headless PNG ok</td><td>Sandbox baseline</td></tr>
          <tr><td><strong>macOS Metal</strong> (Apple Silicon)</td><td>Blood native binary</td><td class="num">—</td><td class="num">Not yet built for current core</td><td>Unverified (needs Mac build)</td></tr>
        </tbody>
      </table>
    </div>

    <div class="card">
      <h3>Bench on Your Own Machine (Node / Bun)</h3>
      <pre id="cli-snippet">curl -fsSL https://cosm-ui.customer0.dev/surface.wasm -o surface.wasm &amp;&amp; \\
curl -fsSL https://cosm-ui.customer0.dev/bench.mjs -o bench.mjs &amp;&amp; \\
node -e "import fs from 'node:fs'; import {open,bench} from './bench.mjs'; const {instance}=await WebAssembly.instantiate(fs.readFileSync('surface.wasm'),{}); console.log(bench(open(instance),5000))"</pre>
    </div>
  </section>

  <!-- TAB 4: FUN BENCH & R36S -->
  <section class="panel" id="tab-fun">
    <div class="grid3">
      <div class="card">
        <h3>Chaos Morph (60 Hz)</h3>
        <p class="sub">Morphs the live surface rapidly while keeping your toggle state by <code>#id</code>. Try flipping the switch mid-chaos!</p>
        <div class="row">
          <button class="btn pri" id="btn-chaos">Start Chaos Morph</button>
          <span class="pill" id="chaos-stat">idle</span>
        </div>
      </div>

      <div class="card">
        <h3>Node Storm (Widget Stress)</h3>
        <p class="sub">Push 10 → 240 live COSM nodes into the Blood layout engine and watch real swap latency.</p>
        <div class="range-row">
          <span>Nodes: <strong id="storm-n">24</strong></span>
          <input type="range" id="storm-slider" min="8" max="240" step="8" value="24">
        </div>
        <div class="row">
          <button class="btn pri" id="btn-storm">Inject Storm</button>
          <span class="pill" id="storm-stat">—</span>
        </div>
      </div>

      <div class="card">
        <h3>Simulated R36S Bezel (640×480)</h3>
        <p class="sub">Snaps the surface to 640×480 with a D-pad &amp; ABXY deck wired straight to the live Blood surface.</p>
        <div class="row">
          <button class="btn pri" id="btn-r36s">Toggle Simulated R36S Bezel</button>
          <span class="pill" id="r36s-stat">off</span>
        </div>
      </div>
    </div>
  </section>
</main>

<script type="module">
import { open as openBench, bench as runCoreBench } from './bench.mjs';

const PRESETS = {
  approval: \`col
  row
    h "Deploy my-ax to production?"
    badge "WAITING" warn
  t "3 files changed. 412 tests pass."
  row
    m "Risk" "Low"
    m "Rollback" "1 click"
  tgl #notify "Tell me when it lands" on
  row
    btn #approve "Approve" primary
    btn #stop "Stop" danger\`,
  telemetry: \`col
  row
    h "Edge Telemetry · Live"
    badge "HEALTHY" good
  t "Zero-import Blood Wasm running on your device."
  row
    m "Swaps/s" "40,000+"
    m "Wasm Gzip" "212 KB"
  tgl #stream "Live 60Hz ticks" on
  row
    btn #ping "Ping Edge" primary
    btn #reset "Reset" secondary\`,
  r36s: \`col
  row
    h "R36S · MY AX POCKET"
    badge "RK3326" good
  t "640x480 · 0 MB browser · D-Pad + A/B/X/Y"
  row
    m "Wire" "184 B"
    m "RAM" "1 GB"
  tgl #haptic "Rumble on alert" on
  row
    btn #A "A · APPROVE" primary
    btn #B "B · STOP" danger\`,
  incident: \`col
  row
    h "Incident Mode · Fail-Stop"
    badge "ARMED" danger
  t "Malformed patches rejected before swap."
  row
    m "Rejected" "40,015"
    m "State Kept" "100 %"
  tgl #lock "Freeze deploys" on
  row
    btn #ack "Acknowledge" primary
    btn #rollback "Rollback" danger\`
};

const COMPARE_REACT = \`import { useState } from "react";
export function ApprovalHud({ onApprove, onStop }) {
  const [notify, setNotify] = useState(true);
  return (
    <div style={{ background: "#1b1a18", border: "1px solid #2c2a27", borderRadius: 14, padding: 20, color: "#faf9f7", fontFamily: "system-ui" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 22 }}>Deploy my-ax to production?</h2>
        <span style={{ background: "#e8b959", color: "#141312", borderRadius: 999, padding: "4px 10px", fontSize: 11, fontWeight: 700 }}>WAITING</span>
      </div>
      <p style={{ color: "#a29d97", fontSize: 13 }}>3 files changed. 412 tests pass.</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
        <div style={{ background: "#141312", border: "1px solid #2c2a27", borderRadius: 10, padding: "10px 14px" }}>
          <div style={{ color: "#a29d97", fontSize: 12 }}>Risk</div>
          <div style={{ color: "#e8b959", fontSize: 19, fontWeight: 600 }}>Low</div>
        </div>
        <div style={{ background: "#141312", border: "1px solid #2c2a27", borderRadius: 10, padding: "10px 14px" }}>
          <div style={{ color: "#a29d97", fontSize: 12 }}>Rollback</div>
          <div style={{ color: "#e8b959", fontSize: 19, fontWeight: 600 }}>1 click</div>
        </div>
      </div>
      <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} />
        Tell me when it lands
      </label>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <button onClick={onApprove} style={{ background: "#f38020", color: "#141312", border: 0, borderRadius: 8, padding: 10, fontWeight: 700 }}>Approve</button>
        <button onClick={onStop} style={{ background: "#dc2626", color: "#fff", border: 0, borderRadius: 8, padding: 10, fontWeight: 700 }}>Stop</button>
      </div>
    </div>
  );
}\`;

const COMPARE_HTML = \`<!doctype html><html><head><style>
body{margin:0;background:#141312;color:#faf9f7;font:14px system-ui;padding:16px}
.card{background:#1b1a18;border:1px solid #2c2a27;border-radius:14px;padding:20px;display:grid;gap:12px}
.row{display:flex;justify-content:space-between;align-items:center;gap:10px}
.badge{background:#e8b959;color:#141312;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:700}
.sub{color:#a29d97;font-size:13px;margin:0}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.metric{background:#141312;border:1px solid #2c2a27;border-radius:10px;padding:10px 14px}
.metric span{display:block;color:#a29d97;font-size:12px}
.metric b{color:#e8b959;font-size:19px}
.btn{border:0;border-radius:8px;padding:10px;font-weight:700;cursor:pointer}
.pri{background:#f38020;color:#141312}.bad{background:#dc2626;color:#fff}
</style></head><body><div class="card">
<div class="row"><h2 style="margin:0;font-size:22px">Deploy my-ax to production?</h2><span class="badge">WAITING</span></div>
<p class="sub">3 files changed. 412 tests pass.</p>
<div class="grid"><div class="metric"><span>Risk</span><b>Low</b></div><div class="metric"><span>Rollback</span><b>1 click</b></div></div>
<label><input id="notify" type="checkbox" checked> Tell me when it lands</label>
<div class="grid"><button class="btn pri" onclick="send('approve')">Approve</button><button class="btn bad" onclick="send('stop')">Stop</button></div>
</div><script>function send(a){fetch('/press',{method:'POST',body:a})}<\\/script></body></html>\`;

const COMPARE_JSON = JSON.stringify({
  type: "col", children: [
    { type: "row", children: [{ type: "heading", text: "Deploy my-ax to production?" }, { type: "badge", text: "WAITING", tone: "warn" }] },
    { type: "text", text: "3 files changed. 412 tests pass." },
    { type: "row", children: [{ type: "metric", label: "Risk", value: "Low" }, { type: "metric", label: "Rollback", value: "1 click" }] },
    { type: "toggle", id: "notify", label: "Tell me when it lands", on: true },
    { type: "row", children: [{ type: "button", id: "approve", label: "Approve", tone: "primary" }, { type: "button", id: "stop", label: "Stop", tone: "danger" }] }
  ]
}, null, 2);

const $ = id => document.getElementById(id);
const enc = new TextEncoder();
let swapCount = 0;
let wasmBytesBuf = null;
let receipt = {
  ts: new Date().toISOString(),
  ua: navigator.userAgent,
  cores: navigator.hardwareConcurrency || null,
  dpr: window.devicePixelRatio || 1,
  screen: \`\${screen.width}x\${screen.height}\`,
  renderer: null,
  wasmRawBytes: null,
  coreSwap: null,
  paintedFps: null,
  axShowdown: null
};

$('hdr-device').textContent = \`\${navigator.hardwareConcurrency || '?'} cores · DPR \${window.devicePixelRatio || 1}\`;

async function gzipLen(str) {
  const raw = enc.encode(str);
  if (typeof CompressionStream === 'undefined') return raw.length;
  const cs = new CompressionStream('gzip');
  const w = cs.writable.getWriter();
  w.write(raw);
  w.close();
  const buf = await new Response(cs.readable).arrayBuffer();
  return buf.byteLength;
}

async function applyCosm(src, countSwap = true) {
  if (globalThis.cosm) {
    globalThis.cosm.load(src);
    if (countSwap) swapCount++;
  }
  const raw = enc.encode(src).length;
  const gz = await gzipLen(src);
  const tok = Math.max(1, Math.round(raw / 4));
  $('m-raw').textContent = raw + ' B';
  $('m-gz').textContent = gz + ' B';
  $('m-tok').textContent = '~' + tok;
  $('m-swaps').textContent = String(swapCount);
  $('stage-bytes-pill').textContent = \`\${raw} B raw · \${gz} B gz\`;
  $('r36s-wire').textContent = \`wire: \${raw} B (\${gz} B gz)\`;
}

// Tabs
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    $('tab-' + btn.dataset.tab).classList.add('active');
  });
});

// Viewport constraint switcher
document.querySelectorAll('[data-vp]').forEach(btn => {
  btn.addEventListener('click', () => {
    const [w, h] = btn.dataset.vp.split('x').map(Number);
    const shell = $('surface-shell');
    shell.style.width = w + 'px';
    shell.style.height = h + 'px';
    $('surface').dataset.height = String(h);
    $('stage-size-pill').textContent = \`\${w}×\${h}\`;
    window.dispatchEvent(new Event('resize'));
  });
});

// Presets
const editor = $('cosm-editor');
editor.value = PRESETS.approval;
document.querySelectorAll('[data-preset]').forEach(btn => {
  btn.addEventListener('click', () => {
    editor.value = PRESETS[btn.dataset.preset];
    applyCosm(editor.value);
  });
});
$('btn-apply-cosm').addEventListener('click', () => applyCosm(editor.value));
let editTimer = 0;
editor.addEventListener('input', () => {
  clearTimeout(editTimer);
  editTimer = setTimeout(() => applyCosm(editor.value), 120);
});

// Blood host events
addEventListener('cosm-press', e => {
  $('press-log').textContent = \`press #\${e.detail.seq} → \${e.detail.text} (live from Blood Wasm)\`;
});
addEventListener('cosm-ready', async () => {
  const ren = globalThis.cosm.renderer;
  receipt.renderer = ren;
  $('hdr-renderer').textContent = 'Blood Wasm · ' + ren;
  $('fps-ren').textContent = ren;
  $('mx-ren').textContent = 'Blood Wasm (' + ren + ')';
  $('press-log').textContent = \`Blood Wasm ready (\${ren}). Click Approve, Stop, or toggle the switch.\`;
  await applyCosm(editor.value, false);
});

// AX Adoption Bench
async function runAxShowdown() {
  const items = [
    { name: 'COSM Wire', text: PRESETS.approval },
    { name: 'JSON UI Tree', text: COMPARE_JSON },
    { name: 'React / JSX', text: COMPARE_REACT },
    { name: 'HTML + CSS + JS', text: COMPARE_HTML },
  ];
  const rows = [];
  for (const it of items) {
    const raw = enc.encode(it.text).length;
    const gz = await gzipLen(it.text);
    const tok = Math.max(1, Math.round(raw / 4));
    rows.push({ ...it, raw, gz, tok, sec: tok / 60 });
  }
  const base = rows[0];
  const htmlRow = rows[3];
  const patchRaw = enc.encode('set #risk "High"').length;
  $('ax-ratio').textContent = (htmlRow.raw / base.raw).toFixed(1) + '×';
  $('ax-tok-save').textContent = Math.round((1 - base.tok / htmlRow.tok) * 100) + '%';
  $('ax-patch').textContent = patchRaw + ' B';
  $('ax-ttfi').textContent = base.sec.toFixed(2) + ' s';
  $('ax-table').innerHTML = rows.map(r => \`<tr>
    <td><strong>\${r.name}</strong></td>
    <td class="num">\${r.raw} B</td>
    <td class="num">\${r.gz} B</td>
    <td class="num">~\${r.tok}</td>
    <td class="num">\${(r.raw / base.raw).toFixed(2)}×</td>
    <td class="num">\${r.sec.toFixed(2)} s</td>
  </tr>\`).join('');
  receipt.axShowdown = rows.map(({ name, raw, gz, tok }) => ({ name, raw, gz, tok }));
}
$('btn-run-ax').addEventListener('click', runAxShowdown);

// Stream Race
let raceRaf = 0;
$('btn-stream-race').addEventListener('click', () => {
  cancelAnimationFrame(raceRaf);
  const t0 = performance.now();
  const cps = 60 * 4; // 60 tokens/sec * ~4 chars/token = 240 chars/sec
  const tracks = [
    { key: 'cosm', src: PRESETS.approval, done: false },
    { key: 'react', src: COMPARE_REACT, done: false },
    { key: 'html', src: COMPARE_HTML, done: false }
  ];
  function tick(now) {
    const dt = (now - t0) / 1000;
    const chars = Math.floor(dt * cps);
    let allDone = true;
    for (const tr of tracks) {
      const shown = Math.min(tr.src.length, chars);
      const pct = Math.min(100, (shown / tr.src.length) * 100);
      $(\`race-\${tr.key}-bar\`).style.width = pct.toFixed(1) + '%';
      $(\`race-\${tr.key}-code\`).textContent = tr.src.slice(0, shown);
      if (shown >= tr.src.length) {
        if (!tr.done) {
          tr.done = true;
          $(\`race-\${tr.key}-st\`).textContent = \`DONE \${dt.toFixed(2)}s\`;
          if (tr.key === 'cosm') applyCosm(PRESETS.approval);
        }
      } else {
        allDone = false;
        $(\`race-\${tr.key}-st\`).textContent = \`\${Math.round(pct)}% · \${dt.toFixed(1)}s\`;
      }
    }
    if (!allDone) raceRaf = requestAnimationFrame(tick);
  }
  raceRaf = requestAnimationFrame(tick);
});

// Speed Bench: Pure Blood Wasm
async function getWasmBytes() {
  if (!wasmBytesBuf) {
    wasmBytesBuf = await (await fetch('./surface.wasm')).arrayBuffer();
    receipt.wasmRawBytes = wasmBytesBuf.byteLength;
  }
  return wasmBytesBuf;
}

$('btn-bench-wasm').addEventListener('click', async () => {
  const btn = $('btn-bench-wasm');
  btn.disabled = true;
  btn.textContent = 'Running 5,000 swaps…';
  try {
    const bytes = await getWasmBytes();
    const t0 = performance.now();
    const { instance } = await WebAssembly.instantiate(bytes, {});
    const app = openBench(instance, 620, 440);
    const coldMs = performance.now() - t0;
    const res = runCoreBench(app, 5000);
    const rate = Math.round(1e6 / res.median_us);
    $('sp-med').textContent = res.median_us + ' µs';
    $('sp-p99').textContent = res.p99_batch_us + ' µs';
    $('sp-rate').textContent = rate.toLocaleString() + '/s';
    $('sp-cold').textContent = coldMs.toFixed(1) + ' ms';
    $('mx-you').textContent = \`\${res.median_us} µs swap (\${rate.toLocaleString()}/s)\`;
    receipt.coreSwap = { ...res, cold_ms: +coldMs.toFixed(1), swaps_per_sec: rate };
  } catch (e) {
    $('error').hidden = false;
    $('error').textContent = String(e);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Run 5,000 Swaps';
  }
});

// Worker / Edge Ping
$('btn-bench-worker').addEventListener('click', async () => {
  $('worker-bench-out').textContent = 'Pinging ./api/bench…';
  const t0 = performance.now();
  try {
    const r = await fetch('./api/bench');
    const j = await r.json();
    const rtt = (performance.now() - t0).toFixed(1);
    $('worker-bench-out').textContent = j.ok
      ? \`RTT \${rtt} ms · \${j.note || (j.swaps + ' swaps in ' + j.wall_ms + ' ms')}\`
      : \`RTT \${rtt} ms · \${j.reason || 'unavailable'}\`;
  } catch (e) {
    $('worker-bench-out').textContent = 'Ping failed: ' + e.message;
  }
});

// Speed Bench: Painted 120 frames
$('btn-bench-fps').addEventListener('click', () => {
  if (!globalThis.cosm) return;
  const btn = $('btn-bench-fps');
  btn.disabled = true;
  const total = 120;
  let i = 0;
  let last = performance.now();
  const times = [];
  const a = PRESETS.approval;
  const b = PRESETS.telemetry;
  function frame(now) {
    const dt = now - last;
    last = now;
    if (i > 0) times.push(dt);
    globalThis.cosm.load(i & 1 ? a : b);
    swapCount++;
    i++;
    $('fps-bar').style.width = Math.round((i / total) * 100) + '%';
    if (i < total) {
      requestAnimationFrame(frame);
    } else {
      const sorted = [...times].sort((x, y) => x - y);
      const avg = times.reduce((s, x) => s + x, 0) / times.length;
      const fps = 1000 / avg;
      const p95 = sorted[Math.floor(sorted.length * 0.95)] || avg;
      const dropped = times.filter(x => x > 16.7).length;
      $('fps-avg').textContent = fps.toFixed(1);
      $('fps-p95').textContent = p95.toFixed(1) + ' ms';
      $('fps-drop').textContent = \`\${dropped} / \${times.length}\`;
      $('m-swaps').textContent = String(swapCount);
      receipt.paintedFps = { frames: times.length, fps: +fps.toFixed(1), p95_ms: +p95.toFixed(1), over_16_7ms: dropped };
      btn.disabled = false;
    }
  }
  requestAnimationFrame(frame);
});

// Fun Bench 1: Chaos Morph
let chaosTimer = 0;
let chaosTicks = 0;
const chaosKeys = Object.keys(PRESETS);
$('btn-chaos').addEventListener('click', () => {
  if (chaosTimer) {
    clearInterval(chaosTimer);
    chaosTimer = 0;
    $('btn-chaos').textContent = 'Start Chaos Morph';
    $('chaos-stat').textContent = \`stopped (\${chaosTicks})\`;
    return;
  }
  chaosTicks = 0;
  $('btn-chaos').textContent = 'Stop Chaos Morph';
  chaosTimer = setInterval(() => {
    const key = chaosKeys[chaosTicks % chaosKeys.length];
    const src = PRESETS[key] + \`\\n  t "chaos tick #\${++chaosTicks}"\`;
    if (globalThis.cosm) { globalThis.cosm.load(src); swapCount++; }
    $('chaos-stat').textContent = \`tick #\${chaosTicks}\`;
    $('m-swaps').textContent = String(swapCount);
  }, 60);
});

// Fun Bench 2: Node Storm
const stormSlider = $('storm-slider');
stormSlider.addEventListener('input', () => { $('storm-n').textContent = stormSlider.value; });
$('btn-storm').addEventListener('click', async () => {
  const n = Number(stormSlider.value);
  const lines = ['col', \`  row\`, \`    h "Node Storm · \${n} nodes"\`, \`    badge "STRESS" warn\`];
  for (let i = 0; i < n; i += 2) {
    lines.push('  row');
    lines.push(\`    m "N\${i}" "\${(i * 17) % 999} us"\`);
    lines.push(\`    btn #b\${i} "Tap \${i}" \${i % 4 === 0 ? 'primary' : 'secondary'}\`);
  }
  const src = lines.join('\\n');
  editor.value = src;
  const t0 = performance.now();
  await applyCosm(src);
  const ms = (performance.now() - t0).toFixed(2);
  $('storm-stat').textContent = \`\${n} nodes · \${ms} ms\`;
});

// Fun Bench 3: R36S Pocket Mode
let r36sOn = false;
function toggleR36S() {
  r36sOn = !r36sOn;
  $('r36s-bezel').classList.toggle('on', r36sOn);
  $('r36s-stat').textContent = r36sOn ? 'ON (640×480)' : 'off';
  if (r36sOn) {
    $('surface-shell').style.width = '640px';
    $('surface-shell').style.height = '480px';
    $('surface').dataset.height = '480';
    $('stage-size-pill').textContent = '640×480';
    editor.value = PRESETS.r36s;
    applyCosm(PRESETS.r36s);
    window.dispatchEvent(new Event('resize'));
  }
}
$('btn-r36s').addEventListener('click', toggleR36S);

function r36sInput(key) {
  $('press-log').textContent = \`Simulated R36S input → [\${key}] (dispatched to COSM screen)\`;
  const next = PRESETS.r36s.replace('640x480 · 0 MB browser · D-Pad + A/B/X/Y', \`Last R36S key: \${key} · rev #\${swapCount + 1}\`);
  applyCosm(next);
}
document.querySelectorAll('[data-r36s]').forEach(b => b.addEventListener('click', () => r36sInput(b.dataset.r36s)));
window.addEventListener('keydown', e => {
  if (!r36sOn || document.activeElement === editor) return;
  const map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', z: 'A', Z: 'A', x: 'B', X: 'B', a: 'X', A: 'X', s: 'Y', S: 'Y' };
  if (map[e.key]) { e.preventDefault(); r36sInput(map[e.key]); }
});

// Receipt copy
function copyText(txt, btn, label) {
  navigator.clipboard?.writeText(txt).catch(() => {});
  const old = btn.textContent;
  btn.textContent = label;
  setTimeout(() => btn.textContent = old, 1400);
}
$('btn-copy-receipt').addEventListener('click', () => {
  const md = [
    \`### cosm-ui Benchmark Receipt\`,
    \`- Renderer: \${receipt.renderer || 'unknown'} (\${receipt.cores || '?'} cores, DPR \${receipt.dpr})\`,
    \`- Wasm: 212 KB gzipped (0 imports)\`,
    receipt.coreSwap ? \`- Core Swap (Wasm): \${receipt.coreSwap.median_us} us median, \${receipt.coreSwap.p99_batch_us} us p99 (\${receipt.coreSwap.swaps_per_sec.toLocaleString()} swaps/s), cold \${receipt.coreSwap.cold_ms} ms\` : \`- Core Swap: not run\`,
    receipt.paintedFps ? \`- Painted Frames: \${receipt.paintedFps.fps} FPS, p95 \${receipt.paintedFps.p95_ms} ms, >16.7ms: \${receipt.paintedFps.over_16_7ms}/\${receipt.paintedFps.frames}\` : \`- Painted Frames: not run\`,
    receipt.axShowdown ? \`- AX Wire: COSM \${receipt.axShowdown[0].raw} B (\${receipt.axShowdown[0].gz} B gz) vs HTML \${receipt.axShowdown[3].raw} B (\${receipt.axShowdown[3].gz} B gz)\` : \`- AX Showdown: not run\`
  ].join('\\n');
  copyText(md, $('btn-copy-receipt'), 'Copied MD!');
});
$('btn-copy-json').addEventListener('click', () => copyText(JSON.stringify(receipt, null, 2), $('btn-copy-json'), 'Copied JSON!'));

// Auto-run AX showdown once on load so Tab 2 is already populated
runAxShowdown();

await import('./host.js');
</script>
</body>
</html>`;
