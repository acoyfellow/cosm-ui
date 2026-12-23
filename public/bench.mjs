// Runs in Node, Bun, a browser or a Worker. No dependencies.
export function open(instance, width = 620, height = 440) {
  const e = instance.exports, enc = new TextEncoder(), dec = new TextDecoder()
  e.__wasm_call_ctors?.()
  const h = e.open_surface(width, height, 1), hdr = e.blood_alloc(128, 16) >>> 0
  const cap = 65536, buf = e.blood_alloc(cap, 16) >>> 0
  let now = 0n
  const mem = (p, n) => new Uint8Array(e.memory.buffer, p, n)
  const step = (kind = 0, mods = 0, a = 0, b = 0) => { now += 16_000_000n; if (!e.step_surface(h, now, kind, mods, a, b, hdr, 32)) throw Error('frame rejected'); return new Uint32Array(e.memory.buffer, hdr, 32) }
  const load = s => { const { written } = enc.encodeInto(s, mem(buf, cap)); return e.load_cosm(h, buf, written) }
  const event = () => { const r = e.read_event(h, buf, cap); return { seq: Number(r >> 32n), text: dec.decode(mem(buf, Number(r & 0xffffffffn))) } }
  const text = () => dec.decode(mem(buf, e.read_surface_text(h, buf, cap) >>> 0))
  return { step, load, event, text, e }
}
export function bench(app, n = 5000) {
  const a = 'col\n  h "Deploy?"\n  row\n    m "Risk" "Low"\n    m "Cost" "$4"\n  row\n    btn #approve "Approve" primary\n    btn #stop "Stop" danger'
  const b = a.replace('Low', 'High').replace('Deploy?', 'Roll back?')
  for (let i = 0; i < 500; i++) { app.load(i & 1 ? a : b); app.step() }
  const batch = 50, t = []
  for (let i = 0; i < n; i += batch) { const t0 = performance.now(); for (let j = 0; j < batch; j++) { app.load(j & 1 ? a : b); app.step() } t.push((performance.now() - t0) / batch) }
  t.sort((x, y) => x - y)
  return { swaps: n, median_us: +(t[t.length >> 1] * 1000).toFixed(1), p99_batch_us: +(t[Math.floor(t.length * .99)] * 1000).toFixed(1) }
}

// CLI entrypoint (ignored when imported in browser / Cloudflare Worker)
if (typeof process !== 'undefined' && process.argv?.[1] && typeof window === 'undefined') {
  const entry = new URL(import.meta.url).pathname
  if (process.argv[1] === entry || process.argv[1].endsWith('/bench.mjs') || process.argv[1] === 'bench.mjs') {
    const { readFile } = await import('node:fs/promises')
    const wasmPath = process.argv[2] || new URL('./surface.wasm', import.meta.url)
    const { instance } = await WebAssembly.instantiate(await readFile(wasmPath), {})
    console.log(JSON.stringify(bench(open(instance)), null, 2))
  }
}
