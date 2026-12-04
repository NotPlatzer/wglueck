# Medien und Lizenzen (Aufgabe 2)

> Diese Datei wird von `build.js` aus `src/data/medien.json` erzeugt – dieselbe Quelle wie die
> Tabelle auf [`credits.html`](../credits.html). Änderungen bitte in `medien.json` vornehmen und
> `node build.js` ausführen. Stand: 3. Dezember 2026

## Medienarten im Projekt

| Medienart | Beispiel | Erzeugung |
|---|---|---|
| Bilder (Fotos) | `assets/img/foto-*.jpg` | Platzhalter → eigene Aufnahmen (© Felix Platzer) |
| Grafiken | Logo, Icons, Illustration, Mockups | per Code (`tools/gen-graphics.js`) |
| Sound | `assets/audio/jingle-erledigt.*` | per Code (`tools/gen_jingle.py`, numpy + ffmpeg) |
| Schriftart | Atkinson Hyperlegible | SIL OFL 1.1, lokal gehostet |
| Texte | alle Seiten, EULA, Datenschutz | selbst verfasst (mit KI-Unterstützung) |

## Medientabelle

| Datei | Medienart | Titel | Urheber | Quelle | Lizenz | Änderungen | Verwendungszweck |
|---|---|---|---|---|---|---|---|
| `assets/img/logo-hell.svg`<br>`assets/img/logo-dunkel.svg` | Grafik (Wortbildmarke) | WGlück – Wortbildmarke, Varianten für hellen und dunklen Hintergrund | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | Schriftzug aus Atkinson Hyperlegible Bold in Vektorpfade umgewandelt (nach OFL 1.1 zulässig) | Logo im Seitenkopf, Markendarstellung auf „Über uns“ |
| `assets/img/bildmarke.svg`<br>`assets/img/bildmarke-dunkel.svg`<br>`assets/img/app-icon.svg`<br>`assets/img/app-icon-512.png`<br>`favicon.svg`<br>`favicon-32.png`<br>`apple-touch-icon.png` | Grafik (Bildmarke, App-Icon, Favicon) | WGlück – Haus mit Kleeblatt-Fenster | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Favicon, App-Icon, Markendarstellung |
| `src/partials/logo-anim.svg`<br>`assets/css/components.css (Animation)` | Animation (Bewegungsmarke) | WGlück – Logo-Animation „Kleeblatt klappt auf“ (ca. 1,5 s) | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js, CSS-Animation](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Bewegungsmarke auf Startseite und „Über uns“ |
| `assets/img/icons/*.svg (7 Icons)` | Grafik (Icons) | Funktions-Icons: Putzplan, Einkauf, Ausgaben, Brett, Warenkorb, Menü, Ton | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Dekorative Icons neben Funktionen und Buttons (keine Icon-Bibliothek verwendet) |
| `assets/img/mockup-putzplan.svg/.png`<br>`assets/img/mockup-einkauf.svg/.png`<br>`assets/img/mockup-ausgaben.svg/.png`<br>`assets/img/mockup-brett.svg/.png` | Grafik (App-Screenshots als Mockup) | App-Ansichten Putzplan, Einkaufsliste, Ausgaben, Schwarzes Brett | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js (SVG, PNG-Export mit Playwright)](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | PNG-Export in 1,5-facher Auflösung; Text in Atkinson Hyperlegible | Produktdarstellung auf Startseite |
| `assets/img/illustration-gemeinsam.svg` | Grafik (Illustration) | Gemeinsam wohnen – drei Häuser mit Sonne | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Dekorative Illustration auf „Über uns“ |
| `assets/img/avatar-ab.svg`<br>`assets/img/avatar-jm.svg`<br>`assets/img/avatar-sf.svg`<br>`assets/img/avatar-rp.svg` | Grafik (Avatare) | Initialen-Avatare des (fiktiven) Teams | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen-graphics.js](../tools/gen-graphics.js) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Team-Darstellung ohne Fotos realer Personen |
| `assets/img/foto-kueche.jpg`<br>`assets/img/foto-einkauf.jpg`<br>`assets/img/foto-wohnzimmer.jpg` | Foto | WG-Küche, Gemeinsamer Einkauf, WG-Wohnzimmer | Derzeit Platzhalter (tools/gen_placeholders.py); nach Austausch: Eigene Aufnahme, © Felix Platzer | Eigene Aufnahme (ausstehend) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | TODO: Platzhalter durch eigene Fotos ersetzen; keine erkennbaren Personen | Stimmungsbilder auf Startseite, Shop und „Über uns“ |
| `assets/audio/jingle-erledigt.mp3`<br>`assets/audio/jingle-erledigt.ogg` | Sound (Klangmarke) | „Erledigt!“ – drei aufsteigende Töne C5–E5–G5, ca. 1 s | Felix Platzer, per Code erzeugt mit KI-Unterstützung (Claude, Anthropic) | [Eigene Erstellung: tools/gen_jingle.py (numpy, wave, ffmpeg)](../tools/gen_jingle.py) | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | Kodierung als MP3 (128 kbit/s) und Ogg Vorbis | Klangmarke auf Startseite und „Über uns“ |
| `assets/fonts/atkinson-hyperlegible-*.woff2 (6 Dateien)`<br>`assets/fonts/OFL.txt` | Schriftart | Atkinson Hyperlegible (Regular, Italic, Bold) | Braille Institute of America, Inc. (Design: Applied Design Works) | [npm-Paket @fontsource/atkinson-hyperlegible 5.3.0](https://www.npmjs.com/package/@fontsource/atkinson-hyperlegible) | [SIL Open Font License 1.1](../assets/fonts/OFL.txt) | keine; nur die woff2-Dateien der Zeichensätze latin und latin-ext lokal kopiert (tools/copy-fonts.js) | Schrift der gesamten Website, Grundlage des Logo-Schriftzugs |
| `*.html`<br>`src/pages/*.html`<br>`docs/*.md` | Text | Alle Texte der Website und Dokumentation | Felix Platzer (Rechtstexte selbst verfasst; übrige Texte mit KI-Unterstützung, Claude, Anthropic) | Eigene Erstellung | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Inhalte der Website |
| `assets/css/*.css`<br>`assets/js/*.js`<br>`build.js`<br>`tools/*` | Software (Quellcode) | Stylesheets, Skripte, Seitengenerator und Medien-Generatoren | Felix Platzer, mit KI-Unterstützung (Claude, Anthropic) | Eigene Erstellung | [Eigenes Werk – alle Rechte vorbehalten](../credits.html#hinweise) | – | Darstellung und Demo-Funktionen; Nachweis der Medienerzeugung |


## Skripte (Nachweis)

| Skript | Erzeugt |
|---|---|
| `tools/gen-graphics.js` | Logos, Bildmarke, App-Icon, Favicon, Icons, Avatare, Illustration, Mockups (SVG + PNG) |
| `tools/gen_jingle.py` | Klangmarke (siehe [jingle-tonfolge.md](jingle-tonfolge.md)) |
| `tools/gen_placeholders.py` | Foto-Platzhalter |
| `tools/copy-fonts.js` | kopiert die Schrift aus dem npm-Paket nach `assets/fonts/` |

## Urheberrechtliche Hinweise

_Platzhalter – Text folgt._
