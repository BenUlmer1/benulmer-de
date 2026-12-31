// ─────────────────────────────────────────────────────────────
// ZENTRALE STAMMDATEN – hier alles an einer Stelle pflegen.
// Diese Daten fließen in Texte, Schema.org (JSON-LD), llms.txt usw.
// ─────────────────────────────────────────────────────────────

export const site = {
  url: 'https://benulmer-webdesign.de',
  brand: 'Ben Ulmer Webdesign & Consulting',
  brandShort: 'Ben Ulmer',
  person: 'Ben Ulmer',
  jobTitle: 'Berater für digitalen Vertrieb & Webdesign',
  tagline: 'Anfrage-Systeme für Handwerk und Mittelstand: Website, SEO & GEO, Automatisierung und Cockpit',
  description:
    'Ben Ulmer Webdesign & Consulting baut Anfrage-Systeme für Handwerksbetriebe und mittelständische Unternehmen (10–100 Mitarbeiter): eine verkaufspsychologische Website mit SEO und GEO, Anfragen, die vorsortiert direkt ins E-Mail-Postfach kommen, Automatisierungen und ein Cockpit, das zeigt, woher Anfragen kommen. Alles aus einer Hand. Sitz in der Region Stuttgart, Projekte in ganz Deutschland.',

  // Kontakt
  email: 'kontakt@benulmer-webdesign.de',
  phone: '+4915780947130',
  phoneDisplay: '+49 1578 0947130',
  whatsapp: '', // optional, z. B. 'https://wa.me/49...'
  bookingUrl: '', // optional, z. B. Calendly / Cal.com Link für Erstgespräch

  address: {
    street: 'Pulsweg 41',
    zip: '71101',
    city: 'Schönaich',
    region: 'Baden-Württemberg',
    country: 'DE',
  },
  geo: { lat: 48.66, lng: 9.06 }, // Schönaich (Landkreis Böblingen)

  areaServed: ['Stuttgart', 'Region Stuttgart', 'Baden-Württemberg', 'Deutschland'],

  // Profile, die dieselbe Entität bestätigen (wichtig für Google & KI) – TODO
  sameAs: [
    // 'https://www.linkedin.com/in/…',
    // 'https://www.google.com/maps?cid=…'   (Google-Unternehmensprofil)
    // 'https://www.instagram.com/…',
  ] as string[],

  founded: '2026',
  lastUpdated: '2026-12-31',

  // Besucher-Statistik (Plausible, ohne Cookies). Leer lassen = kein Tracking.
  // Nach Anlegen der Seite bei plausible.io hier 'benulmer-webdesign.de' eintragen.
  plausibleDomain: '',
};

export const nav = [
  { href: '/leistungen/', label: 'Leistungen' },
  { href: '/methode/', label: 'Methode' },
  { href: '/referenzen/', label: 'Referenzen' },
  { href: '/ratgeber/', label: 'Ratgeber' },
  { href: '/ueber-uns/', label: 'Über uns' },
];

export const services = [
  {
    slug: 'anfrage-system',
    title: 'Das Anfrage-System',
    short: 'Das Komplettpaket: Website, SEO und GEO, Anfragen direkt ins Postfach und ein Cockpit für den Überblick.',
    tag: 'Komplettsystem',
  },
  {
    slug: 'verkaufspsychologische-website',
    title: 'Verkaufspsychologische Website',
    short: 'Der Kern des Systems: eine Website, die Besucher Schritt für Schritt zur Anfrage führt.',
  },
  {
    slug: 'webdesign-handwerker',
    title: 'Für Handwerksbetriebe',
    short: 'Das Anfrage-System, zugeschnitten auf Ihr Gewerk. Für Aufträge und Bewerbungen.',
    href: '/webdesign-handwerker/',
  },
  {
    slug: 'kundenportal',
    title: 'Kundenportale',
    short: 'Die Erweiterung nach dem Auftrag: Dokumente, Status und Freigaben an einem Ort.',
  },
  {
    slug: 'automationen',
    title: 'Automationen',
    short: 'Individuell für Ihren Betrieb: Nachfassen, Termine, Rechnungen und Datenübertragung laufen von selbst.',
  },
  {
    slug: 'meta-ads',
    title: 'Meta Ads & Lead-Kampagnen',
    short: 'Mehr Tempo für das System: Kampagnen auf Facebook und Instagram, die direkt in Ihre Anfragestrecke laufen.',
  },
];
