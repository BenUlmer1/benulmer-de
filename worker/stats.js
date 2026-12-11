// Datensparsame Besucherstatistik ohne Cookies (ähnlich Plausible):
// Pro Seitenaufruf wird gespeichert: Tag, Seite, Herkunftskategorie, Herkunfts-Domain und eine
// pseudonyme Besucherkennung = SHA-256(Tages-Salt + IP + Browserkennung). Der Salt wird täglich neu
// erzeugt und nach 2 Tagen gelöscht, danach ist keine Zuordnung zu einer IP mehr möglich.
// IP-Adressen werden NICHT gespeichert. Rohdaten werden nach 90 Tagen gelöscht.

const BOTS = [
  ['GPTBot', /gptbot/i], ['OAI-SearchBot', /oai-searchbot/i], ['ChatGPT-User', /chatgpt-user/i],
  ['ClaudeBot', /claudebot|claude-user|claude-searchbot|anthropic/i], ['PerplexityBot', /perplexity/i],
  ['Google-Extended', /google-extended/i], ['Googlebot', /googlebot|google-inspectiontool|storebot-google/i],
  ['Bingbot', /bingbot|bingpreview/i], ['Applebot', /applebot/i], ['Meta', /facebookexternalhit|meta-externalagent/i],
  ['CCBot', /ccbot/i], ['Bytespider', /bytespider/i], ['DuckDuckBot', /duckduckbot|duckassistbot/i],
];
const BOT_RX = /bot|crawl|spider|slurp|headless|lighthouse|python|curl|wget|httpclient|java\/|go-http|axios|node-fetch|scan|monitor|preview|uptime|semrush|ahrefs|mj12|dataforseo|petal/i;

const DC_RX = /amazon|aws|google cloud|google llc|microsoft|azure|digitalocean|hetzner|ovh|linode|akamai connected cloud|vultr|oracle|alibaba|tencent|contabo|scaleway|ionos|strato|leaseweb|choopa|m247|datacamp|cdn77|hostinger|netcup|zscaler|censys|shadowserver|internet measurement|colocrossing|psychz|g-core|gcore/i;

const SRC = [
  ['ki', /(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|you\.com|phind\.com|meta\.ai|grok\.com|mistral\.ai)$/],
  ['suche', /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|ecosia\.org|yahoo\.[a-z.]+|startpage\.com|qwant\.com|search\.brave\.com|yandex\.[a-z]+|baidu\.com|web\.de|gmx\.net|t-online\.de)$/],
  ['social', /(^|\.)(linkedin\.com|lnkd\.in|facebook\.com|fb\.com|instagram\.com|xing\.com|t\.co|twitter\.com|x\.com|tiktok\.com|youtube\.com|pinterest\.[a-z.]+|reddit\.com|whatsapp\.com|threads\.net)$/],
];

export function botName(ua) {
  if (!ua) return 'Unbekannt';
  for (const [n, rx] of BOTS) if (rx.test(ua)) return n;
  return BOT_RX.test(ua) ? 'Sonstige' : null;
}

function source(url, refHost, ownHost) {
  const p = url.searchParams;
  if (p.get('gclid') || p.get('msclkid') || /cpc|ppc|paid|ads/i.test(p.get('utm_medium') || '')) return 'werbung';
  if (refHost === ownHost || refHost === 'www.' + ownHost) return 'intern';
  if (!refHost) return p.get('utm_source') ? 'verweis' : 'direkt';
  for (const [k, rx] of SRC) if (rx.test(refHost)) return k;
  return 'verweis';
}

async function sha(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join('');
}

let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS hits (ts TEXT NOT NULL, day TEXT NOT NULL, visitor TEXT, path TEXT, src TEXT, ref TEXT, bot TEXT)'),
    db.prepare('CREATE INDEX IF NOT EXISTS hits_day ON hits(day)'),
    db.prepare('CREATE TABLE IF NOT EXISTS salts (day TEXT PRIMARY KEY, salt TEXT NOT NULL)'),
  ]);
  ready = true;
}

async function daySalt(db, day) {
  const row = await db.prepare('SELECT salt FROM salts WHERE day = ?').bind(day).first();
  if (row) return row.salt;
  const salt = crypto.randomUUID();
  await db.prepare('INSERT OR IGNORE INTO salts (day, salt) VALUES (?, ?)').bind(day, salt).run();
  const again = await db.prepare('SELECT salt FROM salts WHERE day = ?').bind(day).first();
  // Aufräumen: alte Salts (Anonymisierung) und alte Rohdaten
  const old = new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10);
  const purge = new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10);
  await db.batch([
    db.prepare('DELETE FROM salts WHERE day < ?').bind(old),
    db.prepare('DELETE FROM hits WHERE day < ?').bind(purge),
  ]);
  return again ? again.salt : salt;
}

export async function recordHit(request, env) {
  if (!env.DB) return;
  const url = new URL(request.url);
  const ua = request.headers.get('user-agent') || '';
  const now = new Date();
  const ts = now.toISOString();
  const day = new Date(now.getTime() + 3600e3).toISOString().slice(0, 10); // Tag nach deutscher Zeit (ungefähr)
  await init(env.DB);
  let bot = botName(ua);
  // Echte Browser senden beim Seitenaufruf immer Accept-Language und Sec-Fetch-Dest: document.
  // Scanner/Skripte meist nicht. Aufrufe aus Rechenzentren (Cloud-Hoster) sind fast immer automatisiert.
  if (!bot) {
    const h = request.headers;
    const org = (request.cf && request.cf.asOrganization) || '';
    if (!h.get('accept-language') || (h.get('sec-fetch-dest') && h.get('sec-fetch-dest') !== 'document')) bot = 'Skript/Scanner';
    else if (!h.get('sec-fetch-dest') && !/Safari|Firefox|Chrome/.test(ua)) bot = 'Skript/Scanner';
    else if (DC_RX.test(org)) bot = 'Rechenzentrum';
  }
  if (bot) {
    await env.DB.prepare('INSERT INTO hits (ts, day, path, src, bot) VALUES (?, ?, ?, ?, ?)').bind(ts, day, url.pathname, 'bot', bot).run();
    return;
  }
  let refHost = '';
  try { refHost = new URL(request.headers.get('referer') || '').hostname.toLowerCase(); } catch (e) {}
  const ownHost = url.hostname.replace(/^www\./, '');
  const src = source(url, refHost, ownHost);
  const salt = await daySalt(env.DB, day);
  const ip = request.headers.get('cf-connecting-ip') || '';
  const visitor = await sha(salt + '|' + ip + '|' + ua);
  await env.DB.prepare('INSERT INTO hits (ts, day, visitor, path, src, ref) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(ts, day, visitor, url.pathname, src, src === 'intern' || src === 'direkt' ? '' : refHost || (url.searchParams.get('utm_source') || '')).run();
}
