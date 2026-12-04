# Farben und Kontraste (WCAG 2.2 AA)

Diese Datei wird automatisch von `tools/contrast.js` aus `assets/css/tokens.css` erzeugt
(`npm run contrast`). Berechnung nach der WCAG-Formel für die relative Luminanz.

Anforderungen: Text ≥ 4,5:1 (SC 1.4.3), großer Text ≥ 3:1, Bedienelemente, Grafiken
und Fokusindikator ≥ 3:1 (SC 1.4.11, 2.4.13 als Orientierung).

## Farbkonzept

- **Primärfarbe „WGlück-Petrol“** `#0A6B5E`: ein ruhiges Blau-Grün, das Wohnen, Ruhe und
  Wachstum (Kleeblatt) verbindet. Bewusst kein reines „Signalgrün“ und kein Türkis, die
  bei bekannten Marken (Banken, Messenger, Zahlungsdienste) üblich sind.
- **Akzentfarbe „Apricot“** `#F4A259`: warm, freundlich; nur als Fläche (Schornstein im
  Logo, Hervorhebungen) – nie als Textfarbe auf Weiß.
- **Neutrale Grautöne** mit leichtem Grünstich (`#17201F` … `#F3F7F6`).
- **Fokusfarbe Violett** `#5B2A86` (hell) bzw. `#D9B8FF` (dunkel): unterscheidet sich klar
  von Primär-, Fehler- und Erfolgsfarbe.
- Dunkler Modus über `prefers-color-scheme: dark`, ebenfalls vollständig geprüft.

## Heller Modus

