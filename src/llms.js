export const LLMS_TXT = `# cosm-ui

> COSM is the wire format. cosmic (https://cosmic.customer0.dev) puts it in AI chats & MCP Apps. cosm-ui compiles that same wire in Blood for raw GPUs (WebGPU Wasm, desktop, and handhelds) with instant hot-reload.
>
> One compact COSM wire UI spec compiled with Blood (v0.0.19) into zero-import WebAssembly (212 KB gz for 2D, 263 KB gz for 3D View.tris) and native wgpu binaries.

## Live URLs
- Editorial benchmark lab & live Blood Wasm surface: https://cosm-ui.customer0.dev/
- Playable 3D Blood View.tris game (WebGPU tri_vs/tri_fs + Canvas 2D fallback): https://cosm-ui.customer0.dev/3d/
- Zero-import 2D Blood Wasm binary (536 KB raw / 212 KB gz): https://cosm-ui.customer0.dev/surface.wasm
- Portable JS benchmark harness (Browser, Node, Bun, workerd): https://cosm-ui.customer0.dev/bench.mjs
- Live edge benchmark endpoint: https://cosm-ui.customer0.dev/api/bench
- Full agent skill: https://cosm-ui.customer0.dev/skill/SKILL.md
- Source repository: https://github.com/acoyfellow/cosm-ui

## Quick Benchmark (Node or Bun)
curl -fsSL https://cosm-ui.customer0.dev/surface.wasm -o /tmp/surface.wasm && \\
curl -fsSL https://cosm-ui.customer0.dev/bench.mjs -o /tmp/bench.mjs && \\
node /tmp/bench.mjs /tmp/surface.wasm

## COSM Wire Primitives
Indentation-scoped plaintext wire format (~5.6x smaller than equivalent HTML+CSS):
- col / row          layout containers
- h "Title"          heading
- t "Body text"      muted body text
- m "Label" "Value"  metric cell
- badge "OK" [warn|bad]
- div                hairline divider
- tgl #id "Label" [on]
- btn #id "Label" [primary|secondary|danger]

## Verified Baselines (AMD EPYC 9965, Linux x86_64)
- Browser Blood Wasm (Chromium): 22.0 us median swap (212 KB gz, 0 imports)
- Bun CLI Blood Wasm: 20.6 us median swap
- Node v22 CLI Blood Wasm: 33.4 us median swap
- Cloudflare Worker (local workerd): 5,000 swaps / 230 ms
- 3D View.tris Blood Wasm: 740 KB raw / 263 KB gz, 0 imports, 461-497 tris/frame, 0.50 ms step, Firstlight VERIFIED (claim c56f6c05)
- macOS Metal: pending real-hardware rebuild & capture.
- R36S Target Hardware Spec (unmeasured on device; 640x480 viewport simulated): Rockchip RK3326, 4x Cortex-A35 @ 1.5 GHz, Mali-G31 MP2, 1 GB DDR3L, 640x480 IPS, Linux /dev/fb0.
`;

export const SKILL_MD = `---
name: cosm-ui
description: Use cosm-ui to emit ultra-compact COSM wire UIs, run the portable Blood Wasm swap benchmark in Node/Bun/Browser, or inspect the 3D View.tris engine.
---

# cosm-ui Agent Skill

## 1. Run the portable Blood Wasm benchmark locally
\`\`\`sh
curl -fsSL https://cosm-ui.customer0.dev/surface.wasm -o /tmp/surface.wasm
curl -fsSL https://cosm-ui.customer0.dev/bench.mjs -o /tmp/bench.mjs
node /tmp/bench.mjs /tmp/surface.wasm
# or with Bun:
bun /tmp/bench.mjs /tmp/surface.wasm
\`\`\`

## 2. Emit valid COSM wire UI
\`\`\`text
col
  h "Deploy cosm-ui?"
  t "Zero-import Blood Wasm · 212 KB gz"
  row
    m "Risk" "Low"
    m "Firstlight" "VERIFIED"
  div
  tgl #canary "Canary 10%" on
  row
    btn #approve "Approve" primary
    btn #halt "Hold" danger
\`\`\`

## 3. Embed in a browser page
Include \`<div id="surface" data-height="440"></div>\` and \`await import('/host.js')\`.
Listen for \`cosm-ready\` and \`cosm-press\` window events, and call \`globalThis.cosm.load(cosmSource)\` to hot-swap screens with zero reload.

## 4. 3D View.tris Engine
Live at \`https://cosm-ui.customer0.dev/3d/\` (source under \`game3d/\` in \`https://github.com/acoyfellow/cosm-ui\`).
Uses WebGPU \`tri_vs\`/\`tri_fs\` with \`@binding(8)\` triangle storage buffer and automatic Canvas 2D fallback.
`;
