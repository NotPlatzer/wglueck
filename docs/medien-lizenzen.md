# Medien und Lizenzen (Aufgabe 2)

> Diese Datei wird von `build.js` aus `src/data/medien.json` erzeugt – dieselbe Quelle wie die
> Tabelle auf [`credits.html`](../credits.html). Änderungen bitte in `medien.json` vornehmen und
> `node build.js` ausführen. Stand: 6. Dezember 2026

## Medienarten im Projekt

| Medienart | Beispiel | Erzeugung |
|---|---|---|
| Grafiken | Logo, Icons, Illustrationen, Mockups (SVG und PNG) | per Code (`tools/gen-graphics.js`) |
| Schriftart | Atkinson Hyperlegible | SIL OFL 1.1, lokal gehostet |
| Texte | alle Seiten, EULA, Datenschutz | selbst verfasst (mit KI-Unterstützung) |

## Medientabelle

| Datei | Medienart | Titel | Urheber | Quelle | Lizenz | Änderungen | Verwendungszweck |
|---|---|---|---|---|---|---|---|
| `assets/img/logo-hell.svg`<br>`assets/img/logo-dunkel.svg` | Grafik (Wortbildmarke) | WGlück – Wortbildmarke, Varianten für hellen und dunklen Hintergrund | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | Schriftzug aus Atkinson Hyperlegible Bold in Vektorpfade umgewandelt (nach OFL 1.1 zulässig) | Logo im Seitenkopf, Markendarstellung auf „Über uns“ |
| `assets/img/bildmarke.svg`<br>`assets/img/bildmarke-dunkel.svg`<br>`assets/img/app-icon.svg`<br>`assets/img/app-icon-512.png`<br>`favicon.svg`<br>`favicon-32.png`<br>`apple-touch-icon.png` | Grafik (Bildmarke, App-Icon, Favicon) | WGlück – Haus mit Kleeblatt-Fenster | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Favicon, App-Icon, Markendarstellung |
| `src/partials/logo-anim.svg`<br>`assets/css/components.css (Animation)` | Animation (Bewegungsmarke) | WGlück – Logo-Animation „Kleeblatt klappt auf“ (ca. 1,5 s) | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js, CSS-Animation](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Bewegungsmarke auf Startseite und „Über uns“ |
| `assets/img/icons/*.svg (6 Icons)` | Grafik (Icons) | Funktions-Icons: Putzplan, Einkauf, Ausgaben, Brett, Warenkorb, Menü | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Dekorative Icons neben Funktionen und Buttons (keine Icon-Bibliothek verwendet) |
| `assets/img/mockup-putzplan.svg/.png`<br>`assets/img/mockup-einkauf.svg/.png`<br>`assets/img/mockup-ausgaben.svg/.png`<br>`assets/img/mockup-brett.svg/.png` | Grafik (App-Screenshots als Mockup) | App-Ansichten Putzplan, Einkaufsliste, Ausgaben, Schwarzes Brett | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js (SVG, PNG-Export mit Playwright)](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | PNG-Export in 1,5-facher Auflösung; Text in Atkinson Hyperlegible | Produktdarstellung auf Startseite |
| `assets/img/illustration-gemeinsam.svg` | Grafik (Illustration) | Gemeinsam wohnen – drei Häuser mit Sonne | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Dekorative Illustration auf „Über uns“ |
| `assets/img/avatar-ab.svg`<br>`assets/img/avatar-jm.svg`<br>`assets/img/avatar-sf.svg`<br>`assets/img/avatar-rp.svg` | Grafik (Avatare) | Initialen-Avatare des (fiktiven) Teams | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Team-Darstellung ohne Fotos realer Personen |
| `assets/img/illustration-kueche.svg`<br>`assets/img/illustration-einkauf.svg`<br>`assets/img/illustration-wohnzimmer.svg` | Grafik (Illustration) | Szenen: WG-Küche mit Putzplan, Einkauf, WG-Wohnzimmer | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Stimmungsbilder auf Startseite, Shop und „Über uns“ |
| `assets/fonts/atkinson-hyperlegible-*.woff2 (6 Dateien)`<br>`assets/fonts/OFL.txt` | Schriftart | Atkinson Hyperlegible (Regular, Italic, Bold) | Braille Institute of America, Inc. (Design: Applied Design Works) | [npm-Paket @fontsource/atkinson-hyperlegible 5.3.0](https://www.npmjs.com/package/@fontsource/atkinson-hyperlegible) | [SIL Open Font License 1.1](../assets/fonts/OFL.txt) | keine; nur die woff2-Dateien der Zeichensätze latin und latin-ext lokal kopiert (tools/copy-fonts.js) | Schrift der gesamten Website, Grundlage des Logo-Schriftzugs |
| `*.html`<br>`src/pages/*.html`<br>`docs/*.md` | Text | Alle Texte der Website und Dokumentation | Felix Platzer (Rechtstexte selbst verfasst; übrige Texte mit KI-Unterstützung, Claude, Anthropic) | Eigene Erstellung | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Inhalte der Website |
| `assets/css/*.css`<br>`assets/js/*.js`<br>`build.js`<br>`tools/*` | Software (Quellcode) | Stylesheets, Skripte, Seitengenerator und Medien-Generatoren | Felix Platzer, mit KI-Unterstützung (Claude, Anthropic) | Eigene Erstellung | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Darstellung und Demo-Funktionen; Nachweis der Medienerzeugung |


## Skripte (Nachweis)

| Skript | Erzeugt |
|---|---|
| `tools/gen-graphics.js` | Logos, Bildmarke, App-Icon, Favicon, Icons, Avatare, Illustrationen, Mockups (SVG + PNG) |
| `tools/copy-fonts.js` | kopiert die Schrift aus dem npm-Paket nach `assets/fonts/` |

## Urheberrechtliche Hinweise

**1. Eigene Werke:** Alle Grafiken, die Bewegungsmarke, die Texte und der Quellcode dieser Website wurden von Felix Platzer für die WGlück GmbH erstellt. Das Urheberrecht entsteht mit der Schaffung des Werks, eine Anmeldung ist nicht nötig (§ 1 Urheberrechtsgesetz, UrhG). Alle Rechte bleiben vorbehalten: Kopieren, Bearbeiten oder Veröffentlichen ist nur mit Zustimmung erlaubt, außer das Gesetz erlaubt es ausdrücklich, etwa als Zitat (§ 42f UrhG).

**2. Mit KI-Unterstützung erstellte Inhalte:** Viele Grafiken, Texte und Teile des Codes sind mit Unterstützung der KI Claude (Anthropic) entstanden. Urheberrechtlich geschützt ist nur, was eine eigene geistige Schöpfung eines Menschen ist. Gestaltung, Farben, Formen und Inhalte wurden von Felix Platzer vorgegeben, ausgewählt und überarbeitet. Soweit einzelne Teile allein von der KI stammen und deshalb nicht geschützt sind, bleiben die übrigen Rechte, insbesondere die Markenrechte, davon unberührt. Nach den Nutzungsbedingungen von Anthropic stehen die Ergebnisse dem Nutzer zu.

**3. Marken:** Die Wortbildmarke „WGlück“, die Bildmarke (Haus mit Kleeblatt-Fenster) und die Bewegungsmarke sind zusätzlich als Marken der WGlück GmbH gedacht (siehe [Über uns](../about.html#marken)). Sie dürfen nicht für eigene Produkte oder so verwendet werden, dass eine Verbindung zu WGlück entsteht.

**4. Schriftart:** Die Schrift Atkinson Hyperlegible stammt vom Braille Institute of America und steht unter der [SIL Open Font License 1.1](../assets/fonts/OFL.txt). Die Lizenz erlaubt, die Schrift kostenlos zu nutzen, in Websites einzubetten und weiterzugeben, wenn der Lizenztext beiliegt. Die Schriftdateien liegen unverändert mit dem Lizenztext auf unserem Server. Für den Logo-Schriftzug wurden die Buchstaben in Vektorpfade umgewandelt; das ist eine Nutzung der Schrift, keine Weitergabe der Schriftdatei, und nach der Lizenz zulässig.

**5. Keine fremden Bilder, keine realen Personen:** Auf der Website gibt es keine Fotos, Stockbilder oder Icons aus fremden Quellen. Das Team ist erfunden und wird nur mit Initialen gezeigt. Damit sind auch keine Rechte am eigenen Bild betroffen (§ 78 UrhG).

**6. Externe Links:** Verweise auf andere Websites (z. B. RIS, Datenschutzbehörde) sind nur Links. Deren Inhalte werden nicht in diese Website eingebunden und gehören den jeweiligen Betreibern.

**7. Hinweise auf Rechtsverletzungen:** Wer meint, dass auf dieser Website Rechte verletzt werden, kann sich an kontakt@wglueck.example wenden. Betroffene Inhalte werden nach Prüfung umgehend entfernt.
