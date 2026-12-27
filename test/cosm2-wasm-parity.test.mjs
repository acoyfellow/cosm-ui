import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { openWindow, normalizeCosm } from '../public/window.js'
import { open as openBench, bench } from '../public/bench.mjs'

const WASM_PATH = new URL('../public/surface.wasm', import.meta.url)
const COSM2_PATH = new URL('../public/cosm2.js', import.meta.url)
const wasmBytes = await readFile(WASM_PATH)

async function renderFrame(src, { raw = false } = {}) {
  if (raw) {
    const { instance } = await WebAssembly.instantiate(wasmBytes, {})
    const app = openBench(instance, 620, 440)
    app.load(src)
    const hdr = app.step()
    return { quads: hdr[2], runs: hdr[5], controls: hdr[11], text: app.text() }
  }
  const win = await openWindow(wasmBytes, 620, 440, false)
  try {
    assert.equal(win.load(src), true, 'surface.wasm load_cosm returned true')
    const f = win.step(16)
    return {
      quadCount: f.count,
      quadsHex: Buffer.from(f.quads).toString('hex'),
      runs: f.runs.map(r => ({ text: r.text, x: Math.round(r.x), y: Math.round(r.y) })),
      controls: f.controls.map(c => ({
        role: c.role,
        flags: c.flags,
        name: c.name,
        rect: Array.from(c.rect).map(Math.round),
      })),
    }
  } finally {
    win.close()
  }
}

async function assertWasmParity(label, shortSrc, expandedSrc) {
  const [a, b] = await Promise.all([renderFrame(shortSrc), renderFrame(expandedSrc)])
  assert.ok(a.runs.length > 0, `${label}: rendered non-empty runs`)
  assert.equal(a.quadCount, b.quadCount, `${label}: quadCount matches`)
  assert.deepEqual(a.runs, b.runs, `${label}: text runs & layout positions match`)
  assert.deepEqual(a.controls, b.controls, `${label}: controls (role, flags, name, rect) match`)
  assert.equal(a.quadsHex, b.quadsHex, `${label}: bit-for-bit quad buffer matches`)
}

const APPROVAL_HUD_203 =
  'c[r[h "Deploy cosm-ui v0.4.2 to prod?";m Env prod];t "412 tests pass. Nothing here is live.";r[m Risk Low;m "Wasm gz" "212 KB"];g #notify "Tell me when it lands" 1;r[b #approve Approve p;b #stop Stop d]]'

const APPROVAL_HUD_EXPANDED = `col
  row
    h "Deploy cosm-ui v0.4.2 to prod?"
    m "Env" "prod"
  t "412 tests pass. Nothing here is live."
  row
    m "Risk" "Low"
    m "Wasm gz" "212 KB"
  tgl #notify "Tell me when it lands" on
  row
    btn #approve "Approve" primary
    btn #stop "Stop" danger`

test('byte budget: public/cosm2.js is <= 1,800 B raw with zero dependencies', async () => {
  const raw = await readFile(COSM2_PATH)
  assert.ok(raw.byteLength <= 1800, `expected <= 1800 B, got ${raw.byteLength} B`)
  assert.ok(!/^\s*import\s/m.test(raw.toString('utf8')), 'zero external or internal imports')
})

test('pre-fix proof: raw surface.wasm silently drops COSM/2 short-spelling without normalizer', async () => {
  assert.equal(Buffer.byteLength(APPROVAL_HUD_203, 'utf8'), 203)
  const raw = await renderFrame(APPROVAL_HUD_203, { raw: true })
  assert.equal(raw.runs, 0, 'raw surface.wasm drops all text runs on COSM/2 short-spelling')
  assert.equal(raw.controls, 0, 'raw surface.wasm drops all controls on COSM/2 short-spelling')
  assert.equal(raw.text, '', 'raw surface.wasm emits empty surface text')
})

test('differential parity on real surface.wasm: canonical 203 B COSM/2 Approval HUD', async () => {
  await assertWasmParity('203 B Approval HUD', APPROVAL_HUD_203, APPROVAL_HUD_EXPANDED)
  const frame = await renderFrame(APPROVAL_HUD_203)
  assert.equal(frame.controls.length, 3)
  assert.deepEqual(
    frame.controls.map(c => [c.role, c.flags, c.name]),
    [
      [9, 1, 'Tell me when it lands'],
      [7, 0, 'Approve'],
      [7, 0, 'Stop'],
    ],
  )
})

