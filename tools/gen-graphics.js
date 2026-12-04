// Erzeugt alle Grafiken von WGlück per Code (Nachweis der eigenen Urheberschaft):
//  - Wortbildmarke (hell/dunkel), Bildmarke, App-Icon/Favicon (SVG + PNG)
//  - animierte Bewegungsmarke als Inline-SVG-Partial (src/partials/logo-anim.svg)
//  - Icons (Strichgrafiken, currentColor), Team-Avatare (Initialen), Illustration
//  - App-Mockups (Smartphone-Rahmen mit Putzplan, Einkaufsliste, Ausgaben, Schwarzes Brett)
// Der Schriftzug wird mit opentype.js aus Atkinson Hyperlegible Bold (SIL OFL 1.1) in
// Pfade umgewandelt, damit die Logo-Dateien ohne Schriftdatei überall gleich aussehen.
// PNG-Exporte rendert Playwright (Chromium) mit der lokal gehosteten Schrift.
// Aufruf: node tools/gen-graphics.js
const fs = require('fs');
const path = require('path');
const opentype = require('opentype.js');

const ROOT = path.join(__dirname, '..');
const IMG = path.join(ROOT, 'assets', 'img');
const ICONS = path.join(IMG, 'icons');
fs.mkdirSync(ICONS, { recursive: true });
const write = (p, s) => { fs.writeFileSync(p, s.trim() + '\n'); console.log('  ✓', path.relative(ROOT, p)); };

// ---------------------------------------------------------------- Farben
const C = {
  petrol: '#0A6B5E', petrolLight: '#62D1BF', apricot: '#F4A259',
  ink: '#17201F', paper: '#FFFFFF', night: '#101817', mist: '#ECF3F1',
  surface: '#F3F7F6', surface2: '#E4EEEC', muted: '#45524F',
};

// ---------------------------------------------------------------- Schrift
const fontBuf = fs.readFileSync(path.join(ROOT, 'node_modules/@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-700-normal.woff'));
const font = opentype.parse(fontBuf.buffer.slice(fontBuf.byteOffset, fontBuf.byteOffset + fontBuf.length));

// ---------------------------------------------------------------- Bildmarke
// Haus (WG) mit Kleeblatt-Fenster (Glück). Koordinatensystem 0..100.
const HOUSE = 'M50 8 L93 44 L84 44 L84 92 L16 92 L16 44 L7 44 Z';
const CHIMNEY = 'M66 12 h11 v22 h-11 z';
// Ein herzförmiges Blatt, Spitze im Ursprung, zeigt nach oben
const LEAF = 'M0 -1 C-1.8 -5 -10 -6.5 -10 -12.5 C-10 -17.5 -3.8 -19.5 0 -14.5 C3.8 -19.5 10 -17.5 10 -12.5 C10 -6.5 1.8 -5 0 -1 Z';
const CLOVER_C = [50, 65];
const STEM = 'M50 66 q2.5 10 10 17';
const leafNames = ['t', 'r', 'b', 'l'];

function cloverSvg(leafFill, { classes = false } = {}) {
  const leaves = leafNames.map((n, i) =>
    `<g transform="translate(${CLOVER_C[0]} ${CLOVER_C[1]}) rotate(${i * 90}) scale(1.15)"><path${classes ? ` class="leaf leaf-${n}"` : ''} d="${LEAF}"${classes ? '' : ` fill="${leafFill}"`}/></g>`).join('');
  const stem = `<path${classes ? ' class="stem"' : ''} d="${STEM}"${classes ? '' : ` fill="none" stroke="${leafFill}" stroke-width="3" stroke-linecap="round"`}/>`;
  return stem + leaves;
}
function markSvg({ house, leaf, chimney }, { classes = false } = {}) {
  return `<path${classes ? ' class="chimney"' : ''} d="${CHIMNEY}"${classes ? '' : ` fill="${chimney}"`}/>` +
    `<path${classes ? ' class="house"' : ''} d="${HOUSE}"${classes ? '' : ` fill="${house}" stroke="${house}"`} stroke-width="6" stroke-linejoin="round"/>` +
    cloverSvg(leaf, { classes });
}

// ---------------------------------------------------------------- Wortmarke
const FS = 66, BASE = 79, TX = 112;
const wgW = font.getAdvanceWidth('WG', FS);
const pWG = font.getPath('WG', TX, BASE, FS).toPathData(2);
const pRest = font.getPath('lück', TX + wgW, BASE, FS).toPathData(2);
const totalW = Math.ceil(TX + font.getAdvanceWidth('WGlück', FS) + 6);

