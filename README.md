# cosm-ui

**One compact `COSM` wire spec. Hot-swapping live across browsers and a `1.4 MB` native macOS Metal GPU binary.**

Zero Electron. Zero Chromium. Zero WebView.

https://cosm-ui.customer0.dev

---

## Live Native Metal Hot-Swap

https://cosm-ui.customer0.dev/demo.mp4

> Real screen capture of `/tmp/cosm-native-ui` (`1.4 MB` Mach-O ARM64 binary compiled with Blood `v0.0.19` + Metal/wgpu) hot-swapping live from `/tmp/live.cosm`.

---

## Verified Numbers

| Metric | Measured |
| --- | --- |
| Native macOS Metal binary | **`1.4 MB`** Mach-O ARM64 (`blood build --release`) |
| Hot-swap WASM patch size | **`315 B` gzip** (`357 B` raw, p50) |
| Live swap smoothness | **`0` dropped frames** across `1,000` live swaps |
| Cross-runtime parity | **`0 / 30,000`** mismatches (Node + Chrome + native Blood) |
| Broken patch fail-stop | **`40,015 / 40,015`** rejected before swap |

---

## Quickstart

### 1. Build & launch the `1.4 MB` native Metal window (macOS)

```bash
git clone https://github.com/acoyfellow/cosm-ui.git
cd cosm-ui/blood
blood build --release -o /tmp/cosm-native-ui
/tmp/cosm-native-ui &
```

### 2. Sync live edits from `cosm-ui.customer0.dev` (phone or desktop)

```bash
node sync-native.mjs
```

Open **[cosm-ui.customer0.dev](https://cosm-ui.customer0.dev)**, edit the `COSM` source or tap a preset, and watch the native Metal window on your Mac hot-swap over the Cloudflare Durable Object WebSocket.

---

## Architecture

```text
COSM wire text (e.g. col / h / m / b)
   ├──▶ Cloudflare Worker + Durable Object (cosm-ui.customer0.dev)
   │      ├── WebSocket Hibernation broadcast (/ws, /state, /push)
   │      └── Live browser preview
   └──▶ sync-native.mjs ──▶ /tmp/live.cosm ──▶ cosm-native-ui (1.4 MB Blood + Metal)
```

---

## License

MIT · [cosmic](https://github.com/acoyfellow/cosmic)
