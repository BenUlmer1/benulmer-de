// Nimmt das Kontaktformular entgegen und speichert es in D1 (Binding "DB").
// Danach Weiterleitung auf /danke/. Spam-Schutz: Honeypot-Feld "firma_url".
export async function handleAnfrage(request, env) {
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
    try { await sendeBenachrichtigung(env, data, created); } catch (e) { console.log('Mailversand fehlgeschlagen', e && e.message); }
  }
  // Bestätigung an den Absender. Nur aktiv, wenn die Variable BESTAETIGUNG auf "an" steht und
  // Cloudflare an fremde Adressen senden darf. Ein Fehler hier stört die Anfrage nie.
  if (env.MAIL && env.BESTAETIGUNG === 'an') {
    try { await sendeBestaetigung(env, data); } catch (e) { console.log('Bestätigung fehlgeschlagen', e && e.message); }
  }
  return Response.redirect(new URL('/danke/', request.url), 303);
}

// E-Mail an das eigene Postfach (Cloudflare Email Routing, verifizierte Zieladresse = kostenlos).
// MAIL_TO ist ein Secret im Cloudflare-Dashboard, damit die private Adresse nicht im Repo steht.
const LABELS = [
  ['name', 'Name'], ['firma', 'Firma'], ['email', 'E-Mail'], ['telefon', 'Telefon'], ['website', 'Website'],
  ['leistung', 'Worum geht es'], ['automation', 'Automatisiert werden soll'], ['branche', 'Branche'], ['mitarbeiter', 'Mitarbeiter'], ['budget', 'Budget'],
  ['ziel', 'Soll besser werden'], ['auftragswert', 'Auftragswert'], ['video_per', 'Video per'], ['anruf_erlaubt', 'Anruf erlaubt'],
  ['zeitraum', 'Zeitraum'], ['nachricht', 'Nachricht'], ['aufmerksam', 'Aufmerksam geworden durch'],
  ['quelle', 'Quelle'], ['kanal', 'Kanal'], ['einstiegsseite', 'Einstiegsseite'], ['referrer', 'Verweis'], ['utm', 'Kampagne'],
];
const fmt = (v) => (Array.isArray(v) ? v.join(', ') : String(v || '')).trim();

async function sendeBenachrichtigung(env, data, created) {
  const from = 'anfrage@benulmer-webdesign.de';
  const wer = fmt(data.firma) || fmt(data.name) || 'Unbekannt';
  const subject = `Neue Anfrage: ${fmt(data.leistung) || 'Website'} – ${wer}`.replace(/[\r\n]+/g, ' ').slice(0, 180);
  const zeit = new Date(created).toLocaleString('de-DE', { timeZone: 'Europe/Berlin' });
  const known = new Set(LABELS.map(([k]) => k).concat('datenschutz', 'ansprache'));
  const zeilen = LABELS.filter(([k]) => fmt(data[k])).map(([k, l]) => `${l}: ${fmt(data[k])}`)
    .concat(Object.keys(data).filter((k) => !known.has(k) && fmt(data[k])).map((k) => `${k}: ${fmt(data[k])}`));
  const text = `Neue Anfrage über benulmer-webdesign.de (${zeit} Uhr)\n\n${zeilen.join('\n')}\n\nDie Anfrage steht auch im Cockpit. Antworten Sie einfach auf diese E-Mail, um dem Kunden zu schreiben.`;
  const replyTo = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(fmt(data.email)) ? fmt(data.email) : undefined;
  // Neue strukturierte API; Fallback auf die alte EmailMessage-API.
  try {
    await env.MAIL.send({ from: { email: from, name: 'Website-Anfrage' }, to: env.MAIL_TO, subject, text, ...(replyTo ? { replyTo } : {}) });
    return;
  } catch (e) {
    if (!/not a function|EmailMessage|Invalid|TypeError/i.test(String(e && (e.message || e)))) throw e;
  }
  const { EmailMessage } = await import('cloudflare:email');
  const enc = (t) => '=?UTF-8?B?' + btoa(String.fromCharCode(...new TextEncoder().encode(t))) + '?=';
  const raw = [
    `From: ${enc('Website-Anfrage')} <${from}>`, `To: ${env.MAIL_TO}`, `Subject: ${enc(subject)}`,
    ...(replyTo ? [`Reply-To: ${replyTo}`] : []),
    `Date: ${new Date().toUTCString()}`, `Message-ID: <${crypto.randomUUID()}@benulmer-webdesign.de>`,
    'MIME-Version: 1.0', 'Content-Type: text/plain; charset=utf-8', 'Content-Transfer-Encoding: 8bit', '', text,
  ].join('\r\n');
  await env.MAIL.send(new EmailMessage(from, env.MAIL_TO, raw));
}

async function sendeBestaetigung(env, data) {
  const to = fmt(data.email);
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(to)) return;
  // Keine Eingaben des Absenders in den Text übernehmen, sonst ließe sich das Formular für fremde Werbung missbrauchen.
  const du = fmt(data.ansprache) === 'du';
  const text = du
    ? 'Hi,\n\ndanke für deine Anfrage. Ich schau mir deine Website an und nehme dir ein Video auf. Du bekommst es in höchstens 2 Werktagen.\n\nFalls du etwas Bestimmtes wissen willst, antworte einfach auf diese Mail.\n\nViele Grüße\nBen Ulmer\n+49 1578 0947130'
    : 'Guten Tag,\n\nvielen Dank für Ihre Anfrage. Ich sehe mir Ihre Website an und nehme Ihnen ein Video auf. Sie bekommen es in höchstens 2 Werktagen.\n\nWenn Sie etwas Bestimmtes wissen möchten, antworten Sie einfach auf diese E-Mail.\n\nViele Grüße\nBen Ulmer\n+49 1578 0947130';
  await env.MAIL.send({ from: { email: 'anfrage@benulmer-webdesign.de', name: 'Ben Ulmer' }, to, replyTo: 'kontakt@benulmer-webdesign.de', subject: du ? 'Dein Video-Check ist angekommen' : 'Ihr Video-Check ist angekommen', text });
}