function logoSvg(v, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} 100" width="${totalW * 2}" height="200" role="img" aria-labelledby="t">
<title id="t">${title}</title>
${markSvg(v)}
<path d="${pWG}" fill="${v.wg}"/>
<path d="${pRest}" fill="${v.rest}"/>
</svg>`;
}
const LIGHT = { house: C.petrol, leaf: C.paper, chimney: C.apricot, wg: C.petrol, rest: C.ink };
const DARK = { house: C.petrolLight, leaf: C.night, chimney: C.apricot, wg: C.petrolLight, rest: C.mist };

console.log('Marken:');
write(path.join(IMG, 'logo-hell.svg'), logoSvg(LIGHT, 'WGlück – Wortbildmarke für hellen Hintergrund'));
write(path.join(IMG, 'logo-dunkel.svg'), logoSvg(DARK, 'WGlück – Wortbildmarke für dunklen Hintergrund'));
write(path.join(IMG, 'bildmarke.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="200" height="200" role="img" aria-labelledby="t">
<title id="t">WGlück – Bildmarke: Haus mit Kleeblatt-Fenster</title>
${markSvg(LIGHT)}
</svg>`);
write(path.join(IMG, 'bildmarke-dunkel.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="200" height="200" role="img" aria-labelledby="t">
<title id="t">WGlück – Bildmarke für dunklen Hintergrund</title>
${markSvg(DARK)}
</svg>`);

// App-Icon / Favicon: abgerundetes Quadrat in Petrol, Haus weiß, Kleeblatt in Petrol
const appIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">
<title>WGlück – App-Icon</title>
<rect width="100" height="100" rx="22" fill="${C.petrol}"/>
<g transform="translate(13 11) scale(0.74)">${markSvg({ house: C.paper, leaf: C.petrol, chimney: C.apricot })}</g>
</svg>`;
write(path.join(IMG, 'app-icon.svg'), appIcon);
write(path.join(ROOT, 'favicon.svg'), appIcon);

// Bewegungsmarke als Inline-Partial (Farben über CSS-Klassen → Hell/Dunkel automatisch)
write(path.join(ROOT, 'src', 'partials', 'logo-anim.svg'), `<svg class="logo-anim is-playing" id="logo-anim" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} 100" width="${totalW * 2}" height="200" role="img" aria-labelledby="logo-anim-title" focusable="false">
<title id="logo-anim-title">WGlück</title>
${markSvg({}, { classes: true })}
<g class="wordmark"><path class="wm-wg" d="${pWG}"/><path class="wm-rest" d="${pRest}"/></g>
</svg>`);

// ---------------------------------------------------------------- Icons
console.log('Icons:');
const icon = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const icons = {
  putzplan: '<path d="M18.5 2.5 12.5 12"/><path d="M8 12h9l1.5 9.5h-12z"/><path d="M10.5 16v5.5M14 16v5.5"/>',
  einkauf: '<path d="M5 8h14l-1.2 13H6.2z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>',
  ausgaben: '<circle cx="9" cy="9" r="6"/><path d="M14.6 9.6a6 6 0 1 1-5 5"/><path d="M10.5 7a2.5 2.5 0 1 0 0 4M6.5 8.3h3M6.5 9.8h3"/>',
  brett: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="m7 10.5 2 2 3.5-4M14.5 9.5H17M14.5 12.5H17"/><path d="M8 21h8M12 17v4"/>',
  warenkorb: '<path d="M2.5 4h2.2l2.5 11h10.6L20.5 8H6"/><circle cx="9.5" cy="19.5" r="1.5"/><circle cx="16.5" cy="19.5" r="1.5"/>',
  menue: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  ton: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
};
for (const [n, b] of Object.entries(icons)) write(path.join(ICONS, `${n}.svg`), icon(b));

// ---------------------------------------------------------------- Avatare
console.log('Avatare & Illustration:');
const team = [['ab', 'AB', C.petrol], ['jm', 'JM', '#5B2A86'], ['sf', 'SF', '#8A4A0B'], ['rp', 'RP', '#45524F']];
for (const [id, ini, col] of team) {
  write(path.join(IMG, `avatar-${id}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="128" height="128">
<circle cx="32" cy="32" r="32" fill="${col}"/>
<path d="${font.getPath(ini, 32 - font.getAdvanceWidth(ini, 24) / 2, 40.5, 24).toPathData(2)}" fill="#FFFFFF"/>
</svg>`);
}

// Illustration „Gemeinsam wohnen“: drei Häuser, Sonne, Kleeblatt
write(path.join(IMG, 'illustration-gemeinsam.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" width="800" height="480">
<rect width="400" height="240" rx="24" fill="${C.surface}"/>
<circle cx="326" cy="62" r="28" fill="${C.apricot}"/>
<path d="M0 196 Q100 176 200 192 T400 186 V240 H0 Z" fill="${C.surface2}"/>
<g transform="translate(40 86) scale(1.05)"><path d="${HOUSE}" fill="#5B2A86" stroke="#5B2A86" stroke-width="6" stroke-linejoin="round"/><rect x="38" y="58" width="24" height="34" rx="3" fill="${C.paper}"/></g>
<g transform="translate(148 52) scale(1.4)">${markSvg(LIGHT)}</g>
<g transform="translate(286 100) scale(0.95)"><path d="${HOUSE}" fill="#8A4A0B" stroke="#8A4A0B" stroke-width="6" stroke-linejoin="round"/><rect x="28" y="52" width="16" height="16" rx="2" fill="${C.paper}"/><rect x="56" y="52" width="16" height="16" rx="2" fill="${C.paper}"/></g>
<path d="M120 206 h40 M240 206 h40" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 8"/>
</svg>`);

// ---------------------------------------------------------------- Mockups
console.log('App-Mockups:');
const F = 'font-family="Atkinson Hyperlegible, Arial, sans-serif"';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function phone(title, subtitle, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 600" width="300" height="600" ${F}>
<rect x="2" y="2" width="296" height="596" rx="42" fill="${C.ink}"/>
<rect x="14" y="14" width="272" height="572" rx="32" fill="${C.paper}"/>
<rect x="115" y="24" width="70" height="16" rx="8" fill="${C.ink}"/>
<text x="38" y="38" font-size="12" font-weight="700" fill="${C.ink}">9:41</text>
<path d="M14 54 h272 v66 h-272 z" fill="${C.petrol}"/>
<g transform="translate(30 66) scale(0.38)">${markSvg({ house: C.paper, leaf: C.petrol, chimney: C.apricot })}</g>
<text x="78" y="86" font-size="19" font-weight="700" fill="${C.paper}">${esc(title)}</text>
<text x="78" y="106" font-size="12.5" fill="${C.paper}">${esc(subtitle)}</text>
${body}
<rect x="14" y="532" width="272" height="54" fill="${C.surface}"/>
${['Putzen', 'Einkauf', 'Geld', 'Brett'].map((t, i) => `<text x="${50 + i * 67}" y="565" font-size="11.5" text-anchor="middle" font-weight="700" fill="${title.startsWith(['Putz', 'Eink', 'Ausg', 'Schw'][i]) ? C.petrol : C.muted}">${t}</text>`).join('')}
<rect x="110" y="574" width="80" height="4" rx="2" fill="${C.ink}"/>
</svg>`;
}
const row = (y, main, sub, right, done = false, rightColor = C.muted) => `
<rect x="26" y="${y}" width="248" height="58" rx="12" fill="${C.surface}"/>
<rect x="38" y="${y + 17}" width="24" height="24" rx="6" fill="${done ? C.petrol : C.paper}" stroke="${C.petrol}" stroke-width="2"/>
${done ? `<path d="m44 ${y + 29} 4 4 8-8" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
<text x="74" y="${y + 26}" font-size="15" font-weight="700" fill="${C.ink}"${done ? ' text-decoration="line-through"' : ''}>${esc(main)}</text>
<text x="74" y="${y + 45}" font-size="12.5" fill="${C.muted}">${esc(sub)}</text>
${right ? `<text x="262" y="${y + 35}" font-size="13" font-weight="700" text-anchor="end" fill="${rightColor}">${esc(right)}</text>` : ''}`;

const mockups = {
  putzplan: phone('Putzplan', 'KW 49 · rotiert jeden Montag',
    row(136, 'Küche', 'Lena · bis Sonntag', '', true) +
    row(202, 'Bad', 'Mo · bis Mittwoch', 'heute', false, C.petrol) +
    row(268, 'Müll rausbringen', 'Tarek · Di & Fr', '') +
    row(334, 'Staubsaugen', 'Jule · bis Freitag', '') +
    `<rect x="26" y="410" width="248" height="50" rx="12" fill="${C.petrol}"/>
<text x="150" y="441" font-size="17" font-weight="700" text-anchor="middle" fill="#fff">Erledigt!</text>
<text x="150" y="490" font-size="12.5" text-anchor="middle" fill="${C.muted}">Nächste Woche: Lena → Bad, Mo → Müll …</text>`),
  einkauf: phone('Einkaufsliste', '6 Dinge · 2 erledigt',
    row(136, 'Hafermilch', '2 Packungen · Jule', '', true) +
    row(202, 'Spülmittel', 'Mo', '', true) +
    row(268, 'Nudeln', '3 × 500 g · Lena', '') +
    row(334, 'Tomaten', '1 kg · Tarek', '') +
    row(400, 'Klopapier', 'dringend!', '!', false, '#B3261E') +
    `<rect x="26" y="470" width="248" height="44" rx="12" fill="${C.paper}" stroke="${C.muted}" stroke-width="2"/>
<text x="42" y="497" font-size="14" fill="${C.muted}">+ Hinzufügen …</text>`),
  ausgaben: phone('Ausgaben', 'Dezember · Abrechnung am 31.',
    `<rect x="26" y="136" width="248" height="82" rx="14" fill="${C.surface2}"/>
<text x="42" y="162" font-size="13" fill="${C.muted}">Gesamt diesen Monat</text>
<text x="42" y="198" font-size="30" font-weight="700" fill="${C.ink}">312,40 €</text>
<text x="26" y="248" font-size="14" font-weight="700" fill="${C.ink}">Wer schuldet wem?</text>` +
    row(258, 'Lena → Tarek', 'Einkauf Hofer, Strom', '18,20 €', false, C.petrol) +
    row(324, 'Jule → Mo', 'Internet', '7,50 €', false, C.petrol) +
    row(390, 'Mo → Lena', 'WG-Pizza', '4,80 €', false, C.petrol) +
    `<text x="150" y="480" font-size="12.5" text-anchor="middle" fill="${C.muted}">Alle Beträge aus euren eigenen Eingaben.</text>`),
  brett: phone('Schwarzes Brett', '2 neue Beiträge',
    `<rect x="26" y="136" width="248" height="150" rx="14" fill="${C.surface}"/>
<text x="42" y="164" font-size="15" font-weight="700" fill="${C.ink}">Abstimmung: WG-Party am Samstag?</text>
<text x="42" y="196" font-size="13" fill="${C.ink}">Ja</text><rect x="80" y="184" width="150" height="16" rx="8" fill="${C.surface2}"/><rect x="80" y="184" width="112" height="16" rx="8" fill="${C.petrol}"/><text x="262" y="197" font-size="13" text-anchor="end" fill="${C.ink}">3</text>
<text x="42" y="228" font-size="13" fill="${C.ink}">Nein</text><rect x="80" y="216" width="150" height="16" rx="8" fill="${C.surface2}"/><rect x="80" y="216" width="38" height="16" rx="8" fill="${C.petrol}"/><text x="262" y="229" font-size="13" text-anchor="end" fill="${C.ink}">1</text>
<text x="42" y="268" font-size="12.5" fill="${C.muted}">Endet morgen um 18 Uhr</text>
<rect x="26" y="302" width="248" height="96" rx="14" fill="#FDEBD8"/>
<text x="42" y="330" font-size="15" font-weight="700" fill="${C.ink}">Heizungswartung</text>
<text x="42" y="352" font-size="13" fill="${C.ink}">Dienstag 8–12 Uhr, bitte</text>
<text x="42" y="370" font-size="13" fill="${C.ink}">Zugang zur Küche freihalten.</text>
<text x="42" y="388" font-size="12" fill="${C.muted}">Tarek · vor 2 Std.</text>
<rect x="26" y="414" width="248" height="50" rx="12" fill="${C.petrol}"/>
<text x="150" y="445" font-size="16" font-weight="700" text-anchor="middle" fill="#fff">Neuer Beitrag</text>`),
};
for (const [n, s] of Object.entries(mockups)) write(path.join(IMG, `mockup-${n}.svg`), s);

// ---------------------------------------------------------------- PNG-Export
(async () => {
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  // Schrift als Data-URL einbetten (file://-Zugriffe sind aus about:blank gesperrt)
  const f64 = (w) => fs.readFileSync(path.join(ROOT, `assets/fonts/atkinson-hyperlegible-latin-${w}-normal.woff2`)).toString('base64');
  const css = `@font-face{font-family:"Atkinson Hyperlegible";font-weight:400;src:url(data:font/woff2;base64,${f64(400)}) format("woff2")}
@font-face{font-family:"Atkinson Hyperlegible";font-weight:700;src:url(data:font/woff2;base64,${f64(700)}) format("woff2")}
html,body{margin:0;background:transparent}svg{display:block}`;
  async function render(svg, w, h, out, scale = 1) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
    await page.setContent(`<!doctype html><html><head><style>${css}</style></head><body>${svg.replace(/width="\d+" height="\d+"/, `width="${w}" height="${h}"`)}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: out, omitBackground: true });
    await page.close();
    console.log('  ✓', path.relative(ROOT, out));
  }
  console.log('PNG-Export:');
  for (const n of Object.keys(mockups)) await render(mockups[n], 300, 600, path.join(IMG, `mockup-${n}.png`), 1.5);
  await render(appIcon, 32, 32, path.join(ROOT, 'favicon-32.png'));
  await render(appIcon, 180, 180, path.join(ROOT, 'apple-touch-icon.png'));
  await render(appIcon, 512, 512, path.join(IMG, 'app-icon-512.png'));
  await browser.close();
})();
