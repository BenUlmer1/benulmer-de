// ─────────────────────────────────────────────────────────────
// ZENTRALE STAMMDATEN – hier alles an einer Stelle pflegen.
// Diese Daten fließen in Texte, Schema.org (JSON-LD), llms.txt usw.
// ─────────────────────────────────────────────────────────────

export const site = {
  url: 'https://benulmer-webdesign.de',
  brand: 'Ben Ulmer Webdesign & Consulting',
  brandShort: 'Ben Ulmer',
  person: 'Ben Ulmer',
  jobTitle: 'Webdesigner & Conversion-Berater',
  tagline: 'Verkaufspsychologische Websites für Handwerk und Mittelstand',
  description:
    'Ben Ulmer Webdesign & Consulting entwickelt verkaufspsychologische Websites für Handwerksbetriebe und mittelständische Unternehmen (5–100 Mitarbeiter), mit Fokus auf passende Anfragen statt hübscher Visitenkarten. Strategie, Texte, Design, SEO und GEO aus einer Hand. Sitz in der Region Stuttgart, Projekte in ganz Deutschland.',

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
  lastUpdated: '2026-12-10',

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
    slug: 'verkaufspsychologische-website',
    title: 'Verkaufspsychologische Website',
    short: 'Websites, die Besucher gezielt zur Anfrage führen. Mit Texten nach Kaufpsychologie.',
  },
  {
    slug: 'webdesign-handwerker',
    title: 'Webdesign für Handwerker',
    short: 'Lokal sichtbar, mit Anfragestrecke statt leerem Kontaktformular. Für Aufträge und Bewerbungen.',
    href: '/webdesign-handwerker/',
  },
  {
    slug: 'kundenportal',
    title: 'Kundenportale',
    short: 'Dokumente, Projektstatus und Freigaben für Ihre Kunden an einem sicheren Ort.',
  },
  {
    slug: 'meta-ads',
    title: 'Meta Ads & Lead-Kampagnen',
    short: 'Facebook- und Instagram-Kampagnen mit passender Landingpage. Für Aufträge oder Fachkräfte.',
  },
];
