// Cloudflare Worker: liefert die statische Astro-Seite (dist) aus, nimmt das Kontaktformular an
// und führt eine cookielose, datensparsame Besucherstatistik (worker/stats.js).
import { handleAnfrage } from './anfrage.js';
import { recordHit } from './stats.js';

const SEC = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'X-Frame-Options': 'SAMEORIGIN',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
};
// Sicherheits-Header immer setzen (falls _headers bei Worker-Antworten nicht greift)
function withHeaders(res) {
  const r = new Response(res.body, res);
  for (const [k, v] of Object.entries(SEC)) if (!r.headers.has(k)) r.headers.set(k, v);
  return r;
}

// Safari (iPhone, Mac) spielt Videos nur ab, wenn der Server Teilabrufe (Range) beantwortet.
async function serveVideo(request, env) {
  const full = await env.ASSETS.fetch(new Request(request.url, { method: 'GET' }));
  if (full.status !== 200) return withHeaders(full);
  const headers = new Headers(full.headers);
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Cache-Control', 'public, max-age=604800');
  const m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '');
  if (!m || (!m[1] && !m[2])) return withHeaders(new Response(request.method === 'HEAD' ? null : full.body, { status: 200, headers }));
  const buf = await full.arrayBuffer();
  const size = buf.byteLength;
  const from = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const to = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (from > to || from >= size) return withHeaders(new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } }));
  headers.set('Content-Range', `bytes ${from}-${to}/${size}`);
  headers.set('Content-Length', String(to - from + 1));
  return withHeaders(new Response(request.method === 'HEAD' ? null : buf.slice(from, to + 1), { status: 206, headers }));
}

const isPage = (p) => p.endsWith('/') || !/\.[a-z0-9]{1,5}$/i.test(p) || p.endsWith('.html');

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname === 'www.benulmer-webdesign.de') {
      url.hostname = 'benulmer-webdesign.de';
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === '/api/anfrage') {
      if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      return handleAnfrage(request, env);
    }
    // Eigene Besuche ausschließen: einmal /?intern=1 aufrufen (setzt Merker), /?intern=0 hebt ihn auf.
    if (url.searchParams.has('intern')) {
      const on = url.searchParams.get('intern') !== '0';
      return new Response(on ? 'Eigene Besuche werden ab jetzt nicht mehr gezählt.' : 'Besuche werden wieder gezählt.', {
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          'set-cookie': `bu_intern=1; Path=/; Max-Age=${on ? 31536000 : 0}; Secure; HttpOnly; SameSite=Lax`,
          'cache-control': 'no-store',
        },
      });
    }
    if (url.pathname.endsWith('.mp4') && (request.method === 'GET' || request.method === 'HEAD')) return serveVideo(request, env);
    const res = withHeaders(await env.ASSETS.fetch(request));
    const intern = /(?:^|;\s*)bu_intern=1/.test(request.headers.get('cookie') || '');
    if (request.method === 'GET' && res.status === 200 && isPage(url.pathname) && !intern && url.hostname.endsWith('benulmer-webdesign.de')) {
      ctx.waitUntil(recordHit(request, env).catch(() => {}));
    }
    return res;
  },
};
