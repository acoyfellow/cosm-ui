export const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#141312"/><path d="M6 30A22 22 0 0 1 50 30H37A9 9 0 0 0 19 30Z" fill="#faf9f7"/><path d="M58 34A22 22 0 0 1 14 34H27A9 9 0 0 0 45 34Z" fill="#f38020"/></svg>`;

export const PAGE_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>cosm-ui — instant UI hot-reload compiled with Blood</title>
<meta name="description" content="One compact COSM wire UI spec compiled with Blood into zero-import WebAssembly (212 KB gz) and native wgpu, plus a playable 3D View.tris engine.">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="alternate" type="text/plain" href="/llms.txt">
<style>
:root{
  --bg:#141312;--rec:#0e0d0c;--well:#191716;--line:#2c2a27;--line2:#3b3834;
  --fg:#faf9f7;--mut:#a29d97;--dim:#746f6a;--brand:#f38020;--gold:#e8b959;--good:#4cc38a;--bad:#e5706b;
  --sans:'Google Sans Flex',system-ui,-apple-system,Segoe UI,sans-serif;
  --mono:'Google Sans Code',ui-monospace,SFMono-Regular,Menlo,monospace;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;background:var(--bg);color:var(--fg)}
body{margin:0;background:var(--bg);color:var(--fg);font:400 14.5px/1.55 var(--sans);font-variant-numeric:tabular-nums lining-nums;-webkit-font-smoothing:antialiased}
a{color:inherit}
code,pre,textarea{font-family:var(--mono)}
.sheet{width:min(1080px,100vw - 40px);margin:0 auto;padding:22px 0 72px}
@media(max-width:600px){.sheet{width:min(1080px,100vw - 28px);padding:14px 0 56px}}

/* Corner utility strip (blood-lang.org discipline) */
.corner{display:flex;justify-content:flex-end;align-items:center;gap:12px;flex-wrap:wrap;font:500 12px/1 var(--mono);color:var(--mut);margin-bottom:clamp(22px,4vw,42px)}
.corner a{text-decoration:none;color:var(--mut);transition:color .12s}
.corner a:hover{color:var(--fg)}
.corner .dot{width:1px;height:11px;background:var(--line)}
.corner .ren{color:var(--good)}

