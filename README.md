# benulmer-webdesign.de – Website-Quellcode

Statische Website mit [Astro](https://astro.build). Kein Server, kein WordPress, extrem schnell.

## Lokal starten
```bash
npm install
npm run dev      # Vorschau unter http://localhost:4321
npm run build    # fertige Website landet in /dist
```

## Wo pflege ich was?
| Was | Datei |
|---|---|
| Kontaktdaten, Adresse, Social-Profile (sameAs), Preise-Spanne | `src/data/site.ts` |
| Leistungen (Karten, Navigation, llms.txt) | `src/data/site.ts` → `services` |
| Ratgeber-Artikel (Liste) | `src/data/articles.ts` + Seite in `src/pages/ratgeber/` |
| Referenzen | `src/pages/referenzen.astro` → `cases` |
| Über-mich-Text & Foto | `src/pages/ueber-mich.astro`, Foto als `public/ben-ulmer.jpg` |
| Impressum / Datenschutz | `src/pages/impressum.astro`, `src/pages/datenschutz.astro` |
| Farben, Schriften, Abstände | `src/styles/global.css` (oben: Design Tokens) |
| Schema.org / strukturierte Daten | `src/data/schema.ts` |
| llms.txt (wird automatisch erzeugt) | `src/pages/llms.txt.ts` |
| robots.txt (KI-Crawler erlaubt) | `public/robots.txt` |

Vor dem Livegang: alle `TODO` suchen und ersetzen (`grep -rn TODO src`).

## Deployment (Netlify)
1. Ordner in ein GitHub-Repo legen → bei Netlify „Add new site → Import from Git“.
2. Build-Befehl `npm run build`, Publish-Ordner `dist` (steht schon in `netlify.toml`).
3. Domain `benulmer-webdesign.de` + `www.benulmer-webdesign.de` verbinden. Das Formular „projektanfrage“ erscheint automatisch unter Netlify → Forms; dort E-Mail-Benachrichtigung einrichten.

## Gewerke-Seiten

Die Seiten unter `/webdesign-handwerker/<gewerk>/` werden aus `src/data/gewerke.ts` erzeugt. Neues Gewerk = neuer Eintrag dort (eigene Inhalte, keine Kopien). Regeln: keine Garantien, keine Zeitzusagen. Preise nur als „ab 3.000 €“ / „ab 5.000 €“.
