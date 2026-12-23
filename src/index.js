import { TransfusionRoom } from './transfusion-room.js';
export { TransfusionRoom };

const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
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

const PRESETS = {
  metal: `col pad=18 gap=12\n  h "cosm-ui · Native Metal GPU"\n  m "Binary" "1.4 MB Mach-O"\n  m "WASM Patch" "315 B gzip"\n  m "Dropped Frames" "0 / 1,000 swaps"\n  m "Parity" "0 / 30,000 diff"`,
  telemetry: `col pad=18 gap=12\n  h "Edge Telemetry · Live"\n  m "Requests" "42,810 /s"\n  m "P99 Latency" "11.4 ms"\n  m "Error Rate" "0.02 %"\n  m "Compile" "0.33 us warm"`,
  incident: `col pad=18 gap=12\n  h "Incident Mode · Fail-Stop"\n  m "Status" "ARMED"\n  m "Broken Rejected" "40,015 / 40,015"\n  m "State Preserved" "100 %"\n  m "Renderer" "Blood + Metal"`,
};

const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>cosm-ui · 1.4 MB Native Metal GPU UI from COSM</title>
<meta name="description" content="One compact COSM wire spec hot-swapping live across browser Canvas and a 1.4 MB native macOS Metal GPU binary compiled from Blood.">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,400..700&family=Google+Sans+Code:wght@400..600&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#141312;--card:#1b1a18;--rec:#100f0e;--line:#2c2a27;--fg:#faf9f7;--mut:#a29d97;
  --brand:#f38020;--gold:#e8b959;--good:#4cc38a;
  --sans:"Google Sans Flex",system-ui,-apple-system,sans-serif;
  --mono:"Google Sans Code",ui-monospace,Menlo,monospace;
}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--fg);font:400 15px/1.55 var(--sans);-webkit-font-smoothing:antialiased}
a{color:var(--brand);text-decoration:none}
a:hover{text-decoration:underline}
a:focus-visible,button:focus-visible,textarea:focus-visible{outline:2px solid var(--brand);outline-offset:2px}
header{position:sticky;top:0;z-index:20;background:rgba(20,19,18,.9);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.hin{max-width:1120px;margin:0 auto;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.logo{display:inline-flex;align-items:center;gap:10px;font-weight:600;font-size:17px;color:var(--fg);letter-spacing:-.02em}
.logo svg{width:28px;height:28px;border-radius:7px}
.logo .wt,.logo .wb{transform-origin:32px 32px}
.logo .wt{animation:wt 11.7s cubic-bezier(.45,0,.2,1) infinite}
.logo .wb{animation:wb 11.7s cubic-bezier(.45,0,.2,1) infinite}
@keyframes wt{0%,54%{transform:rotate(0deg)}64%{transform:rotate(180deg) translateY(-2.4px)}74%,84%{transform:rotate(180deg)}96%,100%{transform:rotate(360deg)}}
@keyframes wb{0%,54%{transform:rotate(0deg)}64%{transform:rotate(180deg) translateY(2.4px)}74%,84%{transform:rotate(180deg)}96%,100%{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.logo .wt,.logo .wb{animation:none}}
nav{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.pill{font-family:var(--mono);font-size:11.5px;padding:4px 10px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--mut)}
.pill.live{border-color:rgba(76,195,138,.45);color:var(--good)}
main{max-width:1120px;margin:0 auto;padding:40px 20px 80px;display:grid;gap:36px}
.hero{display:grid;gap:12px}
h1{margin:0;font-size:clamp(30px,4.5vw,46px);line-height:1.08;letter-spacing:-.03em}
.lead{margin:0;color:var(--mut);max-width:720px;font-size:16px}
.stats{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(160px,1fr))}
.st{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px}
.st b{display:block;font-size:21px;font-variant-numeric:tabular-nums;color:var(--gold)}
.st span{font-size:12px;color:var(--mut);font-family:var(--mono)}
.split{display:grid;gap:16px;grid-template-columns:1fr 1fr}
@media(max-width:840px){.split{grid-template-columns:1fr}}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px;display:grid;gap:12px;align-content:start}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between}
.btn{font:600 12.5px/1 var(--sans);padding:8px 12px;border-radius:8px;border:1px solid var(--line);background:var(--rec);color:var(--fg);cursor:pointer}
.btn:hover{border-color:var(--brand)}
.btn.pri{background:var(--brand);color:#141312;border-color:var(--brand)}
textarea{width:100%;min-height:175px;resize:vertical;border-radius:10px;border:1px solid var(--line);background:var(--rec);color:var(--fg);padding:12px;font:400 13px/1.55 var(--mono)}
.preview{background:var(--rec);border:1px solid var(--line);border-radius:12px;padding:18px;display:grid;gap:12px;min-height:175px}
.preview h3{margin:0;font-size:20px;letter-spacing:-.02em}
.mgrid{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}
.mbox{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px}
.mbox span{display:block;font-size:11.5px;color:var(--mut)}
.mbox b{display:block;font-size:18px;color:var(--gold);margin-top:2px;font-variant-numeric:tabular-nums}
video{width:100%;border-radius:12px;border:1px solid var(--line);background:#000;display:block}
pre{margin:0;padding:12px 14px;border-radius:10px;background:var(--rec);border:1px solid var(--line);font:400 12.5px/1.55 var(--mono);overflow-x:auto}
</style>
</head>
<body>
<header>
  <div class="hin">
    <a class="logo" href="/">
      <svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#141312"/><path class="wt" d="M6 30A22 22 0 0 1 50 30H37A9 9 0 0 0 19 30Z" fill="#faf9f7"/><path class="wb" d="M58 34A22 22 0 0 1 14 34H27A9 9 0 0 0 45 34Z" fill="#f38020"/></svg>
      <span>cosm-ui</span>
    </a>
    <nav>
      <span class="pill live" id="ws-pill">WS · connecting</span>
      <a class="pill" href="https://github.com/acoyfellow/cosm-ui" target="_blank" rel="noopener">GitHub ↗</a>
      <a class="pill" href="https://cosmic.customer0.dev" target="_blank" rel="noopener">cosmic ↗</a>
    </nav>
  </div>
</header>

<main>
  <section class="hero">
    <h1>One COSM spec.<br>Browser + 1.4 MB Native Metal GPU.</h1>
    <p class="lead">Edit COSM below and every connected browser tab — plus the <code>1.4 MB</code> Blood/Metal desktop window on macOS — hot-swaps live over a Cloudflare Durable Object WebSocket. Zero Electron. Zero WebView.</p>
    <div class="stats">
      <div class="st"><b>1.4 MB</b><span>native macOS Metal binary</span></div>
      <div class="st"><b>315 B</b><span>gzipped WASM UI patch</span></div>
      <div class="st"><b>0 / 1,000</b><span>dropped frames on swap</span></div>
      <div class="st"><b>0 / 30,000</b><span>Node/Chrome/Blood parity diffs</span></div>
    </div>
  </section>

  <section class="split">
    <div class="card">
      <div class="row">
        <strong>Live COSM Source</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="btn" data-p="metal">Metal</button>
          <button class="btn" data-p="telemetry">Telemetry</button>
          <button class="btn" data-p="incident">Incident</button>
          <button class="btn pri" id="push-btn">Hot-Swap Live</button>
        </div>
      </div>
      <textarea id="src" spellcheck="false">${PRESETS.metal}</textarea>
    </div>

    <div class="card">
      <div class="row">
        <strong>Live Preview (Synced Across All Devices)</strong>
        <span class="pill" id="rev-pill">rev 1</span>
      </div>
      <div class="preview" id="preview"></div>
    </div>
  </section>

  <section class="card">
    <div class="row">
      <strong>Recorded on macOS · 1.4 MB Blood + Metal Native Hot-Swap</strong>
      <span class="pill">real screen capture · zero Electron</span>
    </div>
    <video controls playsinline loop muted autoplay src="/demo.mp4"></video>
  </section>

  <section class="card">
    <strong>Run the 1.4 MB Native Metal Window Locally</strong>
    <pre>git clone https://github.com/acoyfellow/cosm-ui.git
cd cosm-ui/blood && blood build --release -o /tmp/cosm-native-ui
/tmp/cosm-native-ui &
node ../sync-native.mjs   # live-syncs edits from https://cosm-ui.customer0.dev</pre>
  </section>
</main>

<script>
const PRESETS = ${JSON.stringify(PRESETS)};
const srcEl = document.getElementById('src');
const prevEl = document.getElementById('preview');
const wsPill = document.getElementById('ws-pill');
const revPill = document.getElementById('rev-pill');

function renderCosm(text) {
  let heading = 'cosm-ui';
  const metrics = [];
  for (const raw of text.split(/\\r?\\n/)) {
    const line = raw.trim();
    const hm = line.match(/^h\\s+"([^"]+)"/);
    if (hm) { heading = hm[1]; continue; }
    const mm = line.match(/^m\\s+"([^"]+)"\\s+"([^"]+)"/);
    if (mm) metrics.push([mm[1], mm[2]]);
  }
  prevEl.innerHTML = '<h3>' + heading.replace(/</g,'&lt;') + '</h3><div class="mgrid">' +
    metrics.map(([k,v]) => '<div class="mbox"><span>' + k.replace(/</g,'&lt;') + '</span><b>' + v.replace(/</g,'&lt;') + '</b></div>').join('') +
    '</div>';
}

renderCosm(srcEl.value);
srcEl.addEventListener('input', () => renderCosm(srcEl.value));

async function pushLive() {
  const cosm = srcEl.value;
  renderCosm(cosm);
  const r = await fetch('/push', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cosm }) });
  const j = await r.json().catch(() => ({}));
  if (j.rev) revPill.textContent = 'rev ' + j.rev;
}

