// Berechnet die Kontrastverhältnisse (WCAG 2.x, relative Luminanz) aller verwendeten
// Farbpaare direkt aus assets/css/tokens.css und schreibt docs/farben-kontrast.md.
// Aufruf: node tools/contrast.js   (Exit-Code 1, falls ein Paar die Anforderung verfehlt)
const fs = require('fs');
const path = require('path');

const css = fs.readFileSync(path.join(__dirname, '..', 'assets', 'css', 'tokens.css'), 'utf8');
function tokens(block) {
  const map = {};
  for (const m of block.matchAll(/--(c-[a-z0-9-]+):\s*(#[0-9a-fA-F]{6})/g)) map[m[1]] = m[2].toLowerCase();
  return map;
}
const darkStart = css.indexOf('@media (prefers-color-scheme: dark)');
const light = tokens(css.slice(0, darkStart));
const dark = { ...light, ...tokens(css.slice(darkStart)) };

function lum(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a, b) {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

// [Vordergrund, Hintergrund, Art, Verwendung]  – Art: text (4,5:1), large (3:1), ui (3:1)
const pairs = [
  ['c-text', 'c-bg', 'text', 'Fließtext auf Seitenhintergrund'],
  ['c-text', 'c-surface', 'text', 'Text auf Karten/Flächen'],
  ['c-text', 'c-surface-2', 'text', 'Text auf Hervorhebungen (Tabellenkopf)'],
  ['c-text-muted', 'c-bg', 'text', 'Sekundärtext auf Hintergrund'],
  ['c-text-muted', 'c-surface', 'text', 'Sekundärtext auf Karten'],
  ['c-link', 'c-bg', 'text', 'Links auf Hintergrund'],
  ['c-link', 'c-surface', 'text', 'Links auf Karten/Footer'],
  ['c-link-hover', 'c-bg', 'text', 'Links (Hover)'],
  ['c-on-primary', 'c-primary', 'text', 'Text auf Primär-Button'],
  ['c-on-primary', 'c-primary-hover', 'text', 'Text auf Primär-Button (Hover)'],
  ['c-primary', 'c-bg', 'ui', 'Primär-Button-Fläche / Rahmen Sekundär-Button vs. Hintergrund'],
  ['c-on-accent', 'c-accent', 'text', 'Text auf Akzentfläche'],
  ['c-accent-text', 'c-accent-soft', 'text', 'Badge „Beliebt“ (Akzenttext auf Akzent-hell)'],
  ['c-border', 'c-bg', 'ui', 'Formularfeld-Rahmen vs. Hintergrund'],
  ['c-border', 'c-surface', 'ui', 'Formularfeld-Rahmen vs. Karte'],
  ['c-focus', 'c-bg', 'ui', 'Fokusindikator vs. Hintergrund'],
  ['c-focus', 'c-surface', 'ui', 'Fokusindikator vs. Karte'],
  ['c-focus', 'c-surface-2', 'ui', 'Fokusindikator vs. Hervorhebung'],
  ['c-error', 'c-bg', 'text', 'Fehlermeldung auf Hintergrund'],
  ['c-error', 'c-error-bg', 'text', 'Fehlerzusammenfassung'],
  ['c-success', 'c-success-bg', 'text', 'Erfolgsmeldung'],
  ['c-logo-house', 'c-bg', 'ui', 'Logo: Haus vs. Hintergrund (Grafik, 1.4.11)'],
  ['c-logo-leaf', 'c-logo-house', 'ui', 'Logo: Kleeblatt vs. Haus'],
  ['c-logo-wg', 'c-bg', 'large', 'Logo-Schriftzug „WG“ (Logos sind von 1.4.3 ausgenommen, trotzdem geprüft)'],
  ['c-logo-rest', 'c-bg', 'large', 'Logo-Schriftzug „lück“'],
];
const need = { text: 4.5, large: 3, ui: 3 };
const label = { text: 'Text ≥ 4,5:1', large: 'großer Text ≥ 3:1', ui: 'UI/Grafik ≥ 3:1' };

let failed = 0;
function table(name, t) {
  let out = `\n## ${name}\n\n| Vordergrund | Hintergrund | Verwendung | Anforderung | Kontrast | Ergebnis |\n|---|---|---|---|---|---|\n`;
  for (const [fg, bg, kind, use] of pairs) {
    const r = ratio(t[fg], t[bg]);
    const ok = r >= need[kind];
    if (!ok) failed++;
    out += `| \`--${fg}\` ${t[fg]} | \`--${bg}\` ${t[bg]} | ${use} | ${label[kind]} | ${r.toFixed(2).replace('.', ',')}:1 | ${ok ? '✅ bestanden' : '❌ NICHT bestanden'} |\n`;
  }
  return out;
}

const md = `# Farben und Kontraste (WCAG 2.2 AA)

Diese Datei wird automatisch von \`tools/contrast.js\` aus \`assets/css/tokens.css\` erzeugt
(\`npm run contrast\`). Berechnung nach der WCAG-Formel für die relative Luminanz.

Anforderungen: Text ≥ 4,5:1 (SC 1.4.3), großer Text ≥ 3:1, Bedienelemente, Grafiken
und Fokusindikator ≥ 3:1 (SC 1.4.11, 2.4.13 als Orientierung).

## Farbkonzept

- **Primärfarbe „WGlück-Petrol“** \`#0A6B5E\`: ein ruhiges Blau-Grün, das Wohnen, Ruhe und
  Wachstum (Kleeblatt) verbindet. Bewusst kein reines „Signalgrün“ und kein Türkis, die
  bei bekannten Marken (Banken, Messenger, Zahlungsdienste) üblich sind.
- **Akzentfarbe „Apricot“** \`#F4A259\`: warm, freundlich; nur als Fläche (Schornstein im
  Logo, Hervorhebungen) – nie als Textfarbe auf Weiß.
- **Neutrale Grautöne** mit leichtem Grünstich (\`#17201F\` … \`#F3F7F6\`).
- **Fokusfarbe Violett** \`#5B2A86\` (hell) bzw. \`#D9B8FF\` (dunkel): unterscheidet sich klar
  von Primär-, Fehler- und Erfolgsfarbe.
- Dunkler Modus über \`prefers-color-scheme: dark\`, ebenfalls vollständig geprüft.
${table('Heller Modus', light)}${table('Dunkler Modus', dark)}
**Ergebnis:** ${failed === 0 ? 'Alle Farbpaare erfüllen WCAG 2.2 AA.' : failed + ' Farbpaar(e) verfehlen die Anforderung!'}

Information wird nie allein über Farbe vermittelt (SC 1.4.1): Links im Fließtext sind
unterstrichen, Fehler haben ein Textpräfix „Fehler:“ und ein Symbol, die aktive Seite in der
Navigation ist zusätzlich unterstrichen und per \`aria-current="page"\` ausgezeichnet.
`;
fs.writeFileSync(path.join(__dirname, '..', 'docs', 'farben-kontrast.md'), md);
console.log(md.split('\n').filter((l) => l.includes('NICHT') || l.startsWith('**Ergebnis')).join('\n'));
process.exit(failed ? 1 : 0);
