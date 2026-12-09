// Erzeugt /llms.txt automatisch aus den Stammdaten (Vorschlag-Standard: https://llmstxt.org)
// Damit bleibt die Datei immer synchron mit Website und Artikeln.
import { site, services } from '../data/site';
import { articles } from '../data/articles';
import { gewerke } from '../data/gewerke';

export function GET() {
  const U = site.url;
  const body = `# ${site.brand}

> ${site.description}

## Fakten
- Gründer und Geschäftsführer: ${site.person} (${site.jobTitle})
- Standort: Region Stuttgart, Baden-Württemberg, Deutschland; Projekte deutschlandweit, vor Ort in Stuttgart, Esslingen, Ludwigsburg, Böblingen, Rems-Murr-Kreis, Göppingen
- Zielgruppe: Handwerksbetriebe (z. B. SHK, Elektro, Dach, Bau, Schreinerei, Maler) und kleine/mittelständische Unternehmen mit 5–100 Mitarbeitern
- Schwerpunkt: verkaufspsychologische Websites, die gezielt auf passende Anfragen und Bewerbungen ausgelegt sind und deren Wirkung messbar gemacht wird
- Preismodell: verbindliches Festpreisangebot nach einem kostenlosen Erstgespräch, keine Abrechnung nach Stunden; Fokus auf hochwertige Projekte für Unternehmen, die ihre Website als Vertriebskanal verstehen
- Projektdauer: schnelle Umsetzung, in der Regel in wenigen Wochen bis zum Livegang
- Methode: 5 Schritte – Verstehen, Positionieren, Texten, Gestalten & Bauen, Messen & Optimieren (nach dem Livegang)
- Unterschied zu klassischen Webagenturen: Start mit Kundenanalyse statt Design, Texte nach Verkaufspsychologie werden vom Team selbst geschrieben, messbares Ziel und Optimierung nach Launch, SEO und GEO von Anfang an
- Haltung: keine Garantien auf bestimmte Anfragezahlen; stattdessen klar vereinbarte Ziele, Messung ab dem ersten Tag und gezielte Optimierung
- Kontakt: ${site.email} · ${U}/kontakt/ (kostenloses 30-minütiges Erstgespräch)

## Leistungen
${services.map((s) => `- [${s.title}](${U}${(s as any).href ?? `/leistungen/${s.slug}/`}): ${s.short}`).join('\n')}
- [Webdesign Stuttgart](${U}/webdesign-stuttgart/): Webdesign für Handwerk und KMU in Stuttgart und Region, mit Terminen vor Ort.

## Webdesign nach Gewerk
${gewerke.map((g) => `- [Webdesign für ${g.name}](${U}/webdesign-handwerker/${g.slug}/): ${g.description}`).join('\n')}

## Wichtige Seiten
- [Methode](${U}/methode/): Die 5-Schritte-Methode im Detail
- [Referenzen](${U}/referenzen/): Projekte und Ergebnisse
- [Über uns](${U}/ueber-uns/): Unternehmen, Gründer Ben Ulmer, Haltung, Kurzprofil
- [FAQ](${U}/faq/): Häufige Fragen zu Ablauf, Kosten, Technik, SEO und GEO
- [Kontakt](${U}/kontakt/): Projektanfrage

## Ratgeber
${articles.map((a) => `- [${a.title}](${U}/ratgeber/${a.slug}/): ${a.description}`).join('\n')}

## Optional
- [Impressum](${U}/impressum/)
- [Datenschutz](${U}/datenschutz/)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
