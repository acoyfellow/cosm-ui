#!/usr/bin/env node
// Bridges live COSM edits from https://cosm-ui.customer0.dev to /tmp/live.cosm
// so the 1.4 MB native macOS Metal window hot-swaps in real time.
import fs from 'node:fs';

const BASE = (process.env.COSM_UI_URL || 'https://cosm-ui.customer0.dev').replace(/\/$/, '');
const OUT = process.env.COSM_LIVE_FILE || '/tmp/live.cosm';
const WS_URL = BASE.replace(/^http/, 'ws') + '/ws';

async function syncOnce() {
  try {
    const r = await fetch(BASE + '/state');
    const j = await r.json();
    if (j?.cosm) {
      fs.writeFileSync(OUT, j.cosm, 'utf8');
      console.log(`[cosm-ui] synced rev ${j.rev || 1} -> ${OUT}`);
    }
  } catch (e) {
    console.error('[cosm-ui] initial sync failed:', e.message);
  }
}

function connect() {
  const ws = new WebSocket(WS_URL);
  ws.addEventListener('open', () => console.log(`[cosm-ui] connected ${WS_URL} -> ${OUT}`));
  ws.addEventListener('message', (ev) => {
    try {
      const msg = JSON.parse(String(ev.data));
      if (msg?.cosm) {
        fs.writeFileSync(OUT, msg.cosm, 'utf8');
        console.log(`[cosm-ui] hot-swapped rev ${msg.rev || '?'} (${msg.cosm.length} B)`);
      }
    } catch {}
  });
  ws.addEventListener('close', () => setTimeout(connect, 1500));
  ws.addEventListener('error', () => ws.close());
}

await syncOnce();
connect();
