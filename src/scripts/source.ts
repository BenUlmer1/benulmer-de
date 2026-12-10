// Ermittelt die Quelle eines Besuchs (Google, ChatGPT, LinkedIn …) beim ERSTEN Seitenaufruf
// einer Sitzung und legt sie in sessionStorage ab. Das Kontaktformular liest sie aus.
// NUR mit Einwilligung (Cookie-Banner, § 25 TDDDG). Ohne Einwilligung wird nichts gespeichert.
const KEY = 'bu_source';
export const CONSENT_KEY = 'bu_consent'; // 'ja' | 'nein' – technisch notwendige Speicherung der Entscheidung
export const CONSENT_VERSION = '1';

export function getConsent(): 'ja' | 'nein' | null {
  try {
    const v = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
    if (!v || v.v !== CONSENT_VERSION) return null;
    return v.c === 'ja' ? 'ja' : 'nein';
  } catch { return null; }
}

export function setConsent(c: 'ja' | 'nein') {
  try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ c, v: CONSENT_VERSION, t: new Date().toISOString() })); } catch { /* ignorieren */ }
  if (c === 'ja') rememberSource();
  else { try { sessionStorage.removeItem(KEY); } catch { /* ignorieren */ } }
}

const RULES: [RegExp, string, string][] = [
  [/chatgpt\.com|chat\.openai\.com|openai\.com/, 'ChatGPT', 'KI'],
  [/perplexity\.ai/, 'Perplexity', 'KI'],
  [/gemini\.google\.com|bard\.google\.com/, 'Gemini', 'KI'],
  [/claude\.ai/, 'Claude', 'KI'],
  [/copilot\.microsoft\.com|bing\.com\/chat/, 'Copilot', 'KI'],
  [/you\.com|phind\.com|mistral\.ai|deepseek\.com|meta\.ai/, 'Andere KI', 'KI'],
  [/google\./, 'Google', 'Suche'],
  [/bing\.com/, 'Bing', 'Suche'],
  [/duckduckgo\.com|ecosia\.org|yahoo\.|startpage\.com/, 'Andere Suche', 'Suche'],
  [/linkedin\.com|lnkd\.in/, 'LinkedIn', 'Social'],
  [/facebook\.com|fb\.com|instagram\.com/, 'Meta (Facebook/Instagram)', 'Social'],
];

export type Source = { quelle: string; kanal: string; referrer: string; einstieg: string; utm: string; zeit: string };

export function classify(ref: string, params: URLSearchParams): { quelle: string; kanal: string } {
  const utm = params.get('utm_source');
  if (utm) {
    for (const [re, q, k] of RULES) if (re.test(utm.toLowerCase())) return { quelle: q, kanal: params.get('utm_medium') === 'cpc' || params.get('utm_medium') === 'paid' ? 'Werbung' : k };
    return { quelle: utm, kanal: params.get('utm_medium') || 'Kampagne' };
  }
  if (!ref) return { quelle: 'Direkt', kanal: 'Direkt' };
  let host = '';
  try { host = new URL(ref).hostname; } catch { return { quelle: 'Unbekannt', kanal: 'Unbekannt' }; }
  if (host === location.hostname) return { quelle: 'Intern', kanal: 'Intern' };
  for (const [re, q, k] of RULES) if (re.test(host)) return { quelle: q, kanal: k };
  return { quelle: host.replace(/^www\./, ''), kanal: 'Verweis' };
}

export function rememberSource() {
  if (getConsent() !== 'ja') return;
  try {
    if (sessionStorage.getItem(KEY)) return;
    const p = new URLSearchParams(location.search);
    const { quelle, kanal } = classify(document.referrer, p);
    const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']
      .filter((k) => p.get(k)).map((k) => `${k}=${p.get(k)}`).join('&');
    const s: Source = { quelle, kanal, referrer: document.referrer || '', einstieg: location.pathname, utm, zeit: new Date().toISOString() };
    sessionStorage.setItem(KEY, JSON.stringify(s));
  } catch { /* privater Modus o. ä. – Formular funktioniert trotzdem */ }
}

export function readSource(): Source | null {
  if (getConsent() !== 'ja') return null;
  try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; }
}
