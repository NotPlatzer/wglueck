# Prüfbericht Barrierefreiheit (Aufgabe 1)

| | |
|---|---|
| **Prüfgegenstand** | Website „WGlück“ (12 HTML-Seiten, Demo-Webshop) |
| **Standard** | WCAG 2.2, Konformitätsstufe AA; EN 301 549 V3.2.1 (Web) |
| **Datum** | 3. Dezember 2026 |
| **Art** | Selbstbewertung: automatisierte Tests + skriptgesteuerte Tastaturtests + manuelle Sichtprüfung |
| **Ergebnis** | **0 Verstöße** in axe-core und pa11y, **0 Fehler** in html-validate, **104/104** Funktions- und Tastaturtests bestanden, **0 defekte Links** |

Die Erklärung zur Barrierefreiheit ([`barrierefreiheit.html`](../barrierefreiheit.html)) ist derzeit ein
Platzhalter und wird von Felix Platzer selbst verfasst; sie muss zu diesem Bericht passen.

## 1. Eingesetzte Werkzeuge

| Werkzeug | Version | Aufruf | Umfang |
|---|---|---|---|
| axe-core über `@axe-core/playwright` | axe-core 4.13.0, Playwright 1.65.2 (Chromium) | `npm run qa` (`tools/qa.js`) | Regeln `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice` |
| pa11y-ci | pa11y-ci 4.1.1 / pa11y 9.1.1 | `npm run pa11y` (`tools/run-pa11y.js`, Konfiguration `.pa11yci.js`) | Standard `WCAG2AA`, Runner HTML_CodeSniffer |
| html-validate | 10.0.0 | `npm run validate` (Konfiguration `.htmlvalidate.json`) | Presets `recommended` + `a11y` |
| Kontrastberechnung | eigenes Skript | `npm run contrast` (`tools/contrast.js`) | alle Farbpaare aus `tokens.css`, hell + dunkel → [farben-kontrast.md](farben-kontrast.md) |
| Linkprüfung | in `tools/qa.js` | `npm run qa` | alle `href`, `src`, `srcset`, `poster`, CSS-`url()` inkl. Anker |
| Playwright-Tests | in `tools/qa.js` | `npm run qa` | Tastatur, Fokus, Reflow, Textabstände, Zielgröße, Struktur, Medien, ohne JS |
| Screenshots | in `tools/qa.js` | `npm run qa` | jede Seite Desktop (1280 px) und Mobil (375 px) → [screenshots/](screenshots/) |

Rohdaten: [`qa-ergebnisse.json`](qa-ergebnisse.json) (axe, Tests, Reflow, Links) und
[`pa11y-ergebnisse.json`](pa11y-ergebnisse.json).

## 2. Ergebnisse

### 2.1 axe-core – 31 Scans, 0 Verstöße

| Prüfung | Seiten | Verstöße |
|---|---|---|
| Alle Seiten, heller Modus | 12 | 0 |
| Alle Seiten, dunkler Modus (`prefers-color-scheme: dark`) | 12 | 0 |
| Startseite mit offenem Cookie-Dialog / mit geöffneten Einstellungen | 2 | 0 |
| Warenkorb gefüllt (1280 px und 320 px) | 2 | 0 |
| Fehlerzustände: Checkout, Kontakt, Newsletter | 3 | 0 |

„Unvollständig“ (manuell zu prüfen) meldete axe nur `color-contrast` (Text, bei dem axe den Hintergrund
nicht bestimmen kann) und `link-in-text-block`. Beides ist
abgedeckt: Alle Farbpaare sind rechnerisch geprüft ([farben-kontrast.md](farben-kontrast.md)),
Links im Fließtext sind immer unterstrichen.

### 2.2 pa11y-ci (WCAG2AA) – 13/13 URLs ohne Fehler

Geprüft: alle 12 Seiten nach getroffener Cookie-Auswahl sowie die Startseite beim ersten Besuch
mit offenem Cookie-Dialog.

### 2.3 HTML-Validierung – 0 Fehler

`html-validate` (recommended + a11y) über alle 12 Seiten.

### 2.4 Linkprüfung – 0 defekte Links

510 interne Verweise (Seiten, Anker, Bilder, Medien, Schriften) geprüft. Externe Links
(nur Verweise, keine eingebundenen Ressourcen): RIS, Datenschutzbehörde, GitHub-Datenschutz,
Sozialministeriumservice, npm.

### 2.5 Tastatur, Fokus und Interaktion (Auszug der 104 Tests)