test('differential parity on real surface.wasm: cosmic emitters (firstlight, scout, assay, spore)', async () => {
  await assertWasmParity(
    'emitFirstlight',
    'c[h "Firstlight VERIFIED";r[m Verdict VERIFIED;m Defects 3/3;m Claim c56f6c05;m SHA abcdef123456]]',
    `col
  h "Firstlight VERIFIED"
  row
    m "Verdict" "VERIFIED"
    m "Defects" "3/3"
    m "Claim" "c56f6c05"
    m "SHA" "abcdef123456"`,
  )

  await assertWasmParity(
    'emitScout',
    'c[h "Scout A (98)";r[m Grade A;m Score 98;m URL cosm-ui.customer0.dev];t "0 errors; clean CSP"]',
    `col
  h "Scout A (98)"
  row
    m "Grade" "A"
    m "Score" "98"
    m "URL" "cosm-ui.customer0.dev"
  t "0 errors; clean CSP"`,
  )

  await assertWasmParity(
    'emitAssay',
    'c[h "Assay PASS";r[m Winner neon;m Pass 12/12;m Chain 9f8e7d6c5b4a]]',
    `col
  h "Assay PASS"
  row
    m "Winner" "neon"
    m "Pass" "12/12"
    m "Chain" "9f8e7d6c5b4a"`,
  )

  await assertWasmParity(
    'emitSpore',
    'c[h "Spore r42";r[m Rev r42;m Checkpoint cp_1;m Smoke 200;m Egress zero-egress]]',
    `col
  h "Spore r42"
  row
    m "Rev" "r42"
    m "Checkpoint" "cp_1"
    m "Smoke" "200"
    m "Egress" "zero-egress"`,
  )
})

test('differential parity on real surface.wasm: my-ax & cloudterm payloads (w, #id, g 0/1, b p/d/s/g)', async () => {
  await assertWasmParity(
    'my-ax tile',
    'c[h exec;r[m #state state ok;m #call call 1a2b3c]]',
    `col
  h "exec"
  row
    m #state "state" "ok"
    m #call "call" "1a2b3c"`,
  )

  await assertWasmParity(
    'cloudterm win + variants + toggle off',
    'w "cloudterm" 640x480[h "Session Ready";r[m PTY live;m FPS 60];g #bell "Bell" 0;r[b #rec Reconnect p;b #sec Inspect s;b #gho Logs g;b #kill Kill d]]',
    `win "cloudterm" 640x480
  h "Session Ready"
  row
    m "PTY" "live"
    m "FPS" "60"
  tgl #bell "Bell" off
  row
    btn #rec "Reconnect" primary
    btn #sec "Inspect" secondary
    btn #gho "Logs" ghost
    btn #kill "Kill" danger`,
  )
})

test('differential parity on real surface.wasm: short-line form, multiline brackets, and mixed syntax', async () => {
  await assertWasmParity(
    'short-line form',
    `c
  h "Deploy?"
  r
    m Risk Low
    m Cost $4
  g #n "Notify" 1
  r
    b #ok Approve p
    b #no Stop d`,
    `col
  h "Deploy?"
  row
    m "Risk" "Low"
    m "Cost" "$4"
  tgl #n "Notify" on
  row
    btn #ok "Approve" primary
    btn #no "Stop" danger`,
  )

  await assertWasmParity(
    'multiline brackets',
    `c[
  h "Multiline"
  r[
    m A 1
    m B 2
  ]
  g #n "Notify" 1
]`,
    `col
  h "Multiline"
  row
    m "A" "1"
    m "B" "2"
  tgl #n "Notify" on`,
  )

  await assertWasmParity(
    'mixed indentation + inline brackets',
    `col
  h "Mixed"
  r[m Risk Low;m Cost $4]
  row
    b #ok OK p`,
    `col
  h "Mixed"
  row
    m "Risk" "Low"
    m "Cost" "$4"
  row
    btn #ok "OK" primary`,
  )
})

