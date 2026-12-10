// Cloudflare Pages Function: nimmt das Kontaktformular entgegen und speichert es in D1 (Binding "DB").
// Danach Weiterleitung auf /danke/. Spam-Schutz: Honeypot-Feld "firma_url".
export async function onRequestPost({ request, env }) {
  const fd = await request.formData();
  if ((fd.get('firma_url') || '').toString().trim()) return Response.redirect(new URL('/danke/', request.url), 303);
  const data = {};
  for (const [k, v] of fd.entries()) {
    if (k === 'firma_url' || k === 'form-name' || typeof v !== 'string') continue;
    data[k] = data[k] ? [].concat(data[k], v.slice(0, 5000)) : v.slice(0, 5000);
  }
  if (!data.email && !data.telefon) return new Response('Bitte E-Mail oder Telefon angeben.', { status: 400 });
  const id = crypto.randomUUID();
  const created = new Date().toISOString();
  if (env.DB) {
    await env.DB.exec('CREATE TABLE IF NOT EXISTS anfragen (id TEXT PRIMARY KEY, created_at TEXT NOT NULL, data TEXT NOT NULL)');
    await env.DB.prepare('INSERT INTO anfragen (id, created_at, data) VALUES (?, ?, ?)').bind(id, created, JSON.stringify(data)).run();
  }
  if (env.MAIL && env.MAIL_TO) {
    try {
      const { EmailMessage } = await import('cloudflare:email');
      const body = Object.entries(data).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`).join('\n');
      const raw = [`From: Website <anfrage@benulmer-webdesign.de>`, `To: ${env.MAIL_TO}`, `Subject: Neue Anfrage über die Website`, `Content-Type: text/plain; charset=utf-8`, '', body].join('\r\n');
      await env.MAIL.send(new EmailMessage('anfrage@benulmer-webdesign.de', env.MAIL_TO, raw));
    } catch (e) { /* Mailversand optional */ }
  }
  return Response.redirect(new URL('/danke/', request.url), 303);
}