| Vordergrund | Hintergrund | Verwendung | Anforderung | Kontrast | Ergebnis |
|---|---|---|---|---|---|
| `--c-text` #17201f | `--c-bg` #ffffff | Fließtext auf Seitenhintergrund | Text ≥ 4,5:1 | 16,63:1 | ✅ bestanden |
| `--c-text` #17201f | `--c-surface` #f3f7f6 | Text auf Karten/Flächen | Text ≥ 4,5:1 | 15,40:1 | ✅ bestanden |
| `--c-text` #17201f | `--c-surface-2` #e4eeec | Text auf Hervorhebungen (Tabellenkopf) | Text ≥ 4,5:1 | 14,05:1 | ✅ bestanden |
| `--c-text-muted` #45524f | `--c-bg` #ffffff | Sekundärtext auf Hintergrund | Text ≥ 4,5:1 | 8,16:1 | ✅ bestanden |
| `--c-text-muted` #45524f | `--c-surface` #f3f7f6 | Sekundärtext auf Karten | Text ≥ 4,5:1 | 7,56:1 | ✅ bestanden |
| `--c-link` #0a6b5e | `--c-bg` #ffffff | Links auf Hintergrund | Text ≥ 4,5:1 | 6,41:1 | ✅ bestanden |
| `--c-link` #0a6b5e | `--c-surface` #f3f7f6 | Links auf Karten/Footer | Text ≥ 4,5:1 | 5,93:1 | ✅ bestanden |
| `--c-link-hover` #075247 | `--c-bg` #ffffff | Links (Hover) | Text ≥ 4,5:1 | 9,10:1 | ✅ bestanden |
| `--c-on-primary` #ffffff | `--c-primary` #0a6b5e | Text auf Primär-Button | Text ≥ 4,5:1 | 6,41:1 | ✅ bestanden |
| `--c-on-primary` #ffffff | `--c-primary-hover` #075247 | Text auf Primär-Button (Hover) | Text ≥ 4,5:1 | 9,10:1 | ✅ bestanden |
| `--c-primary` #0a6b5e | `--c-bg` #ffffff | Primär-Button-Fläche / Rahmen Sekundär-Button vs. Hintergrund | UI/Grafik ≥ 3:1 | 6,41:1 | ✅ bestanden |
| `--c-on-accent` #17201f | `--c-accent` #f4a259 | Text auf Akzentfläche | Text ≥ 4,5:1 | 8,04:1 | ✅ bestanden |
| `--c-accent-text` #8a4a0b | `--c-accent-soft` #fdebd8 | Badge „Beliebt“ (Akzenttext auf Akzent-hell) | Text ≥ 4,5:1 | 5,89:1 | ✅ bestanden |
| `--c-border` #687774 | `--c-bg` #ffffff | Formularfeld-Rahmen vs. Hintergrund | UI/Grafik ≥ 3:1 | 4,69:1 | ✅ bestanden |
| `--c-border` #687774 | `--c-surface` #f3f7f6 | Formularfeld-Rahmen vs. Karte | UI/Grafik ≥ 3:1 | 4,34:1 | ✅ bestanden |
| `--c-focus` #5b2a86 | `--c-bg` #ffffff | Fokusindikator vs. Hintergrund | UI/Grafik ≥ 3:1 | 9,90:1 | ✅ bestanden |
| `--c-focus` #5b2a86 | `--c-surface` #f3f7f6 | Fokusindikator vs. Karte | UI/Grafik ≥ 3:1 | 9,17:1 | ✅ bestanden |
| `--c-focus` #5b2a86 | `--c-surface-2` #e4eeec | Fokusindikator vs. Hervorhebung | UI/Grafik ≥ 3:1 | 8,37:1 | ✅ bestanden |
| `--c-error` #b3261e | `--c-bg` #ffffff | Fehlermeldung auf Hintergrund | Text ≥ 4,5:1 | 6,54:1 | ✅ bestanden |
| `--c-error` #b3261e | `--c-error-bg` #fdecea | Fehlerzusammenfassung | Text ≥ 4,5:1 | 5,72:1 | ✅ bestanden |
| `--c-success` #1f6b33 | `--c-success-bg` #e6f4ea | Erfolgsmeldung | Text ≥ 4,5:1 | 5,76:1 | ✅ bestanden |
| `--c-logo-house` #0a6b5e | `--c-bg` #ffffff | Logo: Haus vs. Hintergrund (Grafik, 1.4.11) | UI/Grafik ≥ 3:1 | 6,41:1 | ✅ bestanden |
| `--c-logo-leaf` #ffffff | `--c-logo-house` #0a6b5e | Logo: Kleeblatt vs. Haus | UI/Grafik ≥ 3:1 | 6,41:1 | ✅ bestanden |
| `--c-logo-wg` #0a6b5e | `--c-bg` #ffffff | Logo-Schriftzug „WG“ (Logos sind von 1.4.3 ausgenommen, trotzdem geprüft) | großer Text ≥ 3:1 | 6,41:1 | ✅ bestanden |
| `--c-logo-rest` #17201f | `--c-bg` #ffffff | Logo-Schriftzug „lück“ | großer Text ≥ 3:1 | 16,63:1 | ✅ bestanden |

## Dunkler Modus