test('edge cases: line-based COSM untouched, quoted delimiters, label collisions, prototype keys', async () => {
  const lineBased = `col
  h "Deploy cosm-ui?"
  t "Zero-import Blood Wasm · 212 KB gz"
  row
    m "Risk" "Low"
    m "Firstlight" "VERIFIED"
  div
  badge "OK" warn
  tgl #canary "Canary 10%" on
  row
    btn #approve "Approve" primary
    btn #halt "Hold" danger`
  assert.equal(normalizeCosm(lineBased), lineBased, 'standard line-based COSM returned untouched')

  const scene4d = 'scene4d #hyper mode=julia4d xw=0.55 yw=0.30 zw=0.20 slice=0.00 breath=0.00 color=#f38020'
  assert.equal(normalizeCosm(scene4d), scene4d, 'scene4d line returned untouched')

  // Quoted strings containing [, ], ;, \"
  const quotedDelims = 'col\n  h "Build [v2]; status: \\"ok\\""\n  t "Done"'
  assert.equal(normalizeCosm(quotedDelims), quotedDelims, 'quoted brackets/semicolons preserved')
  await assertWasmParity('quoted delimiters in bracketed COSM/2', 'c[h "Build [v2]; status: \\"ok\\"";t "Done"]', quotedDelims)

  // Label collision safety: b #go p (label is "p", no variant) and g #flag 1 0 (label is "1", state is "0")
  assert.equal(normalizeCosm('b #go p'), 'btn #go p')
  assert.equal(normalizeCosm('g #flag 1 0'), 'tgl #flag 1 off')

  // Prototype keys do not collide with null-prototype maps
  assert.equal(normalizeCosm('c[toString "ok";b #x "X" constructor]'), 'col\n  toString "ok"\n  btn #x "X" constructor')
})

test('Opus 5.6 Fix #1 (486-byte Blood DoS): deep/unclosed brackets do not crash or kill surface.wasm', async () => {
  const dos486 = 'c['.repeat(243)
  assert.equal(dos486.length, 486)
  const dosClosed243 = 'c['.repeat(243) + 't x' + ']'.repeat(243)
  const overCap17 = 'c['.repeat(17) + 't x' + ']'.repeat(17)
  const atCap16 = 'c['.repeat(16) + 't x' + ']'.repeat(16)
  const unclosed1 = 'c[h "ok"'

  assert.equal(normalizeCosm(dos486), dos486, 'depth > 16 unclosed returns source unchanged')
  assert.equal(normalizeCosm(dosClosed243), dosClosed243, 'depth 243 closed returns source unchanged')
  assert.equal(normalizeCosm(overCap17), overCap17, 'depth 17 > 16 returns source unchanged')
  assert.equal(normalizeCosm(unclosed1), unclosed1, 'unclosed bracket returns source unchanged')

  const win = await openWindow(wasmBytes, 620, 440, false)
  try {
    // Feed 486-byte unclosed DoS, 243-deep closed DoS, and unclosed bracket into the SAME live surface
    for (const payload of [dos486, dosClosed243, overCap17, unclosed1]) {
      win.load(payload)
      win.step(16)
      assert.equal(win.dead, false, 'surface remains alive after adversarial payload')
    }
    // Depth 16 (at cap) still renders validly
    assert.equal(win.load(atCap16), true)
    const f16 = win.step(32)
    assert.equal(win.dead, false)
    assert.ok(f16.runs.some(r => r.text === 'x'), 'depth 16 renders text x cleanly')

    // Subsequent valid 203 B Approval HUD renders cleanly on the SAME surface
    assert.equal(win.load(APPROVAL_HUD_203), true)
    const fOk = win.step(48)
    assert.equal(win.dead, false)
    assert.equal(fOk.controls.length, 3, 'subsequent valid COSM frame renders all 3 controls')
    assert.ok(fOk.runs.some(r => r.text.includes('Deploy cosm-ui')), 'subsequent valid frame renders heading')
  } finally {
    win.close()
  }
})

