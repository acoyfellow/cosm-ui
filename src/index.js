import { TransfusionRoom } from './transfusion-room.js';
import { PAGE_HTML, FAVICON_SVG } from './page.js';
import { LLMS_TXT, SKILL_MD } from './llms.js';
export { TransfusionRoom };

const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' wss: https: https://cloudflareinsights.com; object-src 'none'; base-uri 'self'; frame-ancestors 'self'";
const HSTS = 'max-age=31536000; includeSubDomains; preload';

const MIME_OVERRIDE = {
  '.wasm': 'application/wasm',
  '.wgsl': 'text/plain; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/favicon.svg') {
      return new Response(FAVICON_SVG, {
        headers: {
          'content-type': 'image/svg+xml',
          'cache-control': 'public, max-age=3600',
          'strict-transport-security': HSTS,
        },
      });
    }

    if (url.pathname === '/llms.txt') {
      return new Response(null, {
        status: 301,
        headers: { location: 'https://cosmic.customer0.dev/llms.txt', 'cache-control': 'public, max-age=300', 'strict-transport-security': HSTS },
      });
    }

    if (url.pathname === '/skill/SKILL.md') {
      return new Response(null, {
        status: 301,
        headers: { location: 'https://cosmic.customer0.dev/skill.md', 'cache-control': 'public, max-age=300', 'strict-transport-security': HSTS },
      });
    }

    if (url.pathname === '/3d' || url.pathname === '/3d/') {
      const r = await env.ASSETS.fetch(new Request(new URL('/3d/', url), request));
      const h = new Headers(r.headers);
      h.set('content-security-policy', CSP);
      h.set('strict-transport-security', HSTS);
      h.set('x-content-type-options', 'nosniff');
      return new Response(r.body, { status: r.status, headers: h });
    }

    if (url.pathname === '/api/bench') {
      const t0 = Date.now();
      let wasmBytes = 0;
      if (env.ASSETS) {
        const r = await env.ASSETS.fetch(new Request(new URL('/surface.wasm', url.origin)));
        if (r.ok) wasmBytes = (await r.arrayBuffer()).byteLength;
      }
      const ms = Date.now() - t0;
      return Response.json(
        {
          ok: true,
          wasm_raw_bytes: wasmBytes,
          edge_ms: ms,
          note: `Cloudflare Worker loaded ${wasmBytes} B Blood Wasm from Assets in ${ms} ms`,
        },
        {
          headers: {
            'cache-control': 'no-store',
            'strict-transport-security': HSTS,
            'access-control-allow-origin': '*',
          },
        }
      );
    }

    if (url.pathname === '/ws' || url.pathname === '/state' || url.pathname === '/push') {
      const id = env.TRANSFUSION_ROOM.idFromName('global');
      const stub = env.TRANSFUSION_ROOM.get(id);
      const mapped = new URL(request.url);
      mapped.pathname = '/transfusion' + url.pathname;
      return stub.fetch(new Request(mapped.toString(), request));
    }

    if (url.pathname === '/' || url.pathname === '/index.html') {
      return new Response(null, {
        status: 301,
        headers: {
          location: 'https://cosmic.customer0.dev/components',
          'cache-control': 'public, max-age=300',
          'strict-transport-security': HSTS,
        },
      });
    }

    if (env.ASSETS) {
      const res = await env.ASSETS.fetch(request);
      if (res.status === 200) {
        const dot = url.pathname.lastIndexOf('.');
        const ext = dot >= 0 ? url.pathname.slice(dot) : '';
        if (MIME_OVERRIDE[ext]) {
          const h = new Headers(res.headers);
          h.set('content-type', MIME_OVERRIDE[ext]);
          h.set('strict-transport-security', HSTS);
          h.set('access-control-allow-origin', '*');
          return new Response(res.body, { status: res.status, headers: h });
        }
      }
      return res;
    }

    return new Response('Not Found', { status: 404 });
  },
};