/* Hero */
.hero{display:flex;flex-direction:column;align-items:center;text-align:center;padding-bottom:clamp(34px,5vw,56px)}
.lockup{display:inline-flex;align-items:center;gap:14px;margin-bottom:18px}
.lockup svg{width:46px;height:46px;flex:none}
.lockup-word{font:800 clamp(38px,7vw,62px)/.94 var(--sans);letter-spacing:-.045em;color:var(--fg)}
.hero-lead{margin:0 0 14px;max-width:640px;font:400 clamp(15px,2.2vw,18px)/1.65 var(--sans);color:#d7d2cc}
.stamp{display:inline-block;background:var(--brand);color:#141312;font:700 .78em/1.25 var(--mono);text-transform:uppercase;letter-spacing:.04em;padding:1px .5ch;text-decoration:none;vertical-align:1px;transition:background .12s}
.stamp:hover{background:var(--gold)}
.stamp.gold{background:var(--gold)}
.hero-note{margin:0 0 24px;font:400 12.5px/1.45 var(--mono);color:var(--mut)}
.hero-note strong{color:var(--fg);font-weight:600}

/* Inline start bar */
.start{width:min(760px,100%);text-align:left;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:12px 0 14px}
.start-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;flex-wrap:wrap}
.tabs{display:flex;gap:18px;border-bottom:1px solid var(--line);overflow-x:auto}
.tabs.compact{border-bottom:0;gap:14px}
.tab{appearance:none;background:none;border:0;border-bottom:2px solid transparent;padding:6px 0 7px;margin-bottom:-1px;font:500 13px/1 var(--mono);color:var(--mut);cursor:pointer;white-space:nowrap;transition:color .12s,border-color .12s}
.tab:hover{color:var(--fg)}
.tab[aria-selected="true"]{color:var(--fg);border-bottom-color:var(--brand)}
.start-links{display:flex;gap:14px;font:500 12.5px/1 var(--mono);color:var(--mut)}
.start-links a{text-decoration:none;color:var(--mut)}
.start-links a:hover{color:var(--brand)}
.cmd{width:100%;display:flex;align-items:center;justify-content:space-between;gap:14px;background:var(--rec);border:1px solid var(--line);padding:10px 12px;color:var(--fg);font:400 12.5px/1.45 var(--mono);cursor:pointer;text-align:left;overflow-x:auto}
.cmd:hover{border-color:var(--line2)}
.cmd code{white-space:nowrap;color:#e6e1db}
.cmd .copy{color:var(--brand);font-size:11.5px;text-transform:uppercase;letter-spacing:.05em;flex:none}

/* Editorial 2-column bands */
.band{display:grid;grid-template-columns:256px minmax(0,1fr);align-items:start;gap:22px 48px;padding:clamp(36px,5vw,60px) 0;border-top:1px solid var(--line)}
@media(max-width:840px){.band{grid-template-columns:1fr;gap:18px}}
.rail{display:flex;flex-direction:column;gap:10px;padding-top:2px}
.rail h2{margin:0;font:700 22px/1.15 var(--sans);letter-spacing:-.025em;color:var(--fg);text-transform:lowercase}
.rail p{margin:0;font:400 13.5px/1.55 var(--sans);color:var(--mut)}
.rail-stat{font:400 13.5px/1.55 var(--sans);color:#d7d2cc}
.rail-stat .stamp{font-size:13px;margin-right:4px}
.rail-links{display:flex;flex-wrap:wrap;gap:10px 14px;margin-top:4px}
.rlink{appearance:none;background:none;border:0;padding:0;font:500 12.5px/1.2 var(--mono);color:var(--mut);text-decoration:none;cursor:pointer;border-bottom:1px solid transparent}
.rlink:hover,.rlink.on{color:var(--brand);border-bottom-color:var(--brand)}

/* Band 1: Live Blood Wasm Surface + Editor */
.surface-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:16px;margin-top:14px;align-items:start}
@media(max-width:780px){.surface-grid{grid-template-columns:1fr}}
.stage-frame{background:var(--rec);border:1px solid var(--line);padding:10px;display:flex;flex-direction:column;align-items:center;gap:10px;overflow-x:auto}
#surface-shell{width:100%;max-width:620px;height:360px;position:relative;overflow:hidden;border:1px solid var(--line2);background:#141312;transition:width .16s,height .16s}
#surface{position:relative;width:100%;height:100%;overflow:hidden;touch-action:none}
#surface canvas,#surface #access,#surface #access-overlay{position:absolute;inset:0;display:block;width:100%;height:100%}
.editor-wrap{display:flex;flex-direction:column;gap:8px}
.ed-head{display:flex;justify-content:space-between;align-items:center;font:500 11.5px/1 var(--mono);color:var(--mut)}
textarea#cosm-src{width:100%;min-height:336px;resize:vertical;background:var(--rec);border:1px solid var(--line);color:#e6e1db;padding:10px;font:400 12px/1.5 var(--mono);outline:none}
@media(max-width:780px){textarea#cosm-src{min-height:200px}}
textarea#cosm-src:focus{border-color:var(--brand)}
.strip{display:flex;flex-wrap:wrap;gap:6px 16px;padding-top:10px;margin-top:10px;border-top:1px solid var(--line);font:500 12px/1.4 var(--mono);color:var(--mut)}
.strip b{color:var(--fg);font-weight:600}

/* Simulated R36S bezel */
.r36s{display:none;width:100%;border-top:1px solid var(--line);padding-top:10px;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.r36s.on{display:flex}
.pad{display:grid;grid-template-columns:repeat(3,28px);grid-template-rows:repeat(3,28px);gap:2px}
.pad button{appearance:none;background:#1e1c1a;border:1px solid var(--line2);color:var(--fg);font:700 10px var(--mono);cursor:pointer}
.pad button:hover{border-color:var(--brand)}

/* Band 2: Blood-lang.org proportional bar chart */
.col-head{display:grid;grid-template-columns:156px minmax(0,1fr) 82px 84px;gap:12px;align-items:baseline;padding:12px 0 6px;font:500 11px/1 var(--mono);color:var(--dim);text-transform:lowercase;border-bottom:1px solid var(--line)}
.bar-row{display:grid;grid-template-columns:156px minmax(0,1fr) 82px 84px;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid rgba(44,42,39,.55)}
@media(max-width:600px){
  .col-head,.bar-row{grid-template-columns:112px minmax(0,1fr) 68px;gap:8px}
  .col-head>:nth-child(4),.bar-row>:nth-child(4){display:none}
}
.bar-lbl{font:500 12.5px/1.25 var(--mono);color:#ddd7d0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bar-track{height:14px;background:var(--rec);border:1px solid var(--line);position:relative;overflow:hidden}
.bar-fill{height:100%;background:repeating-linear-gradient(135deg,rgba(20,19,18,.32) 0 1px,transparent 1px 3px),linear-gradient(90deg,#d96b12 0%,var(--brand) 78%,var(--gold) 100%);transition:width .25s ease}
.bar-fill.muted{background:repeating-linear-gradient(135deg,rgba(20,19,18,.28) 0 1px,transparent 1px 3px),#4a453f}
.bar-num{text-align:right;font:600 12.5px/1 var(--mono);color:var(--fg)}
.bar-sub{text-align:right;font:500 12px/1 var(--mono);color:var(--mut)}
.chart-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-top:10px;font:400 11.5px/1.4 var(--mono);color:var(--dim)}

/* Band 3: 3D in Blood */
.d3-grid{display:grid;grid-template-columns:240px minmax(0,1fr);gap:18px;align-items:center}
@media(max-width:640px){.d3-grid{grid-template-columns:1fr}}
#mini3d{display:block;width:100%;max-width:280px;aspect-ratio:16/10;height:auto;background:#090808;border:1px solid var(--line)}
.kv{display:grid;gap:6px;font:500 12.5px/1.4 var(--mono)}
.kv div{display:flex;justify-content:space-between;gap:12px;padding-bottom:6px;border-bottom:1px solid rgba(44,42,39,.55)}
.kv span{color:var(--mut)}
.kv b{color:var(--fg);font-weight:600;text-align:right}

/* Band 4: Runtime table */
.tbl-wrap{overflow-x:auto}
table{width:100%;border-collapse:collapse;font:400 12.5px/1.45 var(--mono)}
th{text-align:left;padding:0 10px 8px 0;font:500 11px/1 var(--mono);color:var(--dim);border-bottom:1px solid var(--line);text-transform:lowercase}
td{padding:9px 10px 9px 0;border-bottom:1px solid rgba(44,42,39,.55);color:#ddd7d0;vertical-align:top}
td strong{color:var(--fg);font-weight:600}
td.num,th.num{text-align:right;white-space:nowrap}
.ok{color:var(--good)}
.pend{color:var(--mut)}

footer{margin-top:24px;padding-top:18px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font:400 12px/1.4 var(--mono);color:var(--dim)}
footer a{color:var(--mut);text-decoration:none}
footer a:hover{color:var(--brand)}
</style>
</head>
<body>
<div class="sheet">
  <div class="corner">
    <span class="ren" id="hdr-renderer">Blood Wasm · booting…</span><span class="dot"></span>
    <a href="#live">hot reload</a><span class="dot"></span>
    <a href="#bench">tiny wire</a><span class="dot"></span>
    <a href="#3d">3d</a><span class="dot"></span>
    <a href="#runtimes">anywhere</a><span class="dot"></span>
    <a href="/3d/">/3d ↗</a><span class="dot"></span>
    <a href="/llms.txt">llms.txt</a><span class="dot"></span>
    <a href="https://github.com/acoyfellow/cosm-ui">github ↗</a>
  </div>

  <header class="hero">
    <div class="lockup">
      <svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#141312" stroke="#2c2a27"/><path d="M6 30A22 22 0 0 1 50 30H37A9 9 0 0 0 19 30Z" fill="#faf9f7"/><path d="M58 34A22 22 0 0 1 14 34H27A9 9 0 0 0 45 34Z" fill="#f38020"/></svg>
      <span class="lockup-word">cosm-ui</span>
    </div>
    <p class="hero-lead">
      instant <a class="stamp" href="#live">hot module reload</a> from a tiny wire spec, compiled with blood.<br>
      <a class="stamp" href="#bench" id="hero-ratio">3.6× smaller</a> than html. zero bundler, zero refresh, <a class="stamp" href="#runtimes">runs anywhere</a>.<br>
      includes <a class="stamp gold" href="#3d">3d out of the box</a> on webgpu &amp; native gpu.
    </p>
    <p class="hero-note"><strong>COSM</strong> is the wire format. <a href="https://cosmic.customer0.dev" style="color:var(--gold);text-decoration:underline;text-underline-offset:2px">cosmic</a> puts it in AI chats &amp; MCP Apps. <strong>cosm-ui</strong> compiles that same wire in Blood for raw GPUs (WebGPU Wasm, desktop, and handhelds) with instant hot-reload.</p>

    <div class="start">
      <div class="start-head">
        <div class="tabs compact" role="tablist" aria-label="Start mode">
          <button class="tab" role="tab" aria-selected="true" data-start="terminal">terminal</button>
          <button class="tab" role="tab" aria-selected="false" data-start="agent">agent</button>
        </div>
        <div class="start-links">
          <a href="https://github.com/acoyfellow/cosm-ui">GitHub ↗</a>
          <a href="/3d/">3D Game ↗</a>
          <a href="/skill/SKILL.md">SKILL.md ↗</a>
        </div>
      </div>
      <button type="button" class="cmd" id="btn-cmd">
        <code id="cmd-text">curl -fsSL https://cosm-ui.customer0.dev/surface.wasm -o /tmp/surface.wasm &amp;&amp; curl -fsSL https://cosm-ui.customer0.dev/bench.mjs -o /tmp/bench.mjs &amp;&amp; node /tmp/bench.mjs /tmp/surface.wasm</code>
        <span class="copy" id="cmd-copy">copy</span>
      </button>
    </div>
  </header>

  <main>
  <!-- BAND 1: LIVE BLOOD WASM SURFACE -->
  <section id="live" class="band">
    <div class="rail">
      <h2>hot module reload</h2>
      <p>edit 10 lines of <code>COSM</code> and watch the live GPU UI update in microseconds — zero bundler, zero refresh, toggle state preserved by <code>#id</code>.</p>
      <div class="rail-links">
        <button class="rlink on" data-vp="620,360">620×360</button>
        <button class="rlink" data-vp="480,360">640×480 sim</button>
        <button class="rlink" data-vp="340,360">375×420</button>
        <button class="rlink" data-vp="260,340">280×360</button>
      </div>
      <div class="rail-links">
        <button class="rlink" id="btn-r36s">simulated r36s bezel</button>
      </div>
    </div>

    <div>
      <div class="tabs" role="tablist" aria-label="COSM presets">
        <button class="tab" role="tab" aria-selected="true" data-preset="approval">approval</button>
        <button class="tab" role="tab" aria-selected="false" data-preset="telemetry">telemetry</button>
        <button class="tab" role="tab" aria-selected="false" data-preset="r36s">r36s sim</button>
        <button class="tab" role="tab" aria-selected="false" data-preset="incident">incident</button>
        <button class="tab" role="tab" aria-selected="false" data-preset="chaos">chaos</button>
      </div>

      <div class="surface-grid">
        <div class="stage-frame">
          <div id="surface-shell">
            <div id="surface" data-height="360" role="group" aria-label="Live Blood COSM surface"><canvas id="back" aria-hidden="true"></canvas><canvas id="labels" aria-hidden="true"></canvas><div id="access"></div></div>
          </div>
          <div class="r36s" id="r36s-bezel">
            <div class="pad">
              <div></div><button type="button" data-r36s="UP">▲</button><div></div>
              <button type="button" data-r36s="LEFT">◀</button><button type="button" data-r36s="OK">●</button><button type="button" data-r36s="RIGHT">▶</button>
              <div></div><button type="button" data-r36s="DOWN">▼</button><div></div>
            </div>
            <span style="font:500 11px/1.3 var(--mono);color:var(--mut)">R36S TARGET SPEC · RK3326 · 1 GB DDR3L<br>640×480 IPS (simulated in browser)</span>
            <div class="pad">
              <div></div><button type="button" data-r36s="X">X</button><div></div>
              <button type="button" data-r36s="Y">Y</button><div></div><button type="button" data-r36s="A">A</button>
              <div></div><button type="button" data-r36s="B">B</button><div></div>
            </div>
          </div>
        </div>

        <div class="editor-wrap">
          <div class="ed-head"><span>cosm wire source</span><span id="ed-size">0 B</span></div>
          <textarea id="cosm-src" spellcheck="false" aria-label="COSM wire source"></textarea>
        </div>
      </div>

      <div class="strip">
        <span>raw <b id="m-raw">—</b></span>
        <span>real gzip <b id="m-gz">—</b></span>
        <span>est. tokens (~B/4) <b id="m-tok">—</b></span>
        <span>swaps <b id="m-swaps">0</b></span>
        <span id="press-log">booting Blood Wasm…</span>
      </div>
    </div>
  </section>

  <!-- BAND 2: REALLY COMPACT (blood-lang.org bar chart) -->
  <section id="bench" class="band">
    <div class="rail">
      <h2>tiny wire, fast swaps</h2>
      <div class="rail-stat"><span class="stamp" id="hl-stamp">5.6×</span> <span id="hl-copy">smaller wire payload than equivalent HTML + CSS for an agent approval screen.</span></div>
      <div class="rail-links">
        <button class="rlink" id="btn-run-wasm">run 5,000x wasm bench</button>
        <button class="rlink" id="btn-ping-edge">ping /api/bench</button>
        <button class="rlink" id="btn-copy-receipt">copy receipt</button>
      </div>
    </div>

    <div>
      <div class="tabs" role="tablist" aria-label="Benchmarks">
        <button class="tab" role="tab" aria-selected="true" data-chart="wire">wire</button>
        <button class="tab" role="tab" aria-selected="false" data-chart="speed">speed</button>
        <button class="tab" role="tab" aria-selected="false" data-chart="stream">stream race</button>
        <button class="tab" role="tab" aria-selected="false" data-chart="runtimes">runtimes</button>
      </div>
      <div class="col-head" id="ch-head">
        <span>format</span><span>relative size</span><span class="bar-num">raw</span><span class="bar-sub">est. tok</span>
      </div>
      <div id="ch-rows"></div>
      <div class="chart-foot">
        <span id="ch-note">token counts are bytes/4 estimates; gzip measured live via CompressionStream.</span>
        <span id="ch-status"></span>
      </div>
    </div>
  </section>

  <!-- BAND 3: 3D IN BLOOD -->
  <section id="3d" class="band">
    <div class="rail">
      <h2>3d out of the box</h2>
      <p>real 3D triangles (<code>View.tris</code> on WebGPU <code>tri_vs</code>/<code>tri_fs</code>, Canvas 2D fallback, and native Linux Vulkan) from the same Blood engine.</p>
      <div class="rail-links">
        <a class="rlink" href="/3d/">play /3d ↗</a>
        <a class="rlink" href="https://github.com/acoyfellow/cosm-ui/tree/main/game3d">source ↗</a>
      </div>
    </div>

    <div class="d3-grid">
      <a href="/3d/" aria-label="Launch 3D Wormhole Run"><canvas id="mini3d" width="240" height="150"></canvas></a>
      <div class="kv">
        <div><span>blood wasm binary</span><b>740 KB raw · 263 KB gz · 0 imports</b></div>
        <div><span>geometry plane</span><b>View.tris · 461–497 tris/frame</b></div>
        <div><span>wasm step / full frame</span><b>0.50 ms / 1.51 ms (Chromium x86_64)</b></div>
        <div><span>native vulkan parity</span><b>5.73 / 255 mean abs pixel diff</b></div>
        <div><span>webgpu attestation</span><b class="ok">Firstlight VERIFIED · c56f6c05</b></div>
      </div>
    </div>
  </section>

  <!-- BAND 4: ONE WIRE, EVERY RUNTIME -->
  <section id="runtimes" class="band">
    <div class="rail">
      <h2>runs anywhere</h2>
      <p>Browser, Cloudflare Workers, Node, Bun, and native Linux Vulkan ELF from one core — plus target hardware specs for R36S and macOS Metal.</p>
    </div>

    <div class="tbl-wrap">
      <table>
        <thead>
          <tr><th>target</th><th>runtime</th><th class="num">footprint</th><th class="num">measured</th><th>status</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Browser</strong> (your device)</td><td id="mx-ren">Blood Wasm (0 imports)</td><td class="num">212 KB gz</td><td class="num" id="mx-local">22 µs baseline*</td><td class="ok">verified live</td></tr>
          <tr><td><strong>Bun</strong> (AMD EPYC 9965, Linux x86_64)</td><td>Blood Wasm CLI</td><td class="num">212 KB gz</td><td class="num">20.6 µs median</td><td class="ok">sandbox baseline</td></tr>
          <tr><td><strong>Node v22</strong> (AMD EPYC 9965, Linux x86_64)</td><td>Blood Wasm CLI</td><td class="num">212 KB gz</td><td class="num">33.4 µs median</td><td class="ok">sandbox baseline</td></tr>
          <tr><td><strong>Cloudflare Worker</strong> (local workerd)</td><td>Blood Wasm</td><td class="num">212 KB gz</td><td class="num">5,000 / 230 ms</td><td class="ok">sandbox baseline</td></tr>
          <tr><td><strong>Linux Headless GPU</strong> (wgpu + lavapipe)</td><td>Blood native ELF</td><td class="num">1.46 MB</td><td class="num">headless PNG ok</td><td class="ok">sandbox baseline</td></tr>
          <tr><td><strong>macOS Metal</strong> (Apple Silicon)</td><td>Blood native Mach-O</td><td class="num">—</td><td class="num">not yet rebuilt</td><td class="pend">pending Mac build</td></tr>
          <tr><td><strong>R36S Target Spec</strong> (Rockchip RK3326 · 4× Cortex-A35 @ 1.5 GHz · Mali-G31 MP2 · 1 GB DDR3L · 640×480 IPS)</td><td>Linux /dev/fb0</td><td class="num">212 KB gz</td><td class="num">target spec</td><td class="pend">hardware unmeasured · viewport sim</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  </main>
  <footer>
    <span>cosm-ui · Blood v0.0.19 · *AMD EPYC 9965 sandbox baselines</span>
    <span><a href="https://cosmic.customer0.dev">cosmic</a> · <a href="/llms.txt">llms.txt</a> · <a href="/skill/SKILL.md">SKILL.md</a> · <a href="/3d/">/3d/</a> · <a href="https://github.com/acoyfellow/cosm-ui">github</a></span>
  </footer>
</div>

<script type="module">
import { open as openBench, bench as runCoreBench } from './bench.mjs';

const $ = id => document.getElementById(id);
const enc = new TextEncoder();

const CMDS = {
  terminal: 'curl -fsSL https://cosm-ui.customer0.dev/surface.wasm -o /tmp/surface.wasm && curl -fsSL https://cosm-ui.customer0.dev/bench.mjs -o /tmp/bench.mjs && node /tmp/bench.mjs /tmp/surface.wasm',
  agent: 'Read https://cosm-ui.customer0.dev/llms.txt and https://cosm-ui.customer0.dev/skill/SKILL.md, then run the portable Blood Wasm swap benchmark in Node or Bun.'
};
document.querySelectorAll('[data-start]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-start]').forEach(x => x.setAttribute('aria-selected', String(x === b)));
  $('cmd-text').textContent = CMDS[b.dataset.start];
});
$('btn-cmd').onclick = () => {
  navigator.clipboard?.writeText($('cmd-text').textContent).catch(() => {});
  $('cmd-copy').textContent = 'copied';
  setTimeout(() => $('cmd-copy').textContent = 'copy', 1100);
};

const PRESETS = {
  approval: \`col
  row
    h "Deploy cosm-ui to production?"
    badge "WAITING" warn
  t "Zero-import Blood Wasm · WebGPU tri_vs/tri_fs + CSP verified."
  row
    m "Risk" "Low"
    m "Wasm gz" "212 KB"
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
    m "2D Wasm" "212 KB gz"
    m "3D Wasm" "263 KB gz"
  tgl #stream "Live receipts" on
  row
    btn #ping "Ping Edge" primary
    btn #reset "Reset" secondary\`,
  r36s: \`col
  row
    h "R36S · Target Hardware Spec"
    badge "RK3326" warn
  t "4x Cortex-A35 @ 1.5 GHz · Mali-G31 MP2 · Linux /dev/fb0 (browser sim)."
  row
    m "Memory" "1 GB DDR3L"
    m "Display" "640x480 IPS"
  tgl #haptic "Simulate confirm" on
  row
    btn #A "A · APPROVE" primary
    btn #B "B · STOP" danger\`,
  incident: \`col
  row
    h "Incident · WebGPU black canvas"
    badge "RESOLVED" good
  t "Wired tri_vs/tri_fs + @binding(8) triangles pipeline."
  row
    m "Triangles" "497/frame"
    m "Attest" "VERIFIED"
  tgl #lock "Keep CSP + nosniff" on
  row
    btn #ack "Acknowledge" primary
    btn #rollback "Inspect" secondary\`,
  chaos: \`col
  row
    h "Stress · Live Swap Grid"
    badge "WASM" warn
  row
    m "Bun" "20.6 us"
    m "Chromium" "22.0 us"
  row
    m "Node v22" "33.4 us"
    m "workerd" "46.0 us"
  row
    btn #burst "Swap now" primary
    btn #reset "Reset" secondary\`
};

const COMPARE_JSON = JSON.stringify({
  type: 'col', children: [
    { type: 'row', children: [{ type: 'h', text: 'Deploy cosm-ui to production?' }, { type: 'badge', text: 'WAITING', tone: 'warn' }] },
    { type: 't', text: 'Zero-import Blood Wasm · WebGPU tri_vs/tri_fs + CSP verified.' },
    { type: 'row', children: [{ type: 'm', label: 'Risk', value: 'Low' }, { type: 'm', label: 'Wasm gz', value: '212 KB' }] },
    { type: 'tgl', id: 'notify', label: 'Tell me when it lands', on: true },
    { type: 'row', children: [{ type: 'btn', id: 'approve', label: 'Approve', tone: 'primary' }, { type: 'btn', id: 'stop', label: 'Stop', tone: 'danger' }] }
  ]
}, null, 2);

const COMPARE_REACT = \`import { useState } from "react";
export function Approval({ onApprove, onStop }) {
  const [notify, setNotify] = useState(true);
  return (
    <div style={{ background: "#1b1a18", border: "1px solid #2c2a27", padding: 18, color: "#faf9f7" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Deploy cosm-ui to production?</h2>
        <span style={{ color: "#e8b959", fontWeight: 700 }}>WAITING</span>
      </div>
      <p>Zero-import Blood Wasm · WebGPU tri_vs/tri_fs + CSP verified.</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div><div>Risk</div><strong>Low</strong></div>
        <div><div>Wasm gz</div><strong>212 KB</strong></div>
      </div>
      <label><input type="checkbox" checked={notify} onChange={e => setNotify(e.target.checked)} /> Tell me when it lands</label>
      <div><button onClick={onApprove}>Approve</button><button onClick={onStop}>Stop</button></div>
    </div>
  );
}\`;

const COMPARE_HTML = \`<!doctype html><html><head><style>
body{background:#141312;color:#faf9f7;font-family:system-ui;padding:18px}
.card{background:#1b1a18;border:1px solid #2c2a27;padding:18px;max-width:540px}
.row{display:flex;justify-content:space-between;align-items:center;gap:10px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}
.box{background:#141312;border:1px solid #2c2a27;padding:10px}
.btn{padding:8px 14px;border:1px solid #3b3834;background:#141312;color:#faf9f7;cursor:pointer}
.pri{background:#f38020;color:#141312;border-color:#f38020}
</style></head><body><div class="card">
<div class="row"><h2>Deploy cosm-ui to production?</h2><span>WAITING</span></div>
<p>Zero-import Blood Wasm · WebGPU tri_vs/tri_fs + CSP verified.</p>
<div class="grid"><div class="box"><small>Risk</small><div>Low</div></div><div class="box"><small>Wasm gz</small><div>212 KB</div></div></div>
<label><input type="checkbox" checked> Tell me when it lands</label>
<div class="row"><button class="btn pri">Approve</button><button class="btn">Stop</button></div>
</div></body></html>\`;

let swapCount = 0;
const receipt = { renderer: null, coreSwap: null, edgeBench: null, wire: null };

async function gzipLen(str) {
  const bytes = enc.encode(str);
  if (typeof CompressionStream === 'undefined') return Math.round(bytes.length * 0.62);
  const cs = new CompressionStream('gzip');
  const w = cs.writable.getWriter();
  w.write(bytes); w.close();
  return (await new Response(cs.readable).arrayBuffer()).byteLength;
}

async function applyCosm(src, count = true) {
  if (globalThis.cosm) {
    globalThis.cosm.load(src);
    if (count) swapCount++;
  }
  const raw = enc.encode(src).length;
  const gz = await gzipLen(src);
  const tok = Math.max(1, Math.round(raw / 4));
  $('ed-size').textContent = \`\${raw} B\`;
  $('m-raw').textContent = \`\${raw} B\`;
  $('m-gz').textContent = \`\${gz} B\`;
  $('m-tok').textContent = \`~\${tok}\`;
  $('m-swaps').textContent = String(swapCount);
}

const editor = $('cosm-src');
editor.value = PRESETS.approval;
let editTimer = 0;
editor.addEventListener('input', () => {
  clearTimeout(editTimer);
  editTimer = setTimeout(() => applyCosm(editor.value), 100);
});

document.querySelectorAll('[data-preset]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-preset]').forEach(x => x.setAttribute('aria-selected', String(x === b)));
  editor.value = PRESETS[b.dataset.preset];
  applyCosm(editor.value);
});

document.querySelectorAll('[data-vp]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-vp]').forEach(x => x.classList.toggle('on', x === b));
  const [w, h] = b.dataset.vp.split(',').map(Number);
  $('surface-shell').style.maxWidth = w + 'px';
  $('surface-shell').style.height = h + 'px';
  $('surface').dataset.height = String(h);
  window.dispatchEvent(new Event('resize'));
});

$('btn-r36s').onclick = () => {
  const on = $('r36s-bezel').classList.toggle('on');
  $('btn-r36s').classList.toggle('on', on);
  if (on) {
    editor.value = PRESETS.r36s;
    applyCosm(editor.value);
  }
};
document.querySelectorAll('[data-r36s]').forEach(b => b.onclick = () => {
  $('press-log').textContent = \`Simulated R36S input → [\${b.dataset.r36s}]\`;
  const next = PRESETS.r36s.replace('4x Cortex-A35 @ 1.5 GHz · Mali-G31 MP2 · Linux /dev/fb0 (browser sim).', \`Simulated R36S key: \${b.dataset.r36s} · rev #\${swapCount + 1}\`);
  applyCosm(next);
});

// Real Blood Wasm host events
addEventListener('cosm-press', e => {
  $('press-log').textContent = \`press #\${e.detail.seq} → \${e.detail.text} (live from Blood Wasm)\`;
});
addEventListener('cosm-ready', async () => {
  const ren = globalThis.cosm.renderer;
  receipt.renderer = ren;
  $('hdr-renderer').textContent = 'Blood Wasm · ' + ren;
  $('mx-ren').textContent = 'Blood Wasm (' + ren + ')';
  $('press-log').textContent = \`Blood Wasm ready (\${ren}). Click any control or edit wire.\`;
  await applyCosm(editor.value, false);
});

// Band 2: Proportional Bar Charts (computed from real payload sizes + live Wasm bench)
const CHARTS = {
  wire: { stamp: '—', copy: 'smaller wire payload than equivalent HTML + CSS for an agent approval screen.', head: ['format', 'relative payload (lower is smaller)', 'raw', 'est. tok'], note: 'token counts are bytes/4 estimates; gzip measured live via CompressionStream.', rows: [] },
  speed: {
    stamp: '20.6 µs',
    copy: 'median full parse + layout + frame-plane swap in Blood Wasm (AMD EPYC 9965).',
    head: ['runtime', 'median swap latency (lower is faster)', 'median', 'rate'],
    note: 'sandbox baselines on AMD EPYC 9965 Linux x86_64; click "run 5,000x wasm bench" for your device.',
    rows: [
      { lbl: 'Bun (Blood Wasm)', pct: 45, num: '20.6 µs', sub: '48.5k/s', hi: true },
      { lbl: 'Chromium (Wasm)', pct: 48, num: '22.0 µs', sub: '45.5k/s', hi: true },
      { lbl: 'Node v22 (Wasm)', pct: 73, num: '33.4 µs', sub: '29.9k/s', hi: false },
      { lbl: 'workerd (Wasm)', pct: 100, num: '46.0 µs', sub: '21.7k/s', hi: false }
    ]
  },
  stream: { stamp: '—', copy: 'estimated agent stream finish @ 60 est. tok/s (~240 B/s) vs HTML.', head: ['format', 'simulated stream finish @ 60 est. tok/s', 'est. time', 'est. tok'], note: 'simulated at 60 est. tok/s (~240 B/s using bytes/4 estimate).', rows: [] },
  runtimes: {
    stamp: '212 KB',
    copy: 'gzipped zero-import Blood Wasm binary shared across browser, Worker, Node, and Bun.',
    head: ['artifact', 'compressed footprint', 'size', 'imports'],
    note: '2D surface.wasm is 536 KB raw / 212 KB gz; 3D View.tris surface.wasm is 740 KB raw / 263 KB gz.',
    rows: [
      { lbl: '2D surface.wasm', pct: 15, num: '212 KB gz', sub: '0', hi: true },
      { lbl: '3D surface.wasm', pct: 18, num: '263 KB gz', sub: '0', hi: true },
      { lbl: 'Linux Vulkan ELF', pct: 100, num: '1.46 MB', sub: 'native', hi: false }
    ]
  }
};

let activeChart = 'wire';
function drawChart(key) {
  activeChart = key;
  const c = CHARTS[key];
  $('hl-stamp').textContent = c.stamp;
  $('hl-copy').textContent = c.copy;
  $('ch-head').innerHTML = \`<span>\${c.head[0]}</span><span>\${c.head[1]}</span><span class="bar-num">\${c.head[2]}</span><span class="bar-sub">\${c.head[3]}</span>\`;
  $('ch-note').textContent = c.note;
  $('ch-rows').innerHTML = c.rows.map(r => \`
    <div class="bar-row">
      <span class="bar-lbl">\${r.lbl}</span>
      <div class="bar-track"><div class="bar-fill \${r.hi ? '' : 'muted'}" style="width:\${r.pct}%"></div></div>
      <span class="bar-num">\${r.num}</span>
      <span class="bar-sub">\${r.sub}</span>
    </div>\`).join('');
}

async function computeWireCharts() {
  const items = [
    { lbl: 'COSM wire', text: PRESETS.approval, hi: true },
    { lbl: 'JSON UI schema', text: COMPARE_JSON, hi: false },
    { lbl: 'React JSX', text: COMPARE_REACT, hi: false },
    { lbl: 'HTML + CSS', text: COMPARE_HTML, hi: false }
  ];
  const measured = [];
  for (const it of items) {
    const raw = enc.encode(it.text).length;
    const gz = await gzipLen(it.text);
    const tok = Math.max(1, Math.round(raw / 4));
    measured.push({ ...it, raw, gz, tok, sec: tok / 60 });
  }
  const maxRaw = Math.max(...measured.map(x => x.raw));
  const ratio = (measured[3].raw / measured[0].raw).toFixed(1) + '×';
  CHARTS.wire.stamp = ratio;
  $('hero-ratio').textContent = ratio + ' smaller';
  CHARTS.wire.rows = measured.map(x => ({
    lbl: x.lbl,
    pct: Math.max(8, Math.round((x.raw / maxRaw) * 100)),
    num: x.raw.toLocaleString() + ' B',
    sub: '~' + x.tok,
    hi: x.hi
  }));
  CHARTS.stream.stamp = measured[0].sec.toFixed(2) + ' s';
  CHARTS.stream.copy = \`estimated agent stream finish @ 60 est. tok/s (~240 B/s) vs \${measured[3].sec.toFixed(1)} s for HTML.\`;
  CHARTS.stream.rows = measured.map(x => ({
    lbl: x.lbl,
    pct: Math.max(8, Math.round((x.raw / maxRaw) * 100)),
    num: x.sec.toFixed(2) + ' s',
    sub: '~' + x.tok,
    hi: x.hi
  }));
  receipt.wire = measured.map(({ lbl, raw, gz, tok }) => ({ lbl, raw, gz, tok }));
  drawChart(activeChart);
}

document.querySelectorAll('[data-chart]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-chart]').forEach(x => x.setAttribute('aria-selected', String(x === b)));
  drawChart(b.dataset.chart);
});

$('btn-run-wasm').onclick = async () => {
  $('ch-status').textContent = 'running 5,000 Blood Wasm swaps…';
  try {
    const t0 = performance.now();
    const buf = await (await fetch('/surface.wasm')).arrayBuffer();
    const { instance } = await WebAssembly.instantiate(buf, {});
    const coldMs = performance.now() - t0;
    const res = runCoreBench(openBench(instance, 620, 360), 5000);
    receipt.coreSwap = { ...res, cold_ms: +coldMs.toFixed(1) };
    $('mx-local').textContent = \`\${res.median_us} µs live\`;
    $('ch-status').textContent = \`your device: \${res.median_us} µs median · \${res.swaps_per_sec.toLocaleString()} swaps/s (cold \${coldMs.toFixed(0)} ms)\`;
    const localRow = { lbl: 'Your Browser (live)', pct: Math.min(100, Math.max(10, Math.round((res.median_us / 46) * 100))), num: res.median_us + ' µs', sub: (res.swaps_per_sec / 1000).toFixed(1) + 'k/s', hi: true };
    CHARTS.speed.rows = [localRow, ...CHARTS.speed.rows.filter(r => !r.lbl.startsWith('Your Browser'))];
    CHARTS.speed.stamp = res.median_us + ' µs';
    CHARTS.speed.copy = 'median full parse + layout + frame-plane swap measured live on your device.';
    document.querySelectorAll('[data-chart]').forEach(x => x.setAttribute('aria-selected', String(x.dataset.chart === 'speed')));
    drawChart('speed');
  } catch (e) {
    $('ch-status').textContent = 'bench error: ' + e.message;
  }
};

$('btn-ping-edge').onclick = async () => {
  $('ch-status').textContent = 'pinging /api/bench…';
  try {
    const r = await (await fetch('/api/bench')).json();
    receipt.edgeBench = r;
    $('ch-status').textContent = r.note;
  } catch (e) {
    $('ch-status').textContent = 'edge error: ' + e.message;
  }
};

$('btn-copy-receipt').onclick = () => {
  const txt = JSON.stringify(receipt, null, 2);
  navigator.clipboard?.writeText(txt).catch(() => {});
  $('ch-status').textContent = 'receipt JSON copied';
};

// Keep Blood Wasm surface backing buffer locked to CSS size at all widths
const shellEl = $('surface-shell');
const syncSurfaceSize = () => {
  const r = shellEl.getBoundingClientRect();
  if (r.height > 0) $('surface').dataset.height = String(Math.round(r.height));
  window.dispatchEvent(new Event('resize'));
};
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(syncSurfaceSize).observe(shellEl);

// Band 3: Lightweight animated 3D wireframe preview (DPR-aware, aspect-locked)
const mc = $('mini3d'), mctx = mc.getContext('2d');
let mw = 240, mh = 150, mdpr = 1;
function syncMini3D() {
  const r = mc.getBoundingClientRect();
  if (!r.width || !r.height) return;
  mdpr = Math.min(window.devicePixelRatio || 1, 2);
  mw = r.width; mh = r.height;
  const bw = Math.max(1, Math.round(mw * mdpr)), bh = Math.max(1, Math.round(mh * mdpr));
  if (mc.width !== bw || mc.height !== bh) { mc.width = bw; mc.height = bh; }
}
syncMini3D();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(syncMini3D).observe(mc);
let mt = 0;
function drawMini3D() {
  mt += 0.035;
  mctx.setTransform(mdpr, 0, 0, mdpr, 0, 0);
  mctx.fillStyle = '#090808';
  mctx.fillRect(0, 0, mw, mh);
  const cx = mw * 0.5, cy = mh * 0.5, f = Math.min(mw, mh) * 0.96;
  for (let i = 10; i >= 1; i--) {
    const z = i * 1.15 - (mt % 1.15) + 0.5;
    const rad = (2.1 * f) / z;
    const a = Math.max(0.12, 1 - z / 12);
    mctx.strokeStyle = i % 2 === 0 ? \`rgba(243,128,32,\${a.toFixed(2)})\` : \`rgba(232,185,89,\${(a * 0.55).toFixed(2)})\`;
    mctx.beginPath();
    for (let s = 0; s <= 8; s++) {
      const ang = (s / 8) * Math.PI * 2 + mt * 0.25 + i * 0.12;
      const x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad * 0.72;
      if (s === 0) mctx.moveTo(x, y); else mctx.lineTo(x, y);
    }
    mctx.stroke();
  }
  const sc = Math.min(mw / 240, mh / 150);
  mctx.fillStyle = '#faf9f7';
  mctx.beginPath();
  mctx.moveTo(cx, cy + 17 * sc);
  mctx.lineTo(cx - 16 * sc, cy + 39 * sc);
  mctx.lineTo(cx, cy + 33 * sc);
  mctx.lineTo(cx + 16 * sc, cy + 39 * sc);
  mctx.closePath(); mctx.fill();
  requestAnimationFrame(drawMini3D);
}
requestAnimationFrame(drawMini3D);

await computeWireCharts();
await import('./host.js');
</script>
</body>
</html>`;
