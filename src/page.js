export const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#141312"/><path d="M6 30A22 22 0 0 1 50 30H37A9 9 0 0 0 19 30Z" fill="#faf9f7"/><path d="M58 34A22 22 0 0 1 14 34H27A9 9 0 0 0 45 34Z" fill="#f38020"/></svg>`;

export const PAGE_HTML = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>cosm-ui: ten lines of text make a working screen</title>
<meta name="description" content="Edit a line and the next frame is ready in microseconds. A small UI engine written in Blood, with no reload and no build step.">
<meta name="theme-color" content="#141312">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="alternate" type="text/plain" href="/llms.txt">
<link rel="preload" href="/fonts/google-sans-flex.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:"Google Sans Flex";src:url("/fonts/google-sans-flex.woff2") format("woff2");font-weight:100 1000;font-display:swap}
@font-face{font-family:"Google Sans Code";src:url("/fonts/google-sans-code.woff2") format("woff2");font-weight:300 800;font-display:swap}
:root{
  --bg:#141312;--card:#1b1a18;--fg:#faf9f7;--mut:#a29d97;--line:#2c2a27;--brand:#f38020;--gold:#e8b959;
  --sans:"Google Sans Flex",system-ui,-apple-system,"Segoe UI",sans-serif;
  --mono:"Google Sans Code",ui-monospace,SFMono-Regular,Menlo,monospace;
  --rail:272px;--gap:64px;--band:clamp(112px,13.5vw,176px);
  color-scheme:dark;
}
*{box-sizing:border-box}
html{background:var(--bg);scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font:400 18px/1.65 var(--sans);-webkit-font-smoothing:antialiased}
h1,h2,p,pre,table,ul{margin:0;padding:0}
a{color:inherit;text-decoration-color:#6d675f;text-underline-offset:.22em;text-decoration-thickness:1px}
a:hover{text-decoration-color:var(--brand)}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
:focus-visible{outline:2px solid var(--gold);outline-offset:4px}
.page{max-width:1168px;margin:0 auto;padding:0 clamp(20px,4vw,48px)}

.top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px 28px;padding-top:32px}
.name{display:flex;align-items:center;gap:12px;font-weight:600;letter-spacing:-.01em}
.name svg{width:32px;height:32px;display:block}
.ring{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;font-size:15px}
.ring a{color:var(--mut);text-decoration:none}
.ring a:hover{color:var(--fg)}
.ring a[aria-current="page"]{color:var(--fg);font-weight:600;text-decoration:underline;text-decoration-color:var(--brand);text-decoration-thickness:1px;text-underline-offset:.32em}
.foot-ring{margin-top:24px}

.hero{padding-top:clamp(80px,9.5vw,124px)}
h1{max-width:12.5em;font-size:clamp(42px,6vw,72px);line-height:1.04;font-weight:600;letter-spacing:-.035em;text-wrap:balance}
.lead{margin-top:28px;max-width:31em;font-size:21px;line-height:1.55;color:var(--mut);text-wrap:pretty}
.start{display:flex;align-items:center;flex-wrap:wrap;gap:16px 28px;margin-top:44px}
.go{min-height:56px;padding:0 28px;background:var(--brand);color:var(--bg);font-weight:600}
.go:hover{background:var(--gold)}
.start p{color:var(--mut)}

.live{margin-top:clamp(88px,9.5vw,120px)}
.frame{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);border:1px solid var(--line)}
#src{display:block;width:100%;height:100%;min-height:372px;padding:32px;border:0;border-radius:0;border-right:1px solid var(--line);background:var(--card);color:var(--fg);font:400 15px/1.9 var(--mono);resize:none;white-space:pre;overflow:auto;tab-size:2}
#src:focus-visible{outline-offset:-2px}
.stage{min-width:0}
#surface{position:relative;width:100%;width:round(down,100%,1px);height:372px;overflow:hidden;touch-action:pan-y}
#surface canvas,#access{position:absolute;inset:0;display:block;width:100%;height:100%}
.under{display:flex;justify-content:space-between;align-items:baseline;gap:16px 32px;margin-top:24px}
.under p{color:var(--mut);font-variant-numeric:tabular-nums}
.link{flex:none;text-decoration:underline;text-decoration-color:var(--brand);text-decoration-thickness:1px;text-underline-offset:.3em}
.link:hover{color:var(--gold)}

