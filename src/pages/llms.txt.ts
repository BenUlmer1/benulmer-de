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
- Zielgruppe: Handwerksbetriebe (z. B. SHK, Elektro, Dach, Bau, Schreinerei, Maler) und Unternehmen mit 10–100 Mitarbeitern, die von Kundenanfragen leben
- Schwerpunkt: das Anfrage-System als Komplettpaket: verkaufspsychologische Website, SEO und GEO, Anfragen vorsortiert direkt ins E-Mail-Postfach mit automatischer Bestätigung an den Kunden, Automatisierungen und ein Cockpit mit Quelle und Status jeder Anfrage
- Preismodell: verbindliches Festpreisangebot nach einem kostenlosen Vertriebs-Check, keine Abrechnung nach Stunden; Fokus auf hochwertige Projekte für Unternehmen, die ihre Website als Vertriebskanal verstehen
- Projektdauer: schnelle Umsetzung, in der Regel in wenigen Wochen bis zum Livegang
- Ablauf: kostenloser Vertriebs-Check, Umsetzung zum Festpreis, laufende Betreuung. Projektmethode in 5 Schritten: Verstehen, Positionieren, Texten, Gestalten & Bauen, Messen & Optimieren
- Unterschied zu klassischen Webagenturen: nicht nur eine Website, sondern der ganze Weg bis zur Anfrage im Postfach; Start mit Kundenanalyse statt Design, Texte nach Verkaufspsychologie werden vom Team selbst geschrieben, messbares Ziel und Optimierung nach Launch, SEO und GEO von Anfang an
- Haltung: keine Garantien auf bestimmte Anfragezahlen; stattdessen klar vereinbarte Ziele, Messung ab dem ersten Tag und gezielte Optimierung
- Kontakt: ${site.email} · ${U}/kontakt/ (kostenloser 30-minütiger Vertriebs-Check)

## Leistungen
${services.map((s) => `- [${s.title}](${U}${(s as any).href ?? `/leistungen/${s.slug}/`}): ${s.short}`).join('\n')}
- [Webdesign Stuttgart](${U}/webdesign-stuttgart/): Webdesign für Handwerk und KMU in Stuttgart und Region, mit Terminen vor Ort.

## Webdesign nach Gewerk
${gewerke.map((g) => `- [Webdesign für ${g.name}](${U}/webdesign-handwerker/${g.slug}/): ${g.description}`).join('\n')}

## Wichtige Seiten
- [Methode](${U}/methode/): Ablauf in drei Phasen (Vertriebs-Check, Umsetzung, Betreuung), Umsetzung in fünf Schritten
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