| Vordergrund | Hintergrund | Verwendung | Anforderung | Kontrast | Ergebnis |
|---|---|---|---|---|---|
| `--c-text` #ecf3f1 | `--c-bg` #101817 | Fließtext auf Seitenhintergrund | Text ≥ 4,5:1 | 16,01:1 | ✅ bestanden |
| `--c-text` #ecf3f1 | `--c-surface` #172220 | Text auf Karten/Flächen | Text ≥ 4,5:1 | 14,51:1 | ✅ bestanden |
| `--c-text` #ecf3f1 | `--c-surface-2` #22302d | Text auf Hervorhebungen (Tabellenkopf) | Text ≥ 4,5:1 | 12,20:1 | ✅ bestanden |
| `--c-text-muted` #b8c7c3 | `--c-bg` #101817 | Sekundärtext auf Hintergrund | Text ≥ 4,5:1 | 10,30:1 | ✅ bestanden |
| `--c-text-muted` #b8c7c3 | `--c-surface` #172220 | Sekundärtext auf Karten | Text ≥ 4,5:1 | 9,33:1 | ✅ bestanden |
| `--c-link` #7fdccb | `--c-bg` #101817 | Links auf Hintergrund | Text ≥ 4,5:1 | 11,16:1 | ✅ bestanden |
| `--c-link` #7fdccb | `--c-surface` #172220 | Links auf Karten/Footer | Text ≥ 4,5:1 | 10,11:1 | ✅ bestanden |
| `--c-link-hover` #a9e9dd | `--c-bg` #101817 | Links (Hover) | Text ≥ 4,5:1 | 13,21:1 | ✅ bestanden |
| `--c-on-primary` #0b1e1b | `--c-primary` #62d1bf | Text auf Primär-Button | Text ≥ 4,5:1 | 9,37:1 | ✅ bestanden |
| `--c-on-primary` #0b1e1b | `--c-primary-hover` #8be0d1 | Text auf Primär-Button (Hover) | Text ≥ 4,5:1 | 11,25:1 | ✅ bestanden |
| `--c-primary` #62d1bf | `--c-bg` #101817 | Primär-Button-Fläche / Rahmen Sekundär-Button vs. Hintergrund | UI/Grafik ≥ 3:1 | 9,78:1 | ✅ bestanden |
| `--c-on-accent` #17201f | `--c-accent` #f4a259 | Text auf Akzentfläche | Text ≥ 4,5:1 | 8,04:1 | ✅ bestanden |
| `--c-accent-text` #f8c38e | `--c-accent-soft` #3a2a1a | Badge „Beliebt“ (Akzenttext auf Akzent-hell) | Text ≥ 4,5:1 | 8,64:1 | ✅ bestanden |
| `--c-border` #8fa19d | `--c-bg` #101817 | Formularfeld-Rahmen vs. Hintergrund | UI/Grafik ≥ 3:1 | 6,65:1 | ✅ bestanden |
| `--c-border` #8fa19d | `--c-surface` #172220 | Formularfeld-Rahmen vs. Karte | UI/Grafik ≥ 3:1 | 6,03:1 | ✅ bestanden |
| `--c-focus` #d9b8ff | `--c-bg` #101817 | Fokusindikator vs. Hintergrund | UI/Grafik ≥ 3:1 | 10,51:1 | ✅ bestanden |
| `--c-focus` #d9b8ff | `--c-surface` #172220 | Fokusindikator vs. Karte | UI/Grafik ≥ 3:1 | 9,53:1 | ✅ bestanden |
| `--c-focus` #d9b8ff | `--c-surface-2` #22302d | Fokusindikator vs. Hervorhebung | UI/Grafik ≥ 3:1 | 8,01:1 | ✅ bestanden |
| `--c-error` #ff9a8f | `--c-bg` #101817 | Fehlermeldung auf Hintergrund | Text ≥ 4,5:1 | 8,82:1 | ✅ bestanden |
| `--c-error` #ff9a8f | `--c-error-bg` #3a1a18 | Fehlerzusammenfassung | Text ≥ 4,5:1 | 7,66:1 | ✅ bestanden |
| `--c-success` #8fd9a1 | `--c-success-bg` #16301e | Erfolgsmeldung | Text ≥ 4,5:1 | 8,54:1 | ✅ bestanden |
| `--c-logo-house` #62d1bf | `--c-bg` #101817 | Logo: Haus vs. Hintergrund (Grafik, 1.4.11) | UI/Grafik ≥ 3:1 | 9,78:1 | ✅ bestanden |
| `--c-logo-leaf` #101817 | `--c-logo-house` #62d1bf | Logo: Kleeblatt vs. Haus | UI/Grafik ≥ 3:1 | 9,78:1 | ✅ bestanden |
| `--c-logo-wg` #62d1bf | `--c-bg` #101817 | Logo-Schriftzug „WG“ (Logos sind von 1.4.3 ausgenommen, trotzdem geprüft) | großer Text ≥ 3:1 | 9,78:1 | ✅ bestanden |
| `--c-logo-rest` #ecf3f1 | `--c-bg` #101817 | Logo-Schriftzug „lück“ | großer Text ≥ 3:1 | 16,01:1 | ✅ bestanden |

**Ergebnis:** Alle Farbpaare erfüllen WCAG 2.2 AA.

Information wird nie allein über Farbe vermittelt (SC 1.4.1): Links im Fließtext sind
unterstrichen, Fehler haben ein Textpräfix „Fehler:“ und ein Symbol, die aktive Seite in der
Navigation ist zusätzlich unterstrichen und per `aria-current="page"` ausgezeichnet.
