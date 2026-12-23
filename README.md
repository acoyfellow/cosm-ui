# cosm-ui

One compact `COSM` wire spec compiled with **Blood** to a zero-import WebAssembly core (`surface.wasm`) and native `wgpu` binaries.

Live Benchmark Lab: https://cosm-ui.customer0.dev

---

## Verified Numbers (Current Core)

| Target | Runtime | Footprint | Measured Result | Status |
| --- | --- | --- | --- | --- |
| **Browser** (Chromium, Linux x86_64) | Blood Wasm (`surface.wasm`, 0 imports) | `536 KB` raw / `212 KB` gz | `22 µs` median swap (`45,455/s`) | Verified live on `cosm-ui.customer0.dev` |
| **Bun v26.3** (Linux x86_64) | Blood Wasm (`surface.wasm`) | `212 KB` gz | `20.4 µs` median swap | Verified in sandbox |
| **Node v22** (Linux x86_64) | Blood Wasm (`surface.wasm`) | `212 KB` gz | `31.0 µs` median swap | Verified in sandbox |
| **Cloudflare Worker** (local `workerd`) | Blood Wasm (`surface.wasm`) | `212 KB` gz | `5,000` swaps in `230 ms` (`46 µs/swap`) | Verified in sandbox |
| **Linux Headless GPU** (`wgpu` + `lavapipe`) | Blood native ELF | `1.46 MB` ELF | Headless PNG render verified | Verified in sandbox |
| **macOS Metal** (Apple Silicon) | Blood native Mach-O | — | Not yet rebuilt/verified with current core | Pending Mac build & real window capture |
| **R36S Handheld** (RK3326, 640×480) | Target surface | — | Not yet measured on R36S hardware | Viewport simulated in Fun Bench |

> **Note on native video:** The previous `public/demo.mp4` was a headless webpage capture rather than a native Metal window capture and has been removed until a real native capture of the current core is recorded and frame-verified.

---

## Quickstart

### Run the 1-line CLI benchmark against the live Blood Wasm core

```bash
curl -sL https://cosm-ui.customer0.dev/surface.wasm -o /tmp/surface.wasm && \
curl -sL https://cosm-ui.customer0.dev/bench.mjs -o /tmp/bench.mjs && \
node /tmp/bench.mjs /tmp/surface.wasm
```

Works in **Node**, **Bun**, or **Deno** (`deno run --allow-read /tmp/bench.mjs /tmp/surface.wasm`).

### Architecture

```text
COSM wire text (col / row / h / t / m / badge / div / tgl / btn)
   ├──▶ Blood Wasm (surface.wasm, 0 imports)
   │      ├── Browser (WebGPU / Canvas 2D) on cosm-ui.customer0.dev
   │      ├── Cloudflare Worker + Durable Object (/ws, /state, /push, /api/bench)
   │      └── CLI (Node / Bun / Deno)
   └──▶ Blood Native (ui.app + wgpu: Linux Vulkan verified; macOS Metal pending rebuild)
```

---

## License

MIT · [cosmic](https://github.com/acoyfellow/cosmic)