document.getElementById('push-btn').onclick = pushLive;
document.querySelectorAll('[data-p]').forEach((b) => {
  b.onclick = () => { srcEl.value = PRESETS[b.dataset.p]; pushLive(); };
});

function connect() {
  const ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws');
  ws.onopen = () => { wsPill.textContent = 'WS · live'; };
  ws.onmessage = (ev) => {
    try {
      const m = JSON.parse(ev.data);
      if (m.cosm) { srcEl.value = m.cosm; renderCosm(m.cosm); }
      if (m.rev) revPill.textContent = 'rev ' + m.rev;
    } catch {}
  };
  ws.onclose = () => { wsPill.textContent = 'WS · reconnecting'; setTimeout(connect, 1500); };
}
connect();
</script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/favicon.svg') {
      return new Response(FAVICON, { headers: { 'content-type': 'image/svg+xml', 'cache-control': 'public, max-age=300' } });
    }
    if (url.pathname === '/ws' || url.pathname === '/state' || url.pathname === '/push') {
      const id = env.TRANSFUSION_ROOM.idFromName('global');
      const stub = env.TRANSFUSION_ROOM.get(id);
      const mapped = new URL(request.url);
      mapped.pathname = '/transfusion' + url.pathname;
      return stub.fetch(new Request(mapped.toString(), request));
    }
    if (url.pathname === '/' || url.pathname === '/index.html') {
      return new Response(HTML, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=60' } });
    }
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response('Not Found', { status: 404 });
  },
};
