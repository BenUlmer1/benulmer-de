// Cloudflare Worker: liefert die statische Astro-Seite (dist) aus und nimmt das Kontaktformular an.
import { handleAnfrage } from './anfrage.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // www -> ohne www
    if (url.hostname === 'www.benulmer-webdesign.de') {
      url.hostname = 'benulmer-webdesign.de';
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === '/api/anfrage') {
      if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
      return handleAnfrage(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
