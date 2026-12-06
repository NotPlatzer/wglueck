# Medien und Lizenzen (Aufgabe 2)

> Diese Datei wird von `build.js` aus `src/data/medien.json` erzeugt – dieselbe Quelle wie die
> Tabelle auf [`credits.html`](../credits.html). Änderungen bitte in `medien.json` vornehmen und
> `node build.js` ausführen. Stand: {{stand}}

## Medienarten im Projekt

| Medienart | Beispiel | Erzeugung |
|---|---|---|
| Grafiken | Logo, Icons, Illustrationen, Mockups (SVG und PNG) | per Code (`tools/gen-graphics.js`) |
| Sound | `assets/audio/jingle-erledigt.*` | per Code (`tools/gen_jingle.py`, numpy + ffmpeg) |
| Schriftart | Atkinson Hyperlegible | SIL OFL 1.1, lokal gehostet |
| Texte | alle Seiten, EULA, Datenschutz | selbst verfasst (mit KI-Unterstützung) |

## Medientabelle

{{media-table}}

## Skripte (Nachweis)

| Skript | Erzeugt |
|---|---|
| `tools/gen-graphics.js` | Logos, Bildmarke, App-Icon, Favicon, Icons, Avatare, Illustrationen, Mockups (SVG + PNG) |
| `tools/gen_jingle.py` | Klangmarke (siehe [jingle-tonfolge.md](jingle-tonfolge.md)) |
| `tools/copy-fonts.js` | kopiert die Schrift aus dem npm-Paket nach `assets/fonts/` |

## Urheberrechtliche Hinweise

_Platzhalter – Text folgt._