.row{display:grid;grid-template-columns:var(--rail) minmax(0,1fr);column-gap:var(--gap)}
h2{font-size:26px;line-height:1.25;font-weight:600;letter-spacing:-.02em;text-wrap:balance}
.row p{max-width:34em;text-wrap:pretty}
.why{margin-top:var(--band);display:grid;row-gap:clamp(64px,7vw,88px)}
.why p{color:#d3cec8}

.band{margin-top:var(--band)}
table{width:100%;border-collapse:collapse;text-align:left;margin-top:40px;font-variant-numeric:tabular-nums}
th,td{padding:26px 32px 26px 0;border-top:1px solid var(--line);vertical-align:top;font-weight:400}
thead th{padding:0 32px 16px 0;border:0;color:var(--mut);font-size:15px}
tbody th{width:37%}
td.size{width:18%}
td:last-child{padding-right:0}
small{display:block;margin-top:2px;font-size:15px;line-height:1.6;color:var(--mut)}
.notes{margin-top:72px;display:grid;row-gap:28px;color:var(--mut)}

.hl-p{color:#7c7670}.hl-tag{color:#f38020}.hl-attr{color:#e8b959}.hl-str{color:#86d1a4}.hl-kw{color:#f38020}.hl-id{color:#e8b959}
.code{position:relative;border:1px solid var(--line);background:var(--card)}
.code pre{padding:32px;overflow-x:auto;font:400 15px/1.75 var(--mono);tab-size:2}
.code .link{position:absolute;top:26px;right:32px;padding-left:16px;background:var(--card);font-size:15px}
.steps{display:grid;row-gap:clamp(72px,8vw,104px)}
.steps p{margin-bottom:28px;color:#d3cec8}
.more{list-style:none;display:grid;row-gap:28px}
.more a{font-weight:600}
.more span{display:block;color:var(--mut)}
footer{margin-top:var(--band);padding:40px 0 72px;border-top:1px solid var(--line);color:var(--mut)}
footer p{max-width:36em}

@media(max-width:820px){
  body{font-size:17px}
  .lead{font-size:19px;margin-top:24px}
  .row{grid-template-columns:minmax(0,1fr);row-gap:14px}
  .frame{grid-template-columns:minmax(0,1fr)}
  .stage{order:-1;border-bottom:1px solid var(--line)}
  #surface{height:340px}
  #src{border-right:0;padding:24px 20px;min-height:348px;font-size:16px;line-height:1.85}
  .under{flex-direction:column}
  .steps .row{row-gap:18px}
  .code pre{padding:64px 20px 24px}
  .code .link{top:20px;left:20px;right:auto;padding:0}
  table,tbody,tr,th,td{display:block}
  thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
  table{margin-top:32px}
  tr{padding:26px 0;border-top:1px solid var(--line)}
  tbody th,td,td.size{width:auto;padding:0;border:0}
  td{margin-top:12px}
  td.size:empty{display:none}
  td.size::before{content:"Size: ";color:var(--mut)}
  .notes{margin-top:56px}
}
</style>
</head>
<body>
<div class="page">
  <header class="top">
    <div class="name"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 30A22 22 0 0 1 50 30H37A9 9 0 0 0 19 30Z" fill="#faf9f7"/><path d="M58 34A22 22 0 0 1 14 34H27A9 9 0 0 0 45 34Z" fill="#f38020"/></svg>cosm-ui</div>
    <nav class="ring" aria-label="COSM ecosystem"><a href="https://cosm.customer0.dev/">cosm</a><a href="https://cosm-ui.customer0.dev/" aria-current="page">cosm-ui</a><a href="https://cosmic.customer0.dev/">cosmic</a><a href="https://cosmic.customer0.dev/browser">browser</a><a href="https://cloudterm.customer0.dev/">cloudterm</a><a href="https://prove.customer0.dev">prove</a><a href="https://coey.dev/cosm">story</a><a href="https://spore.customer0.dev/acoyfellow/cosm-ui">Spore</a><a href="https://github.com/acoyfellow/cosm-ui">GitHub</a></nav>
  </header>

  <main>
    <section class="hero">
      <h1>Ten lines of text make a working screen.</h1>
      <p class="lead">Edit a line and the next frame is ready in microseconds. No reload, no build step.</p>
      <div class="start">
        <button type="button" class="go" data-copy="starter">Copy the starter page</button>
        <p>One HTML file. Save it and open it.</p>
      </div>
    </section>

    <section class="live" aria-label="Live demo">
      <div class="frame">
        <textarea id="src" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Text of the screen. Edit it to change the screen.">col
  h "Deploy to production?"
  t "3 files changed. All checks passed."
  row
    m "Risk" "Low"
    m "Rollout" "10%"
  tgl #notify "Tell me when it lands" on
  row
    btn #approve "Approve" primary
    btn #stop "Stop" danger</textarea>
        <div class="stage"><div id="surface" role="group" aria-label="The screen drawn from the text"><canvas id="back" aria-hidden="true"></canvas><canvas id="labels" aria-hidden="true"></canvas><div id="access"></div></div></div>
      </div>
      <div class="under">
        <p id="said" role="status">Change a word in the text and watch the screen.</p>
        <button type="button" class="link" id="next">Show another screen</button>
      </div>
    </section>

    <section class="why" aria-label="Why it exists">
      <div class="row">
        <h2>Short enough to read</h2>
        <p>The first screen above is 230 bytes, in a format called COSM. You can write it by hand, a model can write it for you, and a diff shows exactly what changed.</p>
      </div>
      <div class="row">
        <h2>Nothing to rebuild</h2>
        <p>cosm-ui reads the new text and builds the next frame. Flip a switch, then edit the heading: the switch stays where you left it, because it has a name.</p>
      </div>
      <div class="row">
        <h2>Where&rsquo;s the CSS and JS?</h2>
        <p>Layout and styling live in the engine&rsquo;s theme, like a native OS, not a stylesheet. Your own code in JS, Python, Rust, or Blood receives clicks and toggles as plain events by #id, and sends back the next ten lines.</p>
      </div>
      <div class="row">
        <h2>Not tied to a browser</h2>
        <p>The engine is one WebAssembly file, 212 KB gzipped, that imports nothing. It also runs in Node and in a Worker. It is written in Blood, which builds native Mac and Linux programs too.</p>
      </div>
    </section>

    <section class="band" id="numbers">
      <h2>What we have measured</h2>
      <table role="table">
        <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Where it ran</th><th role="columnheader" scope="col">Size</th><th role="columnheader" scope="col">Result</th></tr></thead>
        <tbody role="rowgroup">
          <tr role="row"><th role="rowheader" scope="row">Mac, Apple M4 Pro<small>Native program linked to Metal</small></th><td role="cell" class="size">1.51 MB</td><td role="cell">2.83 µs per frame<small>5,000 frames built and hashed in 14.2 ms. 7 of 7 tests pass.</small></td></tr>
          <tr role="row"><th role="rowheader" scope="row">Node 22<small>AMD EPYC 9965 server</small></th><td role="cell" class="size">212 KB gzipped</td><td role="cell">33.4 µs per swap<small>Median of 5,000 swaps.</small></td></tr>
          <tr role="row"><th role="rowheader" scope="row">Cloudflare Worker<small>Run locally on the same server</small></th><td role="cell" class="size">212 KB gzipped</td><td role="cell">46 µs per swap<small>5,000 swaps in 230 ms.</small></td></tr>
          <tr role="row"><th role="rowheader" scope="row">Linux, Vulkan<small>Native program, software graphics driver</small></th><td role="cell" class="size">1.46 MB</td><td role="cell">Renders correctly<small>Checked as an image. Not timed.</small></td></tr>
          <tr role="row"><th role="rowheader" scope="row">R36S handheld<small>A target, not a result</small></th><td role="cell" class="size"></td><td role="cell">Not measured yet<small>We have only tried its 640 × 480 screen size in a browser.</small></td></tr>
        </tbody>
      </table>
      <div class="notes">
        <div class="row"><span>What the times cover</span><p>A swap is reading the text, laying it out and building the frame. The Mac figure is frame building alone, so the two do not compare. Neither includes the GPU drawing the result.</p></div>
        <div class="row"><span>Terminals</span><p>A text terminal has no GPU surface, and cosm-ui does not draw in one yet. It could use 24-bit colour half-block characters, which would look coarser than a GPU.</p></div>
        <div class="row"><span>Checks</span><p>On 23 December 2026, <a href="https://firstlight.customer0.dev/api/ledger?ledger=cosm-ui-redesign-opus-r1">Firstlight verified</a> that our canvases stay pixel-exact, and <a href="https://scout.customer0.dev/r/cosm-ui.customer0.dev">Scout graded</a> this site A, 92 out of 100.</p></div>
      </div>
    </section>

    <section class="band steps" id="start">
      <div class="row">
        <h2>Put it on a page</h2>
        <div>
          <p>Save this as index.html and open it. There is nothing to install.</p>
          <div class="code"><pre id="starter" tabindex="0" aria-label="Starter page"><span class="hl-p">&lt;!doctype html&gt;</span>
<span class="hl-p">&lt;</span><span class="hl-tag">meta</span> <span class="hl-attr">charset</span><span class="hl-p">=</span><span class="hl-str">"utf-8"</span><span class="hl-p">&gt;</span>
<span class="hl-p">&lt;</span><span class="hl-tag">meta</span> <span class="hl-attr">name</span><span class="hl-p">=</span><span class="hl-str">"viewport"</span> <span class="hl-attr">content</span><span class="hl-p">=</span><span class="hl-str">"width=device-width"</span><span class="hl-p">&gt;</span>
<span class="hl-p">&lt;</span><span class="hl-tag">base</span> <span class="hl-attr">href</span><span class="hl-p">=</span><span class="hl-str">"https://cdn.jsdelivr.net/gh/acoyfellow/cosm-ui@5f17d10/public/"</span><span class="hl-p">&gt;</span>

<span class="hl-p">&lt;</span><span class="hl-tag">div</span> <span class="hl-attr">id</span><span class="hl-p">=</span><span class="hl-str">"surface"</span> <span class="hl-attr">data-height</span><span class="hl-p">=</span><span class="hl-str">"340"</span><span class="hl-p">&gt;</span>
  <span class="hl-p">&lt;</span><span class="hl-tag">canvas</span> <span class="hl-attr">id</span><span class="hl-p">=</span><span class="hl-str">"back"</span><span class="hl-p">&gt;&lt;/</span><span class="hl-tag">canvas</span><span class="hl-p">&gt;</span>
  <span class="hl-p">&lt;</span><span class="hl-tag">canvas</span> <span class="hl-attr">id</span><span class="hl-p">=</span><span class="hl-str">"labels"</span><span class="hl-p">&gt;&lt;/</span><span class="hl-tag">canvas</span><span class="hl-p">&gt;</span>
  <span class="hl-p">&lt;</span><span class="hl-tag">div</span> <span class="hl-attr">id</span><span class="hl-p">=</span><span class="hl-str">"access"</span><span class="hl-p">&gt;&lt;/</span><span class="hl-tag">div</span><span class="hl-p">&gt;</span>
<span class="hl-p">&lt;/</span><span class="hl-tag">div</span><span class="hl-p">&gt;</span>

<span class="hl-p">&lt;</span><span class="hl-tag">script</span> <span class="hl-attr">type</span><span class="hl-p">=</span><span class="hl-str">"module"</span> <span class="hl-attr">src</span><span class="hl-p">=</span><span class="hl-str">"host.js"</span><span class="hl-p">&gt;&lt;/</span><span class="hl-tag">script</span><span class="hl-p">&gt;</span>
<span class="hl-p">&lt;</span><span class="hl-tag">script</span><span class="hl-p">&gt;</span>
<span class="hl-kw">addEventListener</span>(<span class="hl-str">'cosm-press'</span>, e =&gt; console.log(e.detail.text))
<span class="hl-kw">addEventListener</span>(<span class="hl-str">'cosm-ready'</span>, () =&gt; <span class="hl-kw">cosm.load</span>(&#96;<span class="hl-attr">col</span>
  <span class="hl-attr">h</span> <span class="hl-str">"Deploy to production?"</span>
  <span class="hl-attr">t</span> <span class="hl-str">"3 files changed. All checks passed."</span>
  <span class="hl-attr">row</span>
    <span class="hl-attr">m</span> <span class="hl-str">"Risk"</span> <span class="hl-str">"Low"</span>
    <span class="hl-attr">m</span> <span class="hl-str">"Rollout"</span> <span class="hl-str">"10%"</span>
  <span class="hl-attr">tgl</span> <span class="hl-id">#notify</span> <span class="hl-str">"Tell me when it lands"</span> <span class="hl-kw">on</span>
  <span class="hl-attr">row</span>
    <span class="hl-attr">btn</span> <span class="hl-id">#approve</span> <span class="hl-str">"Approve"</span> <span class="hl-kw">primary</span>
    <span class="hl-attr">btn</span> <span class="hl-id">#stop</span> <span class="hl-str">"Stop"</span> <span class="hl-kw">danger</span>&#96;))
<span class="hl-p">&lt;/</span><span class="hl-tag">script</span><span class="hl-p">&gt;</span></pre><button type="button" class="link" data-copy="starter">Copy</button></div>
        </div>
      </div>
      <div class="row">
        <h2>Time it yourself</h2>
        <div>
          <p>This runs 5,000 swaps in Node and prints the median.</p>
          <div class="code"><pre id="bench" tabindex="0" aria-label="Benchmark commands"><span class="hl-kw">curl</span> <span class="hl-attr">-sO</span> <span class="hl-str">https://cosm-ui.customer0.dev/surface.wasm</span>
<span class="hl-kw">curl</span> <span class="hl-attr">-sO</span> <span class="hl-str">https://cosm-ui.customer0.dev/bench.mjs</span>
<span class="hl-kw">node</span> bench.mjs <span class="hl-str">surface.wasm</span></pre><button type="button" class="link" data-copy="bench">Copy</button></div>
        </div>
      </div>
      <div class="row">
        <h2>Go further</h2>
        <ul class="more">
          <li><a href="/3d/">Play the 3D demo</a><span>A small tunnel game drawn by the same engine.</span></li>
          <li><a href="/skill/SKILL.md">Give your agent the skill</a><span>Instructions for writing and running COSM.</span></li>
          <li><a href="/llms.txt">Read llms.txt</a><span>The whole project in one short text file.</span></li>
        </ul>
      </div>
    </section>
  </main>

  <footer>
    <p>COSM is the text format. <a href="https://cosm.customer0.dev/">cosm.computer</a> is the front door, <a href="https://cosmic.customer0.dev/">cosmic</a> shows it in AI chats, <a href="https://cloudterm.customer0.dev/">cloudterm</a> renders it inline in a terminal, and cosm-ui draws it with WebGPU, or Canvas 2D where there is none. Built by <a href="https://github.com/acoyfellow">@acoyfellow</a>.</p>
    <nav class="ring foot-ring" aria-label="COSM ecosystem">
      <a href="https://cosm.customer0.dev/">cosm</a>
      <a href="https://cosm-ui.customer0.dev/" aria-current="page">cosm-ui</a>
      <a href="https://cosmic.customer0.dev/">cosmic</a>
      <a href="https://cosmic.customer0.dev/browser">browser</a>
      <a href="https://cloudterm.customer0.dev/">cloudterm</a>
      <a href="https://prove.customer0.dev">prove</a>
      <a href="https://coey.dev/cosm">coey.dev/cosm</a>
      <a href="https://spore.customer0.dev/acoyfellow/cosm-ui">Spore</a>
      <a href="https://github.com/acoyfellow/cosm-ui">GitHub</a>
    </nav>
  </footer>
</div>

<script type="module">
const $ = id => document.getElementById(id), src = $('src'), said = $('said');
const SCREENS = [src.value, 'col\n  h "Invoice 1042"\n  t "Due on Friday. Nothing paid so far."\n  row\n    m "Amount" "$1,840"\n    m "Sent" "12 Dec"\n  tgl #remind "Remind them on Thursday"\n  row\n    btn #send "Send a reminder" primary\n    btn #paid "Mark as paid" secondary', 'col\n  h "Kitchen"\n  t "Two lights on. Front door locked."\n  row\n    m "Inside" "21 °C"\n    m "Outside" "4 °C"\n  tgl #lights "Lights" on\n  tgl #heat "Heating"\n  row\n    btn #away "Leave home" primary'];
let shown = src.value, at = 0, timer = 0, probe = null;

// Browsers round their clocks, so one swap cannot be timed alone. A second copy of the
// engine repeats this exact swap until enough time has passed, then takes the average.
function time(before, after) {
  const t0 = performance.now(); let n = 0, t;
  do { for (let i = 0; i < 40; i++, n++) { probe.load(n & 1 ? before : after); probe.step(); } t = performance.now() - t0; } while (t < 12);
  return { us: t / n * 1000, n };
}
function swap() {
  if (!globalThis.cosm || src.value === shown) return;
  const before = shown; shown = src.value;
  cosm.load(shown);
  if (!probe) return;
  const r = time(before, shown);
  said.textContent = 'Next frame ready in ' + r.us.toFixed(0) + ' µs on this device, averaged over ' + r.n.toLocaleString('en') + ' runs.';
}
src.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(swap, 60); });
$('next').onclick = () => { at = (at + 1) % SCREENS.length; src.value = SCREENS[at]; src.scrollTop = 0; swap(); };
addEventListener('cosm-press', e => { if (e.detail.text) said.textContent = 'Your page received: ' + e.detail.text; });

document.querySelectorAll('[data-copy]').forEach(b => {
  const label = b.textContent;
  b.onclick = async () => {
    const pre = $(b.dataset.copy); let ok = false;
    try { await navigator.clipboard.writeText(pre.textContent); ok = true; } catch {
      const r = document.createRange(); r.selectNodeContents(pre); getSelection().removeAllRanges(); getSelection().addRange(r);
      try { ok = document.execCommand('copy'); } catch {}
      if (ok) getSelection().removeAllRanges(); else pre.scrollIntoView({ block: 'center' });
    }
    b.textContent = ok ? 'Copied' : 'Selected, now press copy';
    setTimeout(() => { b.textContent = label; }, 1800);
  };
});

addEventListener('cosm-ready', async () => {
  cosm.load(shown);
  try {
    const [{ open }, wasm] = await Promise.all([import('/bench.mjs'), fetch('/surface.wasm').then(r => r.arrayBuffer())]);
    probe = open((await WebAssembly.instantiate(wasm, {})).instance, $('surface').clientWidth, $('surface').clientHeight);
  } catch { probe = null; }
});
import('/host.js').catch(() => { said.textContent = 'The live demo could not load. The starter page below still works.'; });
</script>
</body>
</html>
`;