test('Opus 5.6 Fix #2 (Quadratic expansion): strictly O(n) linear time on deep/wide adversarial inputs', () => {
  const nested500 = 'c['.repeat(500) + ']'.repeat(500)
  const t0 = performance.now()
  const out500 = normalizeCosm(nested500)
  const dt500 = performance.now() - t0
  assert.equal(out500, nested500)
  assert.ok(dt500 < 5, `expected 'c['.repeat(500)+']'.repeat(500) in < 5 ms, took ${dt500.toFixed(2)} ms`)

  const dos80k = 'c['.repeat(40000)
  const t1 = performance.now()
  const out80k = normalizeCosm(dos80k)
  const dt80k = performance.now() - t1
  assert.equal(out80k, dos80k)
  assert.ok(dt80k < 10, `expected 80 KB unclosed 'c[' in < 10 ms, took ${dt80k.toFixed(2)} ms`)

  const wideIndent = ' '.repeat(10000) + 'c[' + 't x;'.repeat(5000) + ']'
  const t2 = performance.now()
  const outWide = normalizeCosm(wideIndent)
  const dtWide = performance.now() - t2
  assert.equal(outWide, wideIndent)
  assert.ok(dtWide < 20, `expected wide-indent adversarial input in < 20 ms, took ${dtWide.toFixed(2)} ms`)

  const brackets50k = '['.repeat(50000)
  const t3 = performance.now()
  normalizeCosm(brackets50k)
  const dt3 = performance.now() - t3
  assert.ok(dt3 < 20, `expected 50k '[' in < 20 ms, took ${dt3.toFixed(2)} ms`)

  const redosTgl = 'tgl a' + ' 1'.repeat(20000) + 'x'
  const t4 = performance.now()
  normalizeCosm(redosTgl)
  const dt4 = performance.now() - t4
  assert.ok(dt4 < 20, `expected FAST regex on 40k tgl line in < 20 ms, took ${dt4.toFixed(2)} ms`)
})

test('Opus 5.6 Fix #3 (Expanded COSM regression): unquoted ; and [] in line-mode COSM pass through untouched', async () => {
  const semiText = 'col\n  t a;b\n  t c'
  assert.equal(normalizeCosm(semiText), semiText, 'unquoted t a;b untouched')
  const fSemi = await renderFrame(semiText)
  assert.deepEqual(fSemi.runs.map(r => r.text), ['a;b', 'c'], 'renders literal a;b and c')
  assert.equal(fSemi.controls.length, 0, 'no phantom button b')

  const semiMetric = 'col\n  m Env a;b'
  assert.equal(normalizeCosm(semiMetric), semiMetric, 'unquoted m Env a;b untouched')
  const fMetric = await renderFrame(semiMetric)
  assert.ok(fMetric.runs.some(r => r.text === 'a;b'), 'renders literal metric value a;b')
  assert.equal(fMetric.controls.length, 0, 'no phantom button b')

  const bracketHeading = 'col\n  h Build [b]'
  assert.equal(normalizeCosm(bracketHeading), bracketHeading, 'unquoted h Build [b] untouched')
  const fHeading = await renderFrame(bracketHeading)
  assert.deepEqual(fHeading.runs.map(r => r.text), ['Build'], 'matches raw Blood heading (ignores trailing [b], no phantom button)')
  assert.equal(fHeading.controls.length, 0, 'no phantom button b')

  // Mixed line-mode: unquoted ; coexisting with short-line button
  const mixedSemi = 'col\n  t a;b\n  b #ok OK p'
  assert.equal(normalizeCosm(mixedSemi), 'col\n  t a;b\n  btn #ok OK primary')
  const fMixed = await renderFrame(mixedSemi)
  assert.ok(fMixed.runs.some(r => r.text === 'a;b'), 'mixed line-mode preserves literal a;b')
  assert.equal(fMixed.controls.length, 1, 'only real button OK rendered, no phantom button b')
  assert.equal(fMixed.controls[0].name, 'OK')
})

test('existing bench.mjs smoke check still passes against real surface.wasm', async () => {
  const { instance } = await WebAssembly.instantiate(wasmBytes, {})
  const res = bench(openBench(instance), 200)
  assert.equal(res.swaps, 200)
  assert.ok(res.median_us > 0 && Number.isFinite(res.median_us))
})
