// ─────────────────────────────────────────────────────────────
// Gewerke-Seiten: /webdesign-handwerker/<slug>/
// Jede Seite hat eigene, gewerk-spezifische Inhalte (keine Kopien),
// damit Google und KI-Systeme sie als eigenständige, hilfreiche Seite werten.
// Regel: keine Garantien, keine Zeitzusagen, keine Preise.
// ─────────────────────────────────────────────────────────────

export type Gewerk = {
  slug: string;
  name: string; // Anzeige, z. B. "Elektriker"
  label: string; // kurze Variante für Kacheln
  icon: 'shk' | 'elektro' | 'dach' | 'maler' | 'schreiner' | 'bau' | 'fliesen' | 'zimmerei' | 'galabau' | 'metall';
  seoTitle: string;
  description: string;
  h1: string;
  lead: string;
  tldr: string;
  problems: string[];
  solutions: string[];
  blocks: { t: string; d: string }[];
  questions: { q: string; need: string }[];
  leistungen: string[];
  faqs: { q: string; a: string }[];
};

const common = {
  noPromise:
    'Eine bestimmte Zahl an Anfragen kann seriös niemand zusagen, denn sie hängt auch von Markt, Region und Angebot ab. Was wir zusagen: eine Website, die konsequent auf passende Anfragen ausgelegt ist, ein klar vereinbartes Ziel und Messung ab dem ersten Tag.',
};

