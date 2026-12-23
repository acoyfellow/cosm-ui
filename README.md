# cosm-ui

One compact `COSM` wire spec compiled with **Blood** to a zero-import WebAssembly core (`surface.wasm`) and native `wgpu` binaries.

Live Benchmark Lab: https://cosm-ui.customer0.dev

---

## Measured Numbers (Current Core)

Swap medians are machine-specific (sandbox baselines below were measured on **Linux x86_64, AMD EPYC 9965, 4 vCPU**; expect different medians on other CPUs).

| Target | Runtime | Footprint | Measured Result | Status |
| --- | --- | --- | --- | --- |
| **Browser** (headless Chromium, AMD EPYC 9965 Linux x86_64) | Blood Wasm (`surface.wasm`, 0 imports) | `536 KB` raw / `212 KB` gz | `22 µs` median swap (`45,455/s`) | Verified live on `cosm-ui.customer0.dev` |
| **Bun** (AMD EPYC 9965 Linux x86_64) | Blood Wasm (`surface.wasm`) | `212 KB` gz | `20.6 µs` median swap (`5,000` swaps) | Verified in sandbox |
| **Node v22** (AMD EPYC 9965 Linux x86_64) | Blood Wasm (`surface.wasm`) | `212 KB` gz | `33.4 µs` median swap (`5,000` swaps) | Verified in sandbox |
| **Cloudflare Worker** (local `workerd`, AMD EPYC 9965 Linux x86_64) | Blood Wasm (`surface.wasm`) | `212 KB` gz | `5,000` swaps in `230 ms` (`46 µs/swap`) | Verified in sandbox |
| **Linux Headless GPU** (`wgpu` + `lavapipe`, AMD EPYC 9965 Linux x86_64) | Blood native ELF | `1.46 MB` ELF | Headless PNG render verified | Verified in sandbox |
| **macOS Metal** (Apple M4 Pro, arm64) | Blood native Mach-O | `1.51 MB` (`1,587,163 B`) | `5,000` frames + SHA-256 in `14.16 ms` median (`2.83 µs/frame`); `5,000` patch offers in `13.96 ms` (`2.79 µs`); `7/7` Blood tests | Verified (M4 Pro) |
| **R36S Handheld** (RK3326, 640×480) | Target surface | — | Not yet measured on R36S hardware with this core | 640×480 viewport simulated in Fun Bench |

> **Note on native video:** The previous `public/demo.mp4` was a headless webpage capture rather than a native Metal window capture and has been removed until a real native capture of the current core is recorded and frame-verified.

---

## Quickstart

### Run the CLI benchmark against the Blood Wasm core (Node or Bun)

```bash
curl -sL https://cosm-ui.customer0.dev/surface.wasm -o /tmp/surface.wasm && \
curl -sL https://cosm-ui.customer0.dev/bench.mjs -o /tmp/bench.mjs && \
node /tmp/bench.mjs /tmp/surface.wasm
```

Or with Bun:

```bash
bun /tmp/bench.mjs /tmp/surface.wasm
```

### Architecture

```text
COSM wire text (col / row / h / t / m / badge / div / tgl / btn)
   ├──▶ Blood Wasm (surface.wasm, 0 imports)
   │      ├── Browser (WebGPU / Canvas 2D) on cosm-ui.customer0.dev
   │      ├── Cloudflare Worker + Durable Object (/ws, /state, /push, /api/bench)
   │      └── CLI (Node / Bun)
   └──▶ Blood Native (ui.app + wgpu: Linux Vulkan verified; macOS Metal pending rebuild)
```

---

## License

MIT · [cosmic](https://github.com/acoyfellow/cosmic)