| WCAG | Test | Ergebnis |
|---|---|---|
| 2.4.1 | Skip-Link ist erstes Tab-Ziel, sichtbar, springt zu `<main>` | ✅ |
| 2.1.1, 2.4.3, 2.4.7, 2.4.11 | Komplette Tab-Reihenfolge auf Start, Shop, Kontakt, Über uns: jeder Fokus sichtbar (Outline ≥ 2 px) und nicht verdeckt | ✅ |
| 2.1.2 | Keine Tastaturfalle (Tab läuft einmal herum, Dialog ist verlassbar) | ✅ |
| 4.1.2, 2.4.3 | Cookie-Dialog: erhält Fokus (Überschrift), Fokus erreicht nichts hinter dem Modal, Fokus kehrt zum Auslöser zurück | ✅ |
| – (Dark Pattern) | Drei Hauptoptionen identisch in Größe, Farbe, Schrift | ✅ |
| – (Einwilligungs-Mock) | Matomo-Mock lädt erst nach Einwilligung; Widerruf über Footer-Link | ✅ |
| 4.1.3 | Warenkorb: Hinzufügen, Menge ändern, Entfernen werden per Live-Region angesagt | ✅ |
| 2.4.3 | Warenkorb: Fokus bleibt auf dem Bedienelement bzw. springt nach Entfernen zur Überschrift | ✅ |
| – | Warenkorb funktioniert bei gesperrtem `localStorage` (Fallback im Speicher) | ✅ |
| 3.3.1, 3.3.3 | Formulare: Fehlerzusammenfassung erhält Fokus, Links führen ins Feld, `aria-invalid`, Meldung per `aria-describedby`, Titel „Fehler: …“ | ✅ |
| 1.3.5 | `autocomplete` für Name und E-Mail | ✅ |
| 3.3.7 | Betreff wird aus Link vorbelegt (z. B. „Studentenheim-Lizenz anfragen“) | ✅ |
| 3.3.4 | Checkout: Pflicht-Checkbox Lizenzbedingungen, Übersicht vor dem Absenden | ✅ |
| 4.1.2 | Mobiles Menü: `aria-expanded`, Escape schließt und setzt Fokus zurück | ✅ |
| 1.4.10 | Reflow bei 320 px ohne horizontales Scrollen – alle 12 Seiten | ✅ |
| 1.4.12 | Textabstände (Zeilenhöhe 1,5; Buchstaben 0,12 em; Wörter 0,16 em; Absätze 2 em) ohne Überlauf – alle Seiten | ✅ |
| 2.5.8 | Zielgröße ≥ 24 × 24 px für alle Buttons, Felder, Navigations- und Footer-Links | ✅ |
| 1.3.1, 2.4.6 | `lang="de"`, genau eine `h1`, keine übersprungenen Überschriftenebenen | ✅ |
| 2.4.2 | Eindeutige Seitentitel („Datenschutz – WGlück“ …) | ✅ |
| 2.4.8 (AAA, freiwillig) / 3.2.3 | `aria-current="page"` in Header- und Footer-Navigation | ✅ |
| 2.3.3, 2.2.2 | `prefers-reduced-motion`: Logo-Animation wird nicht abgespielt; Animation < 5 s | ✅ |
| 1.4.2 | Audio nur mit Steuerung, kein Autoplay | ✅ |
| – (Progressive Enhancement) | Ohne JavaScript: Inhalte und Navigation vollständig verfügbar | ✅ |
| 3.2.6 | „Kontakt & Hilfe“ auf jeder Seite an derselben Stelle (Header-Navigation und Footer „Hilfe“) | ✅ (Partials) |
| 3.3.8 | Keine Anmeldung, kein CAPTCHA | ✅ (n/a) |

### 2.6 Manuelle Sichtprüfung

Screenshots aller Seiten (Desktop/Mobil, zusätzlich dunkler Modus, Cookie-Dialog,
Fehlermeldungen) wurden gesichtet: keine abgeschnittenen Inhalte, keine Überlappungen, Fokus- und
Fehlerzustände gut erkennbar.

## 3. Behobene Probleme

| # | Problem | Gefunden durch | Behebung |
|---|---|---|---|
| 1 | Live-Validierung beim Verlassen eines Feldes ließ Fehlermeldungen verschwinden → Layout verschob sich, Klick auf „Senden“ ging ins Leere | Playwright-Formulartest | Fehler werden nur noch beim Absenden aktualisiert (Muster des GOV.UK-Designsystems) |
| 2 | Telefonnummern mit normalen Leerzeichen konnten umbrechen | html-validate `tel-non-breaking` | geschützte Leerzeichen (`&nbsp;`) |
| 3 | `<!doctype html>` klein geschrieben | html-validate `doctype-style` | `<!DOCTYPE html>` |
| 4 | Test zum Fokus im Cookie-Dialog war zu streng (natives `<dialog>` lässt Fokus am Ende in die Browser-Oberfläche) | Testauswertung | Test prüft jetzt korrekt, dass kein Seiteninhalt hinter dem Modal fokussiert wird |
| 5 | Verweis auf noch fehlende `docs/markenrecherche.md` | Linkprüfung | Datei angelegt |
| 6 | Text in den App-Mockups wurde mit Ersatzschrift gerendert | Sichtprüfung | Schrift beim PNG-Export eingebettet |

## 4. Verbleibende Einschränkungen / offene Prüfungen

1. **Screenreader-Test** mit NVDA (Windows) oder Orca (Linux) ist noch manuell durchzuführen –
   insbesondere Cookie-Dialog, Warenkorb-Ansagen und Fehlerzusammenfassung.
2. **WAVE**-Prüfung im Browser ist noch durchzuführen.
3. Demo-Funktionen benötigen JavaScript (ohne JS: Hinweise statt Formularen).
4. App-Mockups enthalten Text als Bild (mit vollständigen Alternativtexten).
5. Platzhalter-Fotos werden noch durch eigene Aufnahmen ersetzt (Alt-Texte dann anpassen).
6. Darstellung der nativen Audio-Steuerelemente hängt vom Browser ab.
7. Automatisierte Tests decken nur Chromium ab; Firefox und Safari wurden nicht automatisiert geprüft.

Diese Punkte stehen auch in der Erklärung zur Barrierefreiheit. Nach dem Screenreader- und
WAVE-Test: Ergebnis hier ergänzen und in `src/pages/barrierefreiheit.html` Status und Datum
aktualisieren.

## 5. Tests wiederholen

```bash
npm install
npx playwright install chromium
npm run build      # HTML aus src/ erzeugen
npm run contrast   # Kontraste → docs/farben-kontrast.md
npm run validate   # html-validate
npm run qa         # axe, Tastatur, Reflow, Links, Screenshots
npm run pa11y      # pa11y-ci WCAG2AA
```
