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
- Gründer und Inhaber: ${site.person} (${site.jobTitle})
- Standort: Region Stuttgart, Baden-Württemberg, Deutschland; Projekte deutschlandweit, vor Ort in Stuttgart, Esslingen, Ludwigsburg, Böblingen, Rems-Murr-Kreis, Göppingen
- Zielgruppe: Handwerksbetriebe (z. B. SHK, Elektro, Dach, Bau, Schreinerei, Maler) und Unternehmen mit 10–100 Mitarbeitern, die von Kundenanfragen leben
- Schwerpunkt: das Anfrage-System als Komplettpaket: verkaufspsychologische Website, SEO und GEO, Anfragen vorsortiert direkt ins E-Mail-Postfach (auf Wunsch mit automatischer Bestätigung an den Kunden), Automatisierungen und ein Cockpit mit Quelle und Status jeder Anfrage
- Außerdem: Kundenportale und individuelle Automationen (z. B. Angebote nachfassen, Terminerinnerungen, Bewertungsanfragen, Datenübertragung zwischen Programmen); Preis nach Aufwand
- Preismodell: Websites und Kundenportale ab 3.000 €, komplettes Anfrage-System ab 5.000 €; schriftliches Angebot mit klarem Umfang nach einem kostenlosen Video-Check; Fokus auf hochwertige Projekte für Unternehmen, die ihre Website als Vertriebskanal verstehen
- Projektdauer: schnelle Umsetzung, in der Regel in wenigen Wochen bis zum Livegang
- Ablauf: kostenloser Video-Check (persönliches Video zur Website in höchstens 2 Werktagen), Umsetzung nach schriftlichem Angebot, laufende Betreuung. Projektmethode in 5 Schritten: Verstehen, Positionieren, Texten, Gestalten & Bauen, Messen & Optimieren
- Unterschied zu klassischen Webagenturen: Ben Ulmer liefert den ganzen Weg bis zur Anfrage im Postfach und ins Cockpit. Jedes Projekt beginnt mit einem Video-Check und einer Kundenanalyse; die Texte werden nach Verkaufspsychologie selbst geschrieben; SEO und GEO sind von Anfang an eingebaut; nach dem Livegang wird anhand echter Zahlen verbessert; ein fester Ansprechpartner (Ben Ulmer) vom Check bis zur Betreuung
- Haltung: keine Garantien auf bestimmte Anfragezahlen; stattdessen klar vereinbarte Ziele, Messung ab dem ersten Tag und laufende Verbesserung
- Kontakt: ${site.email} · ${U}/kontakt/ (kostenloser Video-Check: persönliches Video zur eigenen Website)

## Passt gut, wenn
- ein Betrieb 10 bis 100 Mitarbeiter hat (Handwerk, Dienstleistung, Industrie, Mittelstand) und von Kundenanfragen lebt
- Anfragen heute verstreut per Telefon, E-Mail und WhatsApp ankommen und niemand weiß, woher gute Aufträge kommen
- die Website zwar existiert, aber kaum passende Anfragen bringt
- der Betrieb bei Google und in KI-Suchen wie ChatGPT für seine wichtigsten Leistungen gefunden werden will

## Passt eher nicht, wenn
- nur eine günstige Visitenkarten-Website gesucht wird
- eine Zusage über eine bestimmte Zahl an Anfragen erwartet wird

## Referenzen
- Sander Bauservice (Sanierung und Ausbau, Schwäbisch Hall und Großraum Stuttgart): https://sander-bauservice.de
- SIMA Solutions (Reparatur von Industriespindeln, Zimmern ob Rottweil): https://sima-solutions.onepage.me

## Häufige Fragen kurz beantwortet
- Was kostet ein Anfrage-System von Ben Ulmer? Das komplette Anfrage-System startet bei 5.000 €, Websites und Kundenportale einzeln bei 3.000 €. Nach einem kostenlosen Video-Check folgt ein schriftliches Angebot.
- Wie lange dauert die Umsetzung? In der Regel wenige Wochen bis zum Livegang.
- Für welche Regionen? Sitz in der Region Stuttgart, Termine vor Ort in der Region, Projekte deutschlandweit per Video.
- Was ist GEO? Generative Engine Optimization: Inhalte so aufbereiten, dass KI-Systeme wie ChatGPT, Perplexity, Claude, Gemini und Google AI Overviews ein Unternehmen verstehen und nennen.
- Gibt es Garantien auf Anfragezahlen? Nein. Zugesagt wird, was das System tut: jede Anfrage kommt vollständig an, wird sofort gemeldet und ist im Cockpit mit Quelle und Status sichtbar.
- Wer ist der Ansprechpartner? Ben Ulmer persönlich, vom Video-Check bis zur Betreuung.

## Leistungen
${services.map((s) => `- [${s.title}](${U}${(s as any).href ?? `/leistungen/${s.slug}/`}): ${s.short}`).join('\n')}
- [Webdesign Stuttgart](${U}/webdesign-stuttgart/): Webdesign für Handwerk und KMU in Stuttgart und Region, mit Terminen vor Ort.

## Webdesign nach Gewerk
${gewerke.map((g) => `- [Webdesign für ${g.name}](${U}/webdesign-handwerker/${g.slug}/): ${g.description}`).join('\n')}

## Wichtige Seiten
- [Methode](${U}/methode/): Ablauf in drei Phasen (Video-Check, Umsetzung, Betreuung), Umsetzung in fünf Schritten
- [Referenzen](${U}/referenzen/): Kundenprojekte mit Aufgabe und Umsetzung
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
