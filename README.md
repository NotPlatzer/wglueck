# WGlück – Demo-Webshop (Studienprojekt TU Wien)

Statische Website eines **fiktiven** Software-Start-ups: Die „WGlück GmbH“ verkauft eine App für
Wohngemeinschaften (Putzplan, Einkaufsliste, Ausgaben teilen, Schwarzes Brett). Die Übung behandelt
**Barrierefreiheit, Urheberrecht, Markenrecht, Lizenzen, Datenschutz und Impressum**.

> **Fiktives Unternehmen – Studienprojekt an der TU Wien. Es werden keine echten Produkte verkauft
> und keine Daten übertragen.** Warenkorb, Checkout, Kontaktformular, Newsletter, Analytics und
> Cookie-Dialog sind gemockt; es gibt kein Backend.

## Aufgabe → wo erfüllt

| Aufgabe | Thema | Website | Dokumentation |
|---|---|---|---|
| 0 | Fiktives Unternehmen | [`about.html`](about.html) | [`docs/aufgabe-0.md`](docs/aufgabe-0.md) |
| 1 | Barrierefreiheit (WCAG 2.2 AA) | [`barrierefreiheit.html`](barrierefreiheit.html), umgesetzt auf allen Seiten | [`docs/pruefbericht-barrierefreiheit.md`](docs/pruefbericht-barrierefreiheit.md), [`docs/farben-kontrast.md`](docs/farben-kontrast.md), [`docs/screenshots/`](docs/screenshots/) |
| 2 | Medien und Urheberrecht | [`credits.html`](credits.html), Medien auf [`index.html`](index.html) | [`docs/medien-lizenzen.md`](docs/medien-lizenzen.md), [`docs/jingle-tonfolge.md`](docs/jingle-tonfolge.md), Skripte in [`tools/`](tools/) |
| 3 | Marken (Wortbildmarke, Klangmarke, Bewegungsmarke, Nizza-Klassen) | [`about.html#marken`](about.html#marken) | [`docs/markenrecherche.md`](docs/markenrecherche.md) |
| 4 | Lizenz (EULA) | [`lizenz.html`](lizenz.html), Checkbox im [`checkout.html`](checkout.html) | – |
| 5 | Datenschutz | [`datenschutz.html`](datenschutz.html), Cookie-Dialog auf jeder Seite | – |
| 6 | Kontakt und Impressum | [`kontakt.html`](kontakt.html), [`impressum.html`](impressum.html) | – |

## Seiten

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Hero mit Bewegungsmarke, Funktionen, App-Mockups, Klangmarke, Preise, Newsletter (Mock) |
| `shop.html` | Pakete Basic, Pro (monatlich/jährlich), Lifetime, Studentenheim; Vergleichstabelle |
| `warenkorb.html` | Warenkorb (localStorage mit Fallback, Ansagen per `aria-live`) |
| `checkout.html` | Demo-Checkout (Name, E-Mail, Zahlungsart, Lizenz-Checkbox) |
| `bestellung-abgeschlossen.html` | Bestätigung „Demo-Bestellung abgeschlossen“ |
| `about.html` | Unternehmen, Team, Mission, drei Marken, Nizza-Klassifikation, markenrechtliche Prüfung |
| `lizenz.html` | Endnutzer-Lizenzvertrag (EULA) – Platzhalter mit Anleitung |
| `datenschutz.html` | Datenschutzerklärung – Platzhalter mit Anleitung |
| `kontakt.html` | Kontaktformular (Mock) mit barrierefreier Validierung, Kontaktdaten, Geschäftszeiten |
| `impressum.html` | Impressum und Offenlegung – Platzhalter mit Anleitung |
| `barrierefreiheit.html` | Erklärung zur Barrierefreiheit – Platzhalter mit Anleitung |
| `credits.html` | Medien- und Lizenztabelle; rechtliche Begründungen als Platzhalter |

## Projektstruktur

```
├─ *.html                 fertige Seiten (von build.js erzeugt – nicht direkt bearbeiten)
├─ src/pages/             Seiteninhalte (Front-Matter + <main>)
├─ src/partials/          Header, Footer, Cookie-Dialog, animiertes Logo
├─ src/data/medien.json   eine Quelle für credits.html und docs/medien-lizenzen.md
├─ build.js               Seitengenerator (Node, ohne Abhängigkeiten)
├─ assets/css|js|fonts|img|audio
├─ tools/                 Generatoren für Grafiken, Jingle, Platzhalter; QA-Skripte
├─ docs/                  Projektdokumentation, Prüfbericht, Screenshots
├─ .nojekyll              GitHub Pages ohne Jekyll ausliefern
└─ favicon.svg, favicon-32.png, apple-touch-icon.png
```

**Technik:** HTML5, CSS (Custom Properties, Hell/Dunkel), Vanilla-JavaScript – kein Framework,
kein CDN, keine externen Ressourcen; nur relative Pfade. Header und Footer werden mit `build.js`
aus Partials erzeugt; das fertige HTML ist ohne JavaScript vollständig lesbar (Progressive
Enhancement). Die Schrift Atkinson Hyperlegible (SIL OFL 1.1) ist lokal gehostet.

## Lokale Vorschau

Die gebauten HTML-Dateien liegen im Repository, ein Build ist für die Vorschau nicht nötig:

```bash
npx serve .
```

Dann `http://localhost:3000` öffnen. Alternativ ohne Zusatzpaket: `node tools/static-server.js 8080`.

> Hinweis für Windows: Liegt das Projekt in einem Pfad mit `&` (z. B. „School & Uni“), scheitern
> `npx`-Aufrufe lokal installierter Pakete. Die npm-Skripte rufen die Tools deshalb direkt über `node` auf.

## Entwickeln, Medien erzeugen und prüfen

```bash
npm install
npx playwright install chromium

npm run build        # Seiten aus src/ bauen
npm run fonts        # Schrift aus node_modules nach assets/fonts kopieren
npm run graphics     # Logos, Icons, Mockups, Favicons (SVG/PNG)
npm run jingle       # Klangmarke (Python + numpy + ffmpeg)
npm run placeholders # Foto-Platzhalter (Python + Pillow)

npm run contrast     # Kontrastprüfung → docs/farben-kontrast.md
npm run validate     # html-validate
npm run qa           # axe-core, Tastatur, Reflow, Links, Screenshots → docs/
npm run pa11y        # pa11y-ci (WCAG2AA)
```

Voraussetzungen für die Medien-Generatoren: Node.js ≥ 18, Python 3 mit `numpy` und `Pillow`,
`ffmpeg` im `PATH`.

## Veröffentlichung auf GitHub Pages

1. Repository auf GitHub anlegen und pushen (Branch `main`).
2. Auf GitHub: **Settings → Pages → Build and deployment → Source: „Deploy from a branch“**,
   Branch **`main`**, Ordner **`/ (root)`** → *Save*.
3. Nach ein bis zwei Minuten ist die Seite unter `https://<benutzername>.github.io/<repository>/`
   erreichbar. Die Datei `.nojekyll` sorgt dafür, dass alle Dateien unverändert ausgeliefert werden.
4. Link testen: Startseite, Cookie-Dialog, Warenkorb, Unterseiten.

## Rechtstexte – selbst zu verfassen

Die rechtlichen Texte sind **leere Platzhalter** („Platzhalter – Text folgt.“). Sie werden
von Felix Platzer selbst verfasst:

| Seite / Datei | Was fehlt |
|---|---|
| `src/pages/lizenz.html` | gesamter EULA-Text (Aufgabe 4) |
| `src/pages/datenschutz.html` | gesamte Datenschutzerklärung (Aufgabe 5) |
| `src/pages/impressum.html` | gesamtes Impressum inkl. Offenlegung (Aufgabe 6) |
| `src/pages/barrierefreiheit.html` | gesamte Erklärung zur Barrierefreiheit (Aufgabe 1) |
| `src/pages/credits.html` | urheberrechtliche Hinweise (die Medientabelle ist fertig) |
| `src/pages/about.html` | Nizza-Klassifikation, Barrierefreiheitsgesetz, Markenrecherche |
| `docs/aufgabe-0.md`, `src/data/medien-lizenzen.template.md`, `docs/markenrecherche.md` | Barrierefreiheitsgesetz, urheberrechtliche Hinweise, Markenrecherche |
| Kurztexte in der Oberfläche | Cookie-Dialog (`src/partials/cookie-dialog.html`), Copyright im Footer (`src/partials/footer.html`), Hinweise in Kontaktformular, Newsletter (`index.html`), Shop, Checkout, Bestellbestätigung, Warenkorb (`assets/js/cart.js`) |

Nach dem Bearbeiten `npm run build` ausführen. Platzhalter finden: `grep -rn "Platzhalter" src/ assets/js/ docs/`.

Alle Unternehmens- und Personendaten sind erfunden; Registernummern sind eindeutig fiktiv
(FN 000000x, ATU00000000); E-Mail-Adressen nutzen die reservierte Domain `.example`.
