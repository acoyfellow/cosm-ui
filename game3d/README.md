# cosm-ui · Blood 3D (`View.tris`)

Playable 3D Wormhole Run written in pure Blood (`core/wormhole.blood`) emitting triangles via `ui.View.tris` (no 128-triangle `ui.canvas.Ctx` cap).

- `core/wormhole.blood` — shared 3D tunnel + rotating obstacles + plasma bolts + banking ship + collision/game-over/restart + autopilot + HUD
- `web/frame.blood` — `wasm32-unknown-unknown` cdylib (`surface.wasm`, 0 imports)
- `native/main.blood` — Linux/macOS native `ui.app` (`--shot out.png` headless Vulkan/Metal render)
- `host/render.js` — adds `drawTris2d` (64-byte `TriInst` with linear→sRGB `f16x4` color transfer) to Blood's browser Canvas 2D renderer