export const gewerke: Gewerk[] = [
  {
    slug: 'shk',
    name: 'SHK-Betriebe',
    label: 'SHK & Heizung',
    icon: 'shk',
    seoTitle: 'Website für SHK-Betriebe – Webdesign für Sanitär, Heizung & Klima',
    description:
      'Webdesign für SHK-Betriebe: Websites für Wärmepumpe, Badsanierung und Heizungstausch, die passende Anfragen vorqualifizieren und Fachkräfte ansprechen. Stuttgart & deutschlandweit.',
    h1: 'Websites für <em>SHK-Betriebe</em>, die Wärmepumpe, Bad und Heizung verkaufen.',
    lead: 'Für Sanitär-, Heizungs- und Klimabetriebe, die mehr passende Projekte statt Preisvergleicher wollen und dringend Anlagenmechaniker suchen.',
    tldr:
      'Ben Ulmer entwickelt Websites für SHK-Betriebe (Sanitär, Heizung, Klima). Im Fokus stehen eigene Seiten für lukrative Leistungen wie Wärmepumpe, Badsanierung und Heizungstausch, ein Anfrageformular, das Gebäudedaten und Fotos abfragt, verständliche Infos zu Förderung und Ablauf sowie ein Recruiting-Bereich für Anlagenmechaniker und Azubis.',
    problems: [
      'Viele Anfragen für Kleinstreparaturen, kaum für Wärmepumpe oder Komplettbad',
      'Kunden fragen nach Förderung und Kosten, die Website gibt keine Antwort',
      'Anfragen ohne Baujahr, Wohnfläche oder Fotos: viel Nachtelefonieren',
      'Anlagenmechaniker und Azubis bewerben sich beim Wettbewerb',
      'Bei „Wärmepumpe + Ort“ stehen andere Betriebe vor Ihnen',
    ],
    solutions: [
      'Eigene Seiten für Wärmepumpe, Badsanierung und Heizungstausch',
      'Anfragestrecke mit Gebäudedaten, Wunschtermin und Foto-Upload',
      'Verständliche Erklärung von Ablauf und Förderung, ohne Fachchinesisch',
      'Recruiting-Seite für Anlagenmechaniker, Kundendienst und Azubis',
      'Lokale Sichtbarkeit für Ihre wichtigsten Leistungen und Orte',
    ],
    blocks: [
      { t: 'Wärmepumpen-Seite mit Substanz', d: 'Für welche Häuser lohnt sich eine Wärmepumpe, wie läuft ein Projekt ab, was passiert bei der Förderung? Klare Antworten auf genau die Fragen, die Hausbesitzer bei Google und ChatGPT stellen.' },
      { t: 'Badplanung, die Lust macht', d: 'Vorher-nachher-Bilder, Stilwelten und ein klarer Ablauf vom Beratungstermin bis zur Übergabe. So spricht die Seite Kunden an, die Qualität suchen und nicht den billigsten Anbieter.' },
      { t: 'Vorqualifizierte Anfragen', d: 'Baujahr, Wohnfläche, aktuelle Heizung, gewünschter Zeitraum, Fotos: Das Formular fragt ab, was Sie für eine erste Einschätzung brauchen. Unpassende Anfragen filtern sich selbst heraus.' },
      { t: 'Notdienst klar getrennt', d: 'Wer einen Rohrbruch hat, will sofort eine Nummer. Wer eine Wärmepumpe plant, will Beratung. Beide Wege sind sauber getrennt, damit Ihr Team nicht im Chaos versinkt.' },
      { t: 'Recruiting für Anlagenmechaniker', d: 'Team, Fahrzeuge, Werkzeug, Weiterbildung, Arbeitszeiten: echte Einblicke statt Floskeln und eine Bewerbung ohne Anschreiben per Handy.' },
      { t: 'Vertrauen bei großen Investitionen', d: 'Herstellerzertifizierungen, Meisterbetrieb, Bewertungen und Referenzprojekte stehen genau dort, wo Kunden vor einer fünfstelligen Entscheidung zögern.' },
    ],
    questions: [
      { q: 'Lohnt sich eine Wärmepumpe in meinem Altbau?', need: 'Ehrliche Einordnung, Voraussetzungen, Ablauf der Vor-Ort-Prüfung' },
      { q: 'Welche Förderung bekomme ich für den Heizungstausch?', need: 'Verständlicher Überblick und Hinweis, dass Sie den Antrag begleiten' },
      { q: 'Was kostet ungefähr ein neues Bad?', need: 'Faktoren, die den Preis bestimmen, und ein einfacher Weg zur Einschätzung' },
      { q: 'Wer macht bei mir in der Nähe Heizungswartung?', need: 'Einzugsgebiet, Wartungsangebot, direkte Terminanfrage' },
    ],
    leistungen: ['Wärmepumpe', 'Heizungstausch', 'Badsanierung', 'Barrierefreies Bad', 'Heizungswartung', 'Klimaanlage'],
    faqs: [
      { q: 'Lohnt sich eine eigene Seite für die Wärmepumpe?', a: 'Ja. Wer eine Wärmepumpe sucht, sucht gezielt danach und hat viele Fragen. Eine eigene Seite kann diese Fragen beantworten, bei Google und in KI-Suchen für genau diese Suche gefunden werden und Interessenten direkt in eine passende Anfrage führen.' },
      { q: 'Können Anfragen nach Leistung getrennt ankommen?', a: 'Ja. Das Formular fragt die Leistung ab, und jede Anfrage zeigt, worum es geht und über welche Seite sie kam. So sehen Sie auch, welche Leistungsseiten wirklich Anfragen bringen.' },
      { q: 'Wie bekomme ich mehr Bewerbungen von Anlagenmechanikern?', a: 'Mit einer Recruiting-Seite, die echte Einblicke zeigt und eine Bewerbung per Handy in wenigen Minuten ermöglicht. Kombiniert mit Meta Ads erreichen Sie auch Fachkräfte, die gerade nicht aktiv suchen.' },
      { q: 'Können Sie garantieren, dass mehr Wärmepumpen-Anfragen kommen?', a: common.noPromise },
    ],
  },
  {
    slug: 'elektriker',
    name: 'Elektriker',
    label: 'Elektro',
    icon: 'elektro',
    seoTitle: 'Website für Elektriker – Webdesign für Elektrobetriebe',
    description:
      'Webdesign für Elektriker und Elektrobetriebe: Websites für Photovoltaik, Wallbox, Smart Home und Gebäudetechnik, die passende Anfragen bringen und Elektroniker ansprechen.',
    h1: 'Websites für <em>Elektriker</em>, die PV, Wallbox und Gebäudetechnik verkaufen.',
    lead: 'Für Elektrobetriebe, die von Privatkunden und Gewerbe gezielt für ihre lukrativen Leistungen angefragt werden wollen, nicht nur für die defekte Steckdose.',
    tldr:
      'Ben Ulmer entwickelt Websites für Elektriker und Elektrobetriebe. Schwerpunkte sind Leistungsseiten für Photovoltaik, Speicher, Wallbox, Smart Home und E-Check, getrennte Wege für Privat- und Gewerbekunden, eine Anfragestrecke mit den wichtigsten technischen Eckdaten und ein Recruiting-Bereich für Elektroniker.',
    problems: [
      'Die Website zeigt „alles rund um Elektro“, aber nichts überzeugend',
      'PV- und Wallbox-Interessenten landen bei Vergleichsportalen',
      'Gewerbekunden finden keine Infos zu Prüfungen und Wartung',
      'Anfragen ohne Zählerschrank-Foto oder Dachdaten',
      'Elektroniker und Azubis sind kaum zu finden',
    ],
    solutions: [
      'Eigene Seiten für PV, Speicher, Wallbox, Smart Home und E-Check',
      'Getrennte Wege für Privatkunden und Gewerbe',
      'Formular mit Dachfläche, Verbrauch und Foto vom Zählerschrank',
      'Referenzen mit echten Anlagen aus Ihrer Region',
      'Recruiting-Seite für Elektroniker und Azubis',
    ],
    blocks: [
      { t: 'Photovoltaik ohne Portal-Gefühl', d: 'Ablauf, Komponenten, Speicher, Wartung: alles verständlich erklärt und mit Ihren Anlagen belegt. So unterscheiden Sie sich klar von anonymen Vergleichsportalen.' },
      { t: 'Wallbox und E-Mobilität', d: 'Eine kompakte Seite für alle, die eine Wallbox brauchen: Voraussetzungen, Ablauf, typische Fragen und ein kurzer Weg zum Termin.' },
      { t: 'Gewerbe & Prüfungen', d: 'E-Check, DGUV-Prüfungen, Wartungsverträge: Für Gewerbekunden zählen Verlässlichkeit und klare Abläufe. Dafür gibt es einen eigenen, sachlichen Bereich.' },
      { t: 'Technische Eckdaten vorab', d: 'Dachausrichtung, Jahresverbrauch, Fotos vom Zählerschrank: Das Formular holt ab, was Sie für eine erste Einschätzung brauchen.' },
      { t: 'Recruiting für Elektroniker', d: 'Moderne Projekte, Weiterbildung, Firmenwagen, Teamkultur: zeigen statt behaupten und Bewerbung ohne Anschreiben.' },
      { t: 'Sichtbar bei konkreten Suchen', d: 'Ob „Wallbox installieren lassen“ oder „Elektriker für Gewerbe“: Jede Leistung bekommt Inhalte für die Fragen, die Kunden wirklich stellen.' },
    ],
    questions: [
      { q: 'Lohnt sich ein Stromspeicher zu meiner PV-Anlage?', need: 'Ehrliche Einordnung und Beratungstermin statt Pauschalversprechen' },
      { q: 'Was brauche ich für eine Wallbox in der Garage?', need: 'Voraussetzungen, Ablauf, Anfrage mit Foto vom Zählerschrank' },
      { q: 'Wer macht DGUV-Prüfungen für meinen Betrieb?', need: 'Gewerbebereich, Prüfumfang, direkter Ansprechpartner' },
      { q: 'Elektriker für Smart Home in meiner Nähe?', need: 'Beispiele, Einzugsgebiet, unkomplizierte Anfrage' },
    ],
    leistungen: ['Photovoltaik', 'Stromspeicher', 'Wallbox', 'Smart Home', 'E-Check & DGUV', 'Elektroinstallation'],
    faqs: [
      { q: 'Sollte ich Privat- und Gewerbekunden getrennt ansprechen?', a: 'In den meisten Fällen ja. Privatkunden suchen Beratung und Vertrauen, Gewerbekunden Verlässlichkeit, Nachweise und klare Abläufe. Getrennte Bereiche machen beide Zielgruppen schneller sicher.' },
      { q: 'Wie hebe ich mich bei Photovoltaik von Vergleichsportalen ab?', a: 'Mit echten Anlagen aus Ihrer Region, einem klaren Ablauf und einem persönlichen Ansprechpartner. Portale können das nicht zeigen. Genau das macht Ihre Seite sichtbar.' },
      { q: 'Kann die Website auch Wartungsverträge verkaufen?', a: 'Ja. Eine eigene Seite für Wartung und Prüfungen mit klarem Leistungsumfang ist oft der einfachste Weg zu planbaren, wiederkehrenden Aufträgen.' },
      { q: 'Können Sie mehr Aufträge garantieren?', a: common.noPromise },
    ],
  },
  {
    slug: 'dachdecker',
    name: 'Dachdecker',
    label: 'Dach & Zimmerei',
    icon: 'dach',
    seoTitle: 'Website für Dachdecker – Webdesign für Dach & Zimmerei',
    description:
      'Webdesign für Dachdecker und Zimmereien: Websites für Dachsanierung, Dämmung, Dachfenster und Reparatur, die vorqualifizierte Anfragen und Bewerbungen bringen.',
    h1: 'Websites für <em>Dachdecker</em>, die Sanierungen statt nur Reparaturen bringen.',
    lead: 'Für Dachdecker und Zimmereien, die bei großen Projekten wie Dachsanierung und Dämmung gezielt angefragt werden wollen.',
    tldr:
      'Ben Ulmer entwickelt Websites für Dachdecker und Zimmereien. Schwerpunkte sind Leistungsseiten für Dachsanierung, Dämmung, Dachfenster, Flachdach und Reparatur, ausdrucksstarke Projektgalerien, verständliche Infos zu Ablauf und Förderung, eine Anfragestrecke mit Fotos sowie ein Recruiting-Bereich.',
    problems: [
      'Viele Anfragen für kleine Reparaturen, wenige für Sanierungen',
      'Kunden verstehen nicht, warum eine Sanierung ihren Preis hat',
      'Starke Projekte verstecken sich in einer unsortierten Galerie',
      'Anfragen ohne Dachfotos, Baujahr oder Dachfläche',
      'Gesellen und Azubis sind kaum zu bekommen',
    ],
    solutions: [
      'Eigene Seiten für Sanierung, Dämmung, Dachfenster und Flachdach',
      'Projektgalerie mit Vorher-nachher und kurzer Projektgeschichte',
      'Verständliche Erklärung von Ablauf, Material und Förderung',
      'Anfrageformular mit Fotos, Baujahr und gewünschtem Zeitraum',
      'Recruiting-Seite, die Lust auf das Handwerk macht',
    ],
    blocks: [
      { t: 'Dachsanierung verständlich', d: 'Wann ist eine Sanierung sinnvoll, wie läuft sie ab, wie lange ist das Haus eine Baustelle? Wer das verständlich erklärt, wird als Experte wahrgenommen und nicht nach Preis verglichen.' },
      { t: 'Projekte, die überzeugen', d: 'Vorher-nachher-Bilder, Drohnenaufnahmen und kurze Projektgeschichten zeigen Qualität, die man auf den ersten Blick sieht.' },
      { t: 'Reparatur und Sturmschaden', d: 'Ein eigener, schneller Weg für dringende Fälle, damit diese Anfragen nicht mit geplanten Sanierungen durcheinander geraten.' },
      { t: 'Energie und Förderung', d: 'Dämmung und Energieeffizienz sind starke Kaufgründe. Ein klarer Überblick zeigt, dass Sie auch beim Thema Förderung kompetent begleiten.' },
      { t: 'Arbeitgeber mit Ausblick', d: 'Teamfotos auf dem Dach, Ausrüstung, Weiterbildung: Ein Recruiting-Bereich, der zeigt, warum man gerade bei Ihnen arbeiten will.' },
      { t: 'Lokal gefunden werden', d: 'Inhalte für Ihr Einzugsgebiet und ein gepflegtes Google-Unternehmensprofil, damit Sie bei „Dachdecker in der Nähe“ sichtbar sind.' },
    ],
    questions: [
      { q: 'Muss mein Dach saniert werden oder reicht eine Reparatur?', need: 'Typische Anzeichen, Vor-Ort-Termin, Anfrage mit Fotos' },
      { q: 'Gibt es Förderung für die Dachdämmung?', need: 'Verständlicher Überblick und Begleitung bei der Antragstellung' },
      { q: 'Wie läuft eine Dachsanierung ab?', need: 'Ablauf in Schritten, Gerüst, Wetter, Ansprechpartner' },
      { q: 'Dachdecker für Sturmschaden in der Nähe?', need: 'Schneller Kontaktweg, Einzugsgebiet, Erreichbarkeit' },
    ],
    leistungen: ['Dachsanierung', 'Dachdämmung', 'Dachfenster', 'Flachdach', 'Reparatur & Sturmschaden', 'Zimmerei & Holzbau'],
    faqs: [
      { q: 'Wie bekomme ich mehr Anfragen für Sanierungen statt Reparaturen?', a: 'Indem Sanierung und Dämmung eigene, ausführliche Seiten bekommen, die Ablauf, Nutzen und Förderung erklären und mit Projekten belegen. Reparaturen bekommen einen eigenen, kurzen Weg. So landen die Anfragen dort, wo sie hingehören.' },
      { q: 'Brauche ich professionelle Fotos?', a: 'Gute Fotos machen bei Dachprojekten viel aus. Oft reichen gezielt geplante Aufnahmen von Baustellen und Team. Auf Wunsch organisieren wir einen Fotografen oder Drohnenaufnahmen.' },
      { q: 'Kann ich Projekte später selbst ergänzen?', a: 'Ja. Auf Wunsch bekommt die Website einen einfachen Bereich, in dem Sie neue Projekte mit Bildern selbst einstellen können.' },
      { q: 'Können Sie garantieren, dass mehr Sanierungsanfragen kommen?', a: common.noPromise },
    ],
  },
  {
    slug: 'maler',
    name: 'Maler & Stuckateure',
    label: 'Maler & Stuckateur',
    icon: 'maler',
    seoTitle: 'Website für Maler & Stuckateure – Webdesign für Malerbetriebe',
    description:
      'Webdesign für Malerbetriebe und Stuckateure: Websites für Fassade, Innenraum, Wärmedämmung und Gewerbe, die hochwertige Anfragen bringen statt reiner Preisvergleiche.',
    h1: 'Websites für <em>Maler und Stuckateure</em>, die Qualität sichtbar machen.',
    lead: 'Für Maler- und Stuckateurbetriebe, die nicht über den Quadratmeterpreis verglichen, sondern für Qualität und Zuverlässigkeit gewählt werden wollen.',
    tldr:
      'Ben Ulmer entwickelt Websites für Malerbetriebe und Stuckateure. Schwerpunkte sind Seiten für Fassade, Innenraumgestaltung, Wärmedämmverbundsysteme und Gewerbeobjekte, eine starke Projektgalerie, ein klarer Ablauf, der Sorgen um Schmutz und Termine nimmt, und eine Anfragestrecke mit Fotos und Flächenangaben.',
    problems: [
      'Kunden vergleichen nur den Quadratmeterpreis',
      'Die Galerie zeigt schöne Bilder, erzählt aber nichts',
      'Hausverwaltungen und Gewerbe finden keinen passenden Bereich',
      'Anfragen ohne Fläche, Fotos oder Zeitraum',
      'Gute Maler und Azubis sind schwer zu finden',
    ],
    solutions: [
      'Eigene Seiten für Fassade, Innenraum, Dämmung und Gewerbe',
      'Projekte mit Vorher-nachher und kurzer Geschichte',
      'Ein klarer Ablauf, der Sorgen um Schmutz und Termine nimmt',
      'Anfrageformular mit Fläche, Fotos und Wunschzeitraum',
      'Recruiting-Seite, die Handwerk und Team zeigt',
    ],
    blocks: [
      { t: 'Fassade als Aushängeschild', d: 'Eine Fassade ist eine große Entscheidung. Farbwirkung, Materialien, Ablauf und Beispiele aus der Region helfen Kunden, sich sicher zu entscheiden.' },
      { t: 'Sauber, pünktlich, ordentlich', d: 'Die größte Sorge vieler Kunden ist nicht der Preis, sondern Dreck und Chaos. Ein klar beschriebener Ablauf mit Abdecken, Zeitplan und Endreinigung nimmt genau diese Sorge.' },
      { t: 'Gewerbe & Hausverwaltung', d: 'Treppenhäuser, Büros, Wohnanlagen: Ein eigener Bereich mit Referenzen und Ansprechpartner spricht Auftraggeber an, die regelmäßig vergeben.' },
      { t: 'Gestaltung und Technik', d: 'Kreative Techniken, Stuck, Spachtelputz oder Dämmung: Wer zeigt, was er kann, wird für die besonderen Projekte angefragt.' },
      { t: 'Anfragen mit allen Infos', d: 'Räume oder Fläche, Fotos, gewünschter Zeitraum, bewohnt oder leer: So können Sie schnell einschätzen, ob und wann das Projekt passt.' },
      { t: 'Recruiting mit Farbe', d: 'Echte Einblicke ins Team und in schöne Projekte. Malerinnen und Maler wollen sehen, woran sie arbeiten werden.' },
    ],
    questions: [
      { q: 'Was sollte ich bei einem Fassadenanstrich beachten?', need: 'Beratung zu Farbe, Material, Zeitpunkt und Ablauf' },
      { q: 'Wie lange ist meine Wohnung beim Streichen belegt?', need: 'Klarer Ablauf, Schutzmaßnahmen, Planung mit dem Kunden' },
      { q: 'Lohnt sich eine Fassadendämmung?', need: 'Ehrliche Einordnung und Hinweis auf Fördermöglichkeiten' },
      { q: 'Malerbetrieb für Hausverwaltungen in der Region?', need: 'Gewerbebereich, Referenzen, direkter Ansprechpartner' },
    ],
    leistungen: ['Fassade', 'Innenräume', 'Wärmedämmung', 'Stuck & Putz', 'Kreativtechniken', 'Gewerbe & Hausverwaltungen'],
    faqs: [
      { q: 'Wie komme ich weg vom Preisvergleich pro Quadratmeter?', a: 'Indem die Website zeigt, was Sie anders machen: Beratung, Sorgfalt, Ablauf und Ergebnis. Wer das überzeugend sieht, fragt nicht zuerst nach dem billigsten Angebot, sondern nach einem Termin.' },
      { q: 'Lohnt sich ein eigener Bereich für Hausverwaltungen?', a: 'Wenn Sie gerne für Wohnanlagen und Gewerbe arbeiten, ja. Diese Auftraggeber vergeben regelmäßig und suchen Verlässlichkeit, Referenzen und einen festen Ansprechpartner.' },
      { q: 'Kann ich neue Projekte selbst einstellen?', a: 'Ja, auf Wunsch mit einem einfachen Bereich, in dem Sie Bilder und kurze Beschreibungen selbst ergänzen.' },
      { q: 'Können Sie mehr Aufträge garantieren?', a: common.noPromise },
    ],
  },
  {
    slug: 'schreiner',
    name: 'Schreiner & Tischler',
    label: 'Schreinerei',
    icon: 'schreiner',
    seoTitle: 'Website für Schreiner & Tischler – Webdesign für Schreinereien',
    description:
      'Webdesign für Schreinereien und Tischlereien: Websites für Küchen, Einbaumöbel, Innenausbau und Objektbau, die Kunden mit Anspruch ansprechen und passende Anfragen bringen.',
    h1: 'Websites für <em>Schreinereien</em>, die Maßarbeit verkaufen.',
    lead: 'Für Schreinereien und Tischlereien, deren Arbeit für sich spricht, deren Website das aber noch nicht tut.',
    tldr:
      'Ben Ulmer entwickelt Websites für Schreinereien und Tischlereien. Schwerpunkte sind Seiten für Küchen, Einbaumöbel, Innenausbau, Türen und Objektbau, eine hochwertige Projektdarstellung, ein klarer Weg von der Idee zum Möbel und eine Anfragestrecke mit Maßen, Fotos und Inspirationen.',
    problems: [
      'Kunden halten Maßanfertigung für unbezahlbar und fragen gar nicht erst',
      'Projekte werden gezeigt, aber der Weg dorthin bleibt unklar',
      'Anfragen ohne Maße, Fotos oder Vorstellungen',
      'Objekt- und Gewerbekunden finden keinen passenden Einstieg',
      'Gute Schreiner und Azubis gehen in die Industrie',
    ],
    solutions: [
      'Eigene Seiten für Küche, Einbaumöbel, Innenausbau und Objekt',
      'Projektgeschichten von der Skizze bis zum fertigen Möbel',
      'Ein klarer Ablauf, der zeigt, wie Maßarbeit entsteht',
      'Anfrageformular mit Maßen, Fotos und Inspirationsbildern',
      'Recruiting-Seite, die Handwerkskunst und Werkstatt zeigt',
    ],
    blocks: [
      { t: 'Maßarbeit begreifbar machen', d: 'Vom ersten Gespräch über Aufmaß und Entwurf bis zur Montage: Ein klarer Ablauf nimmt die Unsicherheit und zeigt, warum Maßanfertigung ihren Wert hat.' },
      { t: 'Projekte mit Geschichte', d: 'Skizze, Material, Detailaufnahmen, fertiger Raum: Projektgeschichten verkaufen besser als jede Bildergalerie.' },
      { t: 'Küchen und Einbaumöbel', d: 'Eigene Seiten für Ihre stärksten Leistungen sprechen Kunden an, die genau das suchen, und werden für diese Suchen gefunden.' },
      { t: 'Objekt- und Ladenbau', d: 'Architekten, Praxen und Gewerbe suchen Verlässlichkeit, Kapazität und Referenzen. Ein eigener Bereich spricht ihre Sprache.' },
      { t: 'Inspiration im Formular', d: 'Kunden können Maße, Fotos vom Raum und Inspirationsbilder direkt mitschicken. Das spart Termine und zeigt Ihnen sofort, worum es geht.' },
      { t: 'Werkstatt als Arbeitgeber', d: 'Maschinen, Materialien, Projekte und Team: Zeigen Sie Schreinerinnen und Schreinern, warum Handwerk bei Ihnen mehr ist als Serienfertigung.' },
    ],
    questions: [
      { q: 'Lohnt sich eine Küche vom Schreiner?', need: 'Unterschiede zum Küchenstudio, Beispiele, Beratungstermin' },
      { q: 'Wie läuft ein Einbauschrank nach Maß ab?', need: 'Ablauf von Aufmaß bis Montage, Anfrage mit Maßen und Fotos' },
      { q: 'Schreinerei für Ladenbau in der Region?', need: 'Objektbereich, Referenzen, Ansprechpartner' },
      { q: 'Kann ein Schreiner auch alte Möbel aufarbeiten?', need: 'Leistungsübersicht und einfache Anfrage mit Fotos' },
    ],
    leistungen: ['Küchen', 'Einbaumöbel', 'Innenausbau', 'Türen & Treppen', 'Objekt- & Ladenbau', 'Restaurierung'],
    faqs: [
      { q: 'Wie zeige ich, dass Maßarbeit ihren Preis wert ist?', a: 'Mit Projektgeschichten, Details und einem transparenten Ablauf. Wer sieht, wie viel Planung und Handwerk in einem Möbel steckt, versteht den Wert und kommt mit realistischen Erwartungen in das Gespräch.' },
      { q: 'Sollten Privat- und Objektkunden getrennt angesprochen werden?', a: 'Meist ja. Privatkunden suchen Inspiration und Vertrauen, Objektkunden Kapazität, Termintreue und Referenzen. Getrennte Bereiche machen beide schneller sicher.' },
      { q: 'Kann ich neue Projekte selbst ergänzen?', a: 'Ja, auf Wunsch mit einem einfachen Bereich für neue Projekte mit Bildern und kurzer Beschreibung.' },
      { q: 'Können Sie mehr Anfragen garantieren?', a: common.noPromise },
    ],
  },
  {
    slug: 'bau',
    name: 'Bauunternehmen',
    label: 'Bau & Sanierung',
    icon: 'bau',
    seoTitle: 'Website für Bauunternehmen – Webdesign für Bau & Sanierung',
    description:
      'Webdesign für Bauunternehmen und Sanierungsbetriebe: Websites für Neubau, Umbau, Sanierung und Gewerbebau, die Bauherren Vertrauen geben und Fachkräfte gewinnen.',
    h1: 'Websites für <em>Bauunternehmen</em>, die Bauherren Sicherheit geben.',
    lead: 'Für Bau- und Sanierungsbetriebe, bei denen jede Anfrage ein großes Projekt sein kann und Vertrauen alles entscheidet.',
    tldr:
      'Ben Ulmer entwickelt Websites für Bauunternehmen und Sanierungsbetriebe. Schwerpunkte sind Seiten für Neubau, Umbau, Kernsanierung und Gewerbebau, ein transparenter Ablauf vom Erstgespräch bis zur Übergabe, Referenzprojekte mit Fakten, eine Anfragestrecke mit Projektdaten und ein Recruiting-Bereich für Bauarbeiter, Poliere und Azubis.',
    problems: [
      'Bauherren haben Angst vor Kostenexplosion und Verzögerung',
      'Referenzen zeigen Bilder, aber keine Fakten zum Projekt',
      'Anfragen ohne Grundstück, Pläne oder Zeitrahmen',
      'Gewerbe- und Privatkunden werden gleich angesprochen',
      'Fachkräfte und Azubis bleiben aus',
    ],
    solutions: [
      'Eigene Seiten für Neubau, Umbau, Sanierung und Gewerbebau',
      'Transparenter Ablauf vom Erstgespräch bis zur Übergabe',
      'Referenzprojekte mit Fakten, Bildern und Kundenstimme',
      'Anfragestrecke mit Projektart, Ort, Plänen und Zeitraum',
      'Recruiting-Seite für Baustelle, Bauleitung und Ausbildung',
    ],
    blocks: [
      { t: 'Sicherheit statt Bauchschmerzen', d: 'Die größte Angst von Bauherren sind Kosten und Termine. Ein klarer Ablauf, feste Ansprechpartner und offene Kommunikation stehen deshalb ganz vorne.' },
      { t: 'Referenzen mit Fakten', d: 'Projektart, Umfang, Besonderheiten, Ergebnis und eine Stimme des Bauherrn: So werden Referenzen zum stärksten Verkaufsargument.' },
      { t: 'Sanierung im Bestand', d: 'Kernsanierung, Umbau, Anbau: Eigene Seiten beantworten die typischen Fragen und zeigen, dass Sie Altbau und Bestand beherrschen.' },
      { t: 'Gewerbe und öffentliche Auftraggeber', d: 'Kapazitäten, Zertifizierungen, Referenzen und Ansprechpartner: ein sachlicher Bereich für Auftraggeber, die nach klaren Kriterien vergeben.' },
      { t: 'Anfragen mit Projektdaten', d: 'Projektart, Ort, Grundstück, Pläne vorhanden, gewünschter Zeitraum: So sehen Sie auf einen Blick, ob das Projekt zu Ihnen passt.' },
      { t: 'Recruiting für die Baustelle', d: 'Team, Maschinen, Projekte, Entwicklungschancen: echte Einblicke für Maurer, Poliere, Bauleiter und Azubis.' },
    ],
    questions: [
      { q: 'Wie läuft eine Kernsanierung ab?', need: 'Ablauf, Planung, Ansprechpartner, Beispiele' },
      { q: 'Wie finde ich ein zuverlässiges Bauunternehmen?', need: 'Referenzen, Nachweise, Bewertungen, transparenter Ablauf' },
      { q: 'Was muss ich vor einem Anbau klären?', need: 'Hilfreiche Checkliste und einfacher Weg zum Erstgespräch' },
      { q: 'Bauunternehmen für Gewerbebau in der Region?', need: 'Gewerbebereich, Kapazitäten, Referenzen' },
    ],
    leistungen: ['Neubau', 'Umbau & Anbau', 'Kernsanierung', 'Rohbau', 'Gewerbebau', 'Außenanlagen'],
    faqs: [
      { q: 'Wie nehme ich Bauherren die Angst vor Kosten und Verzögerungen?', a: 'Mit Transparenz: ein klar beschriebener Ablauf, feste Ansprechpartner, ehrliche Kommunikation und Referenzen, in denen Bauherren selbst zu Wort kommen. Das wirkt stärker als jedes Werbeversprechen.' },
      { q: 'Brauche ich getrennte Bereiche für Privat und Gewerbe?', a: 'Wenn Sie beide Zielgruppen bedienen, ja. Bauherren suchen Sicherheit und Begleitung, Gewerbekunden Kapazität, Nachweise und Verlässlichkeit.' },
      { q: 'Kann die Website bei der Personalsuche helfen?', a: 'Ja. Eine Recruiting-Seite mit echten Einblicken und einfacher Bewerbung per Handy senkt die Hürde deutlich. Kombiniert mit Meta Ads erreichen Sie auch Fachkräfte, die gerade nicht aktiv suchen.' },
      { q: 'Können Sie mehr Projekte garantieren?', a: common.noPromise },
    ],
  },
  {
    slug: 'fliesenleger',
    name: 'Fliesenleger',
    label: 'Fliesen & Bad',
    icon: 'fliesen',
    seoTitle: 'Website für Fliesenleger – Webdesign für Fliesen, Naturstein & Bad',
    description:
      'Webdesign für Fliesenleger: Websites für Badsanierung, Großformat, Naturstein und Terrassen, die mit Bildern überzeugen und vorqualifizierte Anfragen bringen. Stuttgart & deutschlandweit.',
    h1: 'Websites für <em>Fliesenleger</em>, deren Arbeit man sehen will.',
    lead: 'Für Fliesen- und Natursteinbetriebe, deren Qualität sich erst im Detail zeigt und die mehr Badprojekte statt Kleinstaufträge wollen.',
    tldr:
      'Ben Ulmer Webdesign entwickelt Websites für Fliesenleger und Natursteinbetriebe. Im Fokus stehen große Projektbilder mit Details, eigene Seiten für Badsanierung, Großformatfliesen, Naturstein und Terrassen, eine Anfragestrecke mit Raumgröße, Wunschmaterial und Fotos sowie ein Recruiting-Bereich für Fliesenleger und Azubis.',
    problems: [
      'Die Qualität Ihrer Arbeit geht auf kleinen Handyfotos unter',
      'Kunden vergleichen nur den Quadratmeterpreis',
      'Viele Anfragen für Reparaturen, wenige für komplette Bäder',
      'Anfragen ohne Maße, Fotos oder Materialwunsch',
      'Gute Fliesenleger sind schwer zu finden',
    ],
    solutions: [
      'Projektgalerie mit Detailaufnahmen: Fugenbild, Kanten, Übergänge',
      'Eigene Seiten für Bad, Großformat, Naturstein und Terrasse',
      'Erklärung, warum Untergrund und Abdichtung den Unterschied machen',
      'Anfragestrecke mit Raumgröße, Material und Foto-Upload',
      'Recruiting-Seite für Fliesenleger und Azubis',
    ],
    blocks: [
      { t: 'Details, die verkaufen', d: 'Saubere Fugen, exakte Gehrungen, bodengleiche Duschen: Große Bilder mit Nahaufnahmen zeigen, was der Billiganbieter nicht kann.' },
      { t: 'Qualität erklärt', d: 'Abdichtung, Untergrund, Gefälle: kurz und verständlich erklärt, warum sich gute Arbeit lohnt. So verschiebt sich das Gespräch vom Preis zur Qualität.' },
      { t: 'Großformat und Naturstein', d: 'Eigene Seiten für anspruchsvolle Arbeiten sprechen genau die Kunden an, die bereit sind, für Qualität zu investieren.' },
      { t: 'Vorqualifizierte Anfragen', d: 'Raum, ungefähre Fläche, Materialwunsch, Zeitraum und Fotos: Sie sehen sofort, ob das Projekt passt, und sparen sich unnötige Besichtigungen.' },
      { t: 'Zusammenarbeit mit anderen Gewerken', d: 'Für Bauträger, Architekten und SHK-Betriebe ein eigener Bereich: Kapazitäten, Referenzen und direkter Ansprechpartner.' },
      { t: 'Recruiting für Fliesenleger', d: 'Team, Projekte, Werkzeug, Arbeitszeiten: echte Einblicke und eine Bewerbung per Handy in wenigen Minuten.' },
    ],
    questions: [
      { q: 'Was ist bei großformatigen Fliesen zu beachten?', need: 'Verständliche Erklärung zu Untergrund, Verlegung und Planung' },
      { q: 'Bodengleiche Dusche nachträglich einbauen?', need: 'Voraussetzungen, Ablauf, Beispiele' },
      { q: 'Fliesenleger für Badsanierung in der Nähe?', need: 'Einzugsgebiet, Referenzen, direkter Weg zur Anfrage' },
      { q: 'Naturstein oder Feinsteinzeug auf der Terrasse?', need: 'Ehrlicher Vergleich und Beratung' },
    ],
    leistungen: ['Badsanierung', 'Bodengleiche Dusche', 'Großformatfliesen', 'Naturstein', 'Terrasse & Balkon', 'Abdichtung'],
    faqs: [
      { q: 'Wie hebe ich mich als Fliesenleger vom Preiswettbewerb ab?', a: 'Indem Sie zeigen und erklären, was Qualität ausmacht: Detailbilder, verständliche Infos zu Untergrund und Abdichtung und Referenzen mit Kundenstimme. Wer den Unterschied versteht, vergleicht weniger über den Preis.' },
      { q: 'Lohnen sich eigene Seiten für einzelne Leistungen?', a: 'Ja. Wer „bodengleiche Dusche“ oder „Großformatfliesen“ sucht, hat ein konkretes Vorhaben. Eine eigene Seite beantwortet genau diese Fragen und wird dafür bei Google und in KI-Suchen leichter gefunden.' },
      { q: 'Können Kunden Fotos vom Raum mitschicken?', a: 'Ja. Das Anfrageformular erlaubt Foto-Uploads. So können Sie Aufwand und Zustand besser einschätzen, bevor Sie vor Ort sind.' },
      { q: 'Können Sie mehr Badprojekte garantieren?', a: common.noPromise },
    ],
  },
  {
    slug: 'zimmerei',
    name: 'Zimmereien',
    label: 'Zimmerei & Holzbau',
    icon: 'zimmerei',
    seoTitle: 'Website für Zimmereien – Webdesign für Holzbau, Dachstuhl & Aufstockung',
    description:
      'Webdesign für Zimmereien und Holzbaubetriebe: Websites für Holzhaus, Aufstockung, Carport und Dachstuhl, die Bauherren überzeugen und Zimmerer gewinnen. Stuttgart & deutschlandweit.',
    h1: 'Websites für <em>Zimmereien</em>, die Holzbau greifbar machen.',
    lead: 'Für Zimmerei- und Holzbaubetriebe, die mehr anspruchsvolle Projekte wie Aufstockung, Anbau oder Holzhaus gewinnen und Zimmerer begeistern wollen.',
    tldr:
      'Ben Ulmer Webdesign entwickelt Websites für Zimmereien und Holzbaubetriebe. Schwerpunkte sind eigene Seiten für Holzhaus, Aufstockung, Anbau, Dachstuhl und Carport, Projektreferenzen mit Bauablauf, verständliche Infos zu Holz als Baustoff, eine Anfragestrecke mit Projektdaten und ein Recruiting-Bereich für Zimmerer und Azubis.',
    problems: [
      'Bauherren wissen nicht, was im Holzbau alles möglich ist',
      'Große Projekte wie Aufstockungen tauchen online kaum auf',
      'Anfragen für Kleinigkeiten statt für Anbauten und Holzhäuser',
      'Referenzen ohne Einblick in Planung und Bauablauf',
      'Zimmerer und Azubis gehen zu größeren Betrieben',
    ],
    solutions: [
      'Eigene Seiten für Holzhaus, Aufstockung, Anbau und Dachstuhl',
      'Projektreferenzen mit Bauphasen, Fakten und Bauherrenstimme',
      'Verständliche Infos zu Holzbau, Bauzeit und Nachhaltigkeit',
      'Anfragestrecke mit Projektart, Ort, Plänen und Zeitraum',
      'Recruiting-Seite, die das Handwerk zeigt, wie es ist',
    ],
    blocks: [
      { t: 'Holzbau, der begeistert', d: 'Große Bilder vom Abbund bis zum fertigen Gebäude zeigen Handwerk, das man sonst nur auf der Baustelle sieht. Das schafft Begeisterung und Vertrauen.' },
      { t: 'Aufstockung und Anbau', d: 'Mehr Wohnraum ohne neues Grundstück: Eigene Seiten erklären Möglichkeiten, Ablauf und Voraussetzungen und sprechen Eigentümer mit konkretem Bedarf an.' },
      { t: 'Bauablauf transparent', d: 'Planung, Vorfertigung, Montage: Ein klarer Ablauf zeigt Bauherren, wie schnell und sauber Holzbau sein kann.' },
      { t: 'Vorqualifizierte Anfragen', d: 'Projektart, Ort, Pläne vorhanden, gewünschter Zeitraum: Sie sehen sofort, welche Anfragen zu Ihren Kapazitäten passen.' },
      { t: 'Nachhaltigkeit glaubwürdig', d: 'Regionales Holz, Energieeffizienz, Bauweise: sachlich erklärt, ohne leere Öko-Floskeln.' },
      { t: 'Recruiting für Zimmerer', d: 'Projekte, Team, Maschinen, Weiterbildung: echte Einblicke für Zimmerer, Meister und Azubis und eine einfache Bewerbung per Handy.' },
    ],
    questions: [
      { q: 'Kann man unser Haus in Holzbauweise aufstocken?', need: 'Voraussetzungen, Ablauf, Beispiele, Weg zur Vor-Ort-Prüfung' },
      { q: 'Wie lange dauert ein Anbau in Holzbauweise?', need: 'Ehrliche Einordnung des Ablaufs ohne feste Zusagen' },
      { q: 'Zimmerei für neuen Dachstuhl in der Nähe?', need: 'Einzugsgebiet, Referenzen, direkte Anfrage' },
      { q: 'Holzhaus oder Massivhaus?', need: 'Sachlicher Vergleich und Beratung' },
    ],
    leistungen: ['Holzhaus', 'Aufstockung', 'Anbau', 'Dachstuhl', 'Carport & Terrassendach', 'Energetische Sanierung'],
    faqs: [
      { q: 'Wie zeige ich, dass wir mehr als Dachstühle bauen?', a: 'Mit eigenen Seiten für jedes Leistungsfeld und Referenzen, die den ganzen Ablauf zeigen. So verstehen Bauherren, dass Sie auch Aufstockungen, Anbauten oder ganze Häuser realisieren.' },
      { q: 'Warum eigene Seiten für Aufstockung und Anbau?', a: 'Weil Eigentümer genau danach suchen und viele Fragen haben. Eine eigene Seite kann diese Fragen beantworten und wird bei Google und in KI-Suchen für genau diese Suchen leichter gefunden.' },
      { q: 'Kann die Website bei der Suche nach Zimmerern helfen?', a: 'Ja. Eine Recruiting-Seite mit echten Einblicken und einer Bewerbung per Handy senkt die Hürde deutlich. Mit Meta Ads erreichen Sie zusätzlich Fachkräfte, die gerade nicht aktiv suchen.' },
      { q: 'Können Sie mehr Aufträge garantieren?', a: common.noPromise },
    ],
  },
  {
    slug: 'garten-und-landschaftsbau',
    name: 'Garten- und Landschaftsbau',
    label: 'GaLaBau',
    icon: 'galabau',
    seoTitle: 'Website für Garten- und Landschaftsbau – Webdesign für GaLaBau-Betriebe',
    description:
      'Webdesign für Garten- und Landschaftsbau: Websites für Gartengestaltung, Pflasterarbeiten, Teichbau und Pflege, die mit Bildern verkaufen und passende Anfragen bringen. Stuttgart & deutschlandweit.',
    h1: 'Websites für <em>Garten- und Landschaftsbauer</em>, die Lust auf den Garten machen.',
    lead: 'Für GaLaBau-Betriebe, die mehr Gestaltungsprojekte statt reiner Pflegeaufträge wollen und Mitarbeiter für die Saison suchen.',
    tldr:
      'Ben Ulmer Webdesign entwickelt Websites für Betriebe im Garten- und Landschaftsbau. Im Fokus stehen Vorher-nachher-Projekte, eigene Seiten für Gartengestaltung, Pflaster- und Natursteinarbeiten, Teich, Zaun und Pflege, eine Anfragestrecke mit Grundstücksgröße, Wünschen und Fotos sowie ein Recruiting-Bereich für Landschaftsgärtner und Azubis.',
    problems: [
      'Viele Anfragen für Heckenschnitt, wenige für Neugestaltung',
      'Gartenbilder ohne Vorher-nachher wirken beliebig',
      'Kunden haben keine Vorstellung vom Budget und Ablauf',
      'Anfragen ohne Fläche, Fotos oder Wunschzeitraum',
      'In der Saison fehlen Mitarbeiter',
    ],
    solutions: [
      'Vorher-nachher-Projekte, die Lust auf Veränderung machen',
      'Eigene Seiten für Gestaltung, Pflaster, Naturstein, Teich und Pflege',
      'Klarer Ablauf von der Planung bis zur Fertigstellung',
      'Anfragestrecke mit Grundstück, Wünschen und Foto-Upload',
      'Recruiting-Seite für Landschaftsgärtner und Azubis',
    ],
    blocks: [
      { t: 'Vorher-nachher, das verkauft', d: 'Nichts überzeugt im GaLaBau so wie die Verwandlung eines Gartens. Gegenüberstellungen zeigen, was möglich ist, und wecken den Wunsch nach dem eigenen Projekt.' },
      { t: 'Gestaltung statt nur Pflege', d: 'Eigene Seiten für Neugestaltung, Terrassen, Wege und Wasser sprechen Kunden an, die investieren wollen, und lenken Anfragen in die richtige Richtung.' },
      { t: 'Ablauf, der Sicherheit gibt', d: 'Beratung, Planung, Umsetzung, Pflege: Ein klarer Ablauf nimmt Kunden die Unsicherheit vor dem ersten großen Gartenprojekt.' },
      { t: 'Vorqualifizierte Anfragen', d: 'Grundstücksgröße, Wünsche, Zeitraum und Fotos: So sehen Sie schon vor dem Termin, ob das Projekt passt.' },
      { t: 'Gewerbe und Hausverwaltungen', d: 'Ein eigener Bereich für Pflegeverträge mit Gewerbe und Wohnanlagen: planbare Aufträge über das ganze Jahr.' },
      { t: 'Recruiting für die Saison', d: 'Team, Fahrzeuge, Projekte, Arbeitszeiten: echte Einblicke und eine Bewerbung per Handy, auch für Quereinsteiger.' },
    ],
    questions: [
      { q: 'Was kostet ungefähr eine neue Terrasse?', need: 'Faktoren, die den Aufwand bestimmen, und ein einfacher Weg zur Einschätzung' },
      { q: 'Gartenbauer für Neugestaltung in der Nähe?', need: 'Einzugsgebiet, Referenzen, direkte Anfrage' },
      { q: 'Pflaster oder Naturstein für die Einfahrt?', need: 'Ehrlicher Vergleich und Beratung' },
      { q: 'Wer übernimmt die Gartenpflege für unsere Wohnanlage?', need: 'Bereich für Pflegeverträge mit Ansprechpartner' },
    ],
    leistungen: ['Gartengestaltung', 'Terrassen & Wege', 'Pflasterarbeiten', 'Naturstein & Mauern', 'Teich & Wasser', 'Gartenpflege'],
    faqs: [
      { q: 'Wie bekomme ich mehr Gestaltungsprojekte statt Pflegeaufträge?', a: 'Indem Gestaltungsprojekte auf der Website im Mittelpunkt stehen: eigene Seiten, Vorher-nachher-Bilder und ein klarer Weg zur Anfrage. Pflege bleibt sichtbar, steht aber nicht mehr an erster Stelle.' },
      { q: 'Können Kunden Fotos vom Garten mitschicken?', a: 'Ja. Das Anfrageformular erlaubt Foto-Uploads. So können Sie Aufwand und Ausgangslage schon vor dem Termin einschätzen.' },
      { q: 'Hilft die Website auch bei Gewerbekunden?', a: 'Ja. Ein eigener Bereich für Pflegeverträge spricht Hausverwaltungen und Unternehmen sachlich an, mit Leistungsumfang, Referenzen und Ansprechpartner.' },
      { q: 'Können Sie mehr Anfragen garantieren?', a: common.noPromise },
    ],
  },
  {
    slug: 'metallbau',
    name: 'Metallbauer',
    label: 'Metallbau & Schlosserei',
    icon: 'metall',
    seoTitle: 'Website für Metallbauer – Webdesign für Metallbau & Schlosserei',
    description:
      'Webdesign für Metallbauer und Schlossereien: Websites für Treppen, Geländer, Balkone, Tore und Stahlbau, die Privat- und Gewerbekunden überzeugen. Stuttgart & deutschlandweit.',
    h1: 'Websites für <em>Metallbauer</em>, die Maßarbeit zeigen.',
    lead: 'Für Metallbau- und Schlossereibetriebe, die mehr Projekte wie Treppen, Balkone und Tore gewinnen und Privat- und Gewerbekunden getrennt ansprechen wollen.',
    tldr:
      'Ben Ulmer Webdesign entwickelt Websites für Metallbauer und Schlossereien. Schwerpunkte sind eigene Seiten für Treppen, Geländer, Balkone, Tore und Stahlbau, Referenzen mit Detailbildern, getrennte Bereiche für Privat- und Gewerbekunden, eine Anfragestrecke mit Maßen und Fotos sowie ein Recruiting-Bereich für Metallbauer und Azubis.',
    problems: [
      'Kunden wissen nicht, dass Sie Maßanfertigungen bauen',
      'Privat- und Gewerbekunden werden gleich angesprochen',
      'Anfragen ohne Maße, Fotos oder Material',
      'Referenzen zeigen kaum die handwerkliche Qualität',
      'Metallbauer und Azubis sind schwer zu finden',
    ],
    solutions: [
      'Eigene Seiten für Treppen, Geländer, Balkone, Tore und Stahlbau',
      'Referenzen mit Detailbildern zu Schweißnaht, Oberfläche und Montage',
      'Getrennte Bereiche für Privatkunden und Gewerbe',
      'Anfragestrecke mit Maßen, Material, Fotos und Zeitraum',
      'Recruiting-Seite für Werkstatt und Montage',
    ],
    blocks: [
      { t: 'Maßarbeit sichtbar machen', d: 'Detailaufnahmen von Verbindungen, Oberflächen und Montage zeigen, was Industrieware nicht kann. So verstehen Kunden, warum sich Maßanfertigung lohnt.' },
      { t: 'Privat und Gewerbe getrennt', d: 'Privatkunden wollen Design und Beratung, Gewerbekunden Kapazität, Normen und Termintreue. Zwei klare Wege sprechen beide richtig an.' },
      { t: 'Seiten für jedes Produkt', d: 'Treppe, Geländer, Balkon, Tor, Vordach: Eigene Seiten beantworten die typischen Fragen und werden für genau diese Suchen gefunden.' },
      { t: 'Vorqualifizierte Anfragen', d: 'Produkt, ungefähre Maße, Material, Fotos und Zeitraum: Sie sehen sofort, worum es geht, und können gezielt nachfragen.' },
      { t: 'Nachweise für Auftraggeber', d: 'Zertifizierungen, Schweißnachweise, Maschinenpark und Referenzen: sachlich aufbereitet für Bauträger, Architekten und Industrie.' },
      { t: 'Recruiting für die Werkstatt', d: 'Werkstatt, Maschinen, Projekte, Team: echte Einblicke für Metallbauer, Konstruktionsmechaniker und Azubis.' },
    ],
    questions: [
      { q: 'Edelstahl oder verzinkter Stahl für das Geländer?', need: 'Ehrlicher Vergleich und Beratung' },
      { q: 'Metallbauer für Außentreppe in der Nähe?', need: 'Einzugsgebiet, Referenzen, direkte Anfrage' },
      { q: 'Kann man einen Balkon nachträglich anbauen?', need: 'Voraussetzungen, Ablauf, Beispiele' },
      { q: 'Schlosserei für Stahlbau im Gewerbe?', need: 'Gewerbebereich, Kapazitäten, Nachweise' },
    ],
    leistungen: ['Treppen', 'Geländer', 'Balkone', 'Tore & Zäune', 'Vordächer', 'Stahlbau'],
    faqs: [
      { q: 'Wie zeige ich die Qualität meiner Arbeit online?', a: 'Mit großen Detailbildern, kurzen Projektbeschreibungen und Kundenstimmen. Wer Verbindungen, Oberflächen und Montage sieht, versteht den Unterschied zu Standardware.' },
      { q: 'Brauche ich getrennte Bereiche für Privat und Gewerbe?', a: 'Wenn Sie beide bedienen, ja. Privatkunden suchen Gestaltung und Beratung, Gewerbekunden Nachweise, Kapazität und Verlässlichkeit.' },
      { q: 'Können Kunden Maße und Fotos mitschicken?', a: 'Ja. Das Anfrageformular fragt Produkt, ungefähre Maße und Material ab und erlaubt Foto-Uploads.' },
      { q: 'Können Sie mehr Aufträge garantieren?', a: common.noPromise },
    ],
  },
];
