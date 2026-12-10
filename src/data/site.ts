// ─────────────────────────────────────────────────────────────
// ZENTRALE STAMMDATEN – hier alles an einer Stelle pflegen.
// Alles mit "TODO" bitte vor dem Livegang ersetzen.
// Diese Daten fließen in Texte, Schema.org (JSON-LD), llms.txt usw.
// ─────────────────────────────────────────────────────────────

export const site = {
  url: 'https://www.benulmer-webdesign.de',
  brand: 'Ben Ulmer Webdesign & Consulting',
  brandShort: 'Ben Ulmer',
  person: 'Ben Ulmer',
  jobTitle: 'Webdesigner & Conversion-Berater',
  tagline: 'Verkaufspsychologische Websites für Handwerk und Mittelstand',
  description:
    'Ben Ulmer Webdesign & Consulting entwickelt verkaufspsychologische Websites für Handwerksbetriebe und mittelständische Unternehmen (5–100 Mitarbeiter), mit Fokus auf passende Anfragen statt hübscher Visitenkarten. Strategie, Texte, Design, SEO und GEO aus einer Hand. Sitz in der Region Stuttgart, Projekte in ganz Deutschland.',

  // Kontakt – TODO: echte Daten eintragen
  email: 'kontakt@benulmer-webdesign.de',
  phone: '+49 000 0000000', // TODO
  phoneDisplay: '+49 000 000 00 00', // TODO
  whatsapp: '', // optional, z. B. 'https://wa.me/49...'
  bookingUrl: '', // optional, z. B. Calendly / Cal.com Link für Erstgespräch

  address: {
    street: 'TODO Straße 1',
    zip: '70000',
    city: 'Stuttgart', // TODO: exakter Ort (z. B. Esslingen, Ludwigsburg …)
    region: 'Baden-Württemberg',
    country: 'DE',
  },
  geo: { lat: 48.7758, lng: 9.1829 }, // TODO: Koordinaten des Firmensitzes

  areaServed: ['Stuttgart', 'Region Stuttgart', 'Baden-Württemberg', 'Deutschland'],

  // Profile, die dieselbe Entität bestätigen (wichtig für Google & KI) – TODO
  sameAs: [
    // 'https://www.linkedin.com/in/…',
    // 'https://www.google.com/maps?cid=…'   (Google-Unternehmensprofil)
    // 'https://www.instagram.com/…',
  ] as string[],

  founded: '2020', // TODO
  lastUpdated: '2026-12-09',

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
    short: 'Websites, die Besucher gezielt zur Anfrage führen – mit Texten nach Kaufpsychologie, klarer Nutzerführung und messbaren Zielen.',
  },
  {
    slug: 'webdesign-handwerker',
    title: 'Webdesign für Handwerker',
    short: 'Mehr passende Aufträge und Bewerbungen für Handwerksbetriebe – lokal sichtbar und mit Anfragestrecke statt Kontaktformular-Friedhof.',
    href: '/webdesign-handwerker/',
  },
  {
    slug: 'kundenportal',
    title: 'Kundenportale',
    short: 'Geschützte Bereiche für Kunden, Partner oder Mitarbeiter: Dokumente, Status, Anfragen und Freigaben an einem Ort.',
  },
  {
    slug: 'meta-ads',
    title: 'Meta Ads & Lead-Kampagnen',
    short: 'Facebook- und Instagram-Kampagnen, die auf eine konvertierende Seite führen – für Aufträge oder Fachkräfte.',
  },
];
