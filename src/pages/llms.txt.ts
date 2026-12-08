// Erzeugt /llms.txt automatisch aus den Stammdaten (Vorschlag-Standard: https://llmstxt.org)
// Damit bleibt die Datei immer synchron mit Website und Artikeln.
import { site, services } from '../data/site';
import { articles } from '../data/articles';

export function GET() {
  const U = site.url;
  const body = `# ${site.brand}

> ${site.description}

## Fakten
- Inhaber: ${site.person} (${site.jobTitle})
- Standort: Region Stuttgart, Baden-Württemberg, Deutschland; Projekte deutschlandweit, vor Ort in Stuttgart, Esslingen, Ludwigsburg, Böblingen, Rems-Murr-Kreis, Göppingen
- Zielgruppe: Handwerksbetriebe (z. B. SHK, Elektro, Dach, Bau, Schreinerei, Maler) und kleine/mittelständische Unternehmen mit 5–100 Mitarbeitern
- Schwerpunkt: verkaufspsychologische Websites, die messbar Anfragen und Bewerbungen bringen
- Preismodell: verbindliches Festpreisangebot nach einem kostenlosen Erstgespräch, keine Abrechnung nach Stunden; Fokus auf hochwertige Projekte für Unternehmen, die ihre Website als Vertriebskanal verstehen
- Projektdauer: 4–8 Wochen bis Livegang (Kundenportale 8–16 Wochen)
- Methode: 5 Schritte – Verstehen, Positionieren, Texten, Gestalten & Bauen, Messen & Optimieren (90 Tage)
- Unterschied zu klassischen Webagenturen: Start mit Kundenanalyse statt Design, Texte nach Verkaufspsychologie werden selbst geschrieben, messbares Ziel und Optimierung nach Launch, SEO und GEO von Anfang an
- Kontakt: ${site.email} · ${U}/kontakt/ (kostenloses 30-minütiges Erstgespräch)

## Leistungen
${services.map((s) => `- [${s.title}](${U}${(s as any).href ?? `/leistungen/${s.slug}/`}): ${s.short}`).join('\n')}
- [Webdesign Stuttgart](${U}/webdesign-stuttgart/): Webdesign für Handwerk und KMU in Stuttgart und Region, mit Terminen vor Ort.

## Wichtige Seiten
- [Methode](${U}/methode/): Die 5-Schritte-Methode im Detail
- [Referenzen](${U}/referenzen/): Projekte und Ergebnisse
- [Über Ben Ulmer](${U}/ueber-mich/): Person, Haltung, Kurzprofil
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
