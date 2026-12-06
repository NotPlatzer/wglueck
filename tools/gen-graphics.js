// Erzeugt alle Grafiken von WGlück per Code (Nachweis der eigenen Urheberschaft):
//  - Wortbildmarke (hell/dunkel), Bildmarke, App-Icon/Favicon (SVG + PNG)
//  - animierte Bewegungsmarke als Inline-SVG-Partial (src/partials/logo-anim.svg)
//  - Icons (Strichgrafiken, currentColor), Team-Avatare (Initialen), Illustrationen (Szenen)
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

// Szenen-Illustrationen (3:2) für Startseite, Shop und „Über uns“
const leafAt = (x, y, rot, s, fill) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="${LEAF}" fill="${fill}"/></g>`;
const plant = (x, y, pot) => `<path d="M${x - 22} ${y} h44 l-6 40 h-32 z" fill="${pot}"/>` +
  leafAt(x, y, -35, 2.2, C.petrol) + leafAt(x, y, 0, 2.5, '#2F8F7F') + leafAt(x, y, 35, 2.2, C.petrol);
const check = (x, y) => `<path d="M${x} ${y} l5 5 l10 -11" fill="none" stroke="${C.petrol}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;

// Küche mit Putzplan am Kühlschrank
write(path.join(IMG, 'illustration-kueche.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="1200" height="800">
<rect width="600" height="400" rx="24" fill="${C.surface}"/>
<rect y="330" width="600" height="70" fill="${C.surface2}"/>
<rect x="60" y="50" width="150" height="115" rx="8" fill="#DCEFF4" stroke="${C.muted}" stroke-width="5"/>
<circle cx="170" cy="85" r="18" fill="${C.apricot}"/>
<path d="M135 52 v110 M62 108 h146" stroke="${C.muted}" stroke-width="4"/>
<rect x="240" y="50" width="130" height="80" rx="6" fill="#D5E2DF"/><path d="M305 52 v76" stroke="${C.surface}" stroke-width="4"/>
<circle cx="295" cy="95" r="4" fill="${C.muted}"/><circle cx="315" cy="95" r="4" fill="${C.muted}"/>
<rect x="40" y="230" width="340" height="100" fill="#D5E2DF"/>
<rect x="34" y="220" width="352" height="14" rx="4" fill="${C.muted}"/>
<path d="M140 234 v96 M260 234 v96" stroke="${C.surface}" stroke-width="4"/>
<circle cx="125" cy="282" r="4" fill="${C.muted}"/><circle cx="275" cy="282" r="4" fill="${C.muted}"/>
<rect x="160" y="208" width="80" height="12" rx="3" fill="#9FB3AF"/><path d="M220 208 v-22 h-14" fill="none" stroke="#9FB3AF" stroke-width="5" stroke-linecap="round"/>
${plant(320, 180, C.apricot)}
<rect x="410" y="90" width="140" height="240" rx="14" fill="${C.paper}" stroke="#C3D2CE" stroke-width="4"/>
<path d="M412 165 h136" stroke="#C3D2CE" stroke-width="4"/>
<rect x="420" y="112" width="8" height="34" rx="4" fill="#9FB3AF"/><rect x="420" y="180" width="8" height="44" rx="4" fill="#9FB3AF"/>
<g transform="rotate(-3 485 245)">
<rect x="437" y="185" width="96" height="120" rx="4" fill="#FFFDF5" stroke="#E2D6BF" stroke-width="2"/>
<rect x="447" y="197" width="54" height="7" rx="3" fill="${C.petrol}"/>
${[0, 1, 2, 3].map((i) => `<rect x="447" y="${217 + i * 21}" width="14" height="14" rx="2" fill="none" stroke="${C.muted}" stroke-width="2"/><rect x="468" y="${221 + i * 21}" width="${[50, 38, 46, 30][i]}" height="6" rx="3" fill="#B8C6C2"/>${i < 3 ? check(448, 225 + i * 21) : ''}`).join('')}
<circle cx="485" cy="188" r="7" fill="${C.apricot}"/>
</g>
</svg>`);

// Einkauf: Tasche mit Lebensmitteln auf dem Tisch
write(path.join(IMG, 'illustration-einkauf.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="1200" height="800">
<rect width="600" height="400" rx="24" fill="${C.surface}"/>
<circle cx="510" cy="80" r="34" fill="${C.apricot}" opacity="0.35"/>
<rect x="40" y="300" width="520" height="22" rx="6" fill="#B9773A"/>
<rect x="80" y="322" width="18" height="78" fill="#9A6230"/><rect x="502" y="322" width="18" height="78" fill="#9A6230"/>
<g transform="rotate(-18 270 140)"><rect x="200" y="122" width="150" height="34" rx="17" fill="#E0A96D"/><path d="M228 128 l12 22 M258 128 l12 22 M288 128 l12 22 M318 128 l12 22" stroke="#C48443" stroke-width="4" stroke-linecap="round"/></g>
${leafAt(330, 175, -20, 4.2, '#3E8E4F')}${leafAt(345, 178, 15, 3.8, '#4FA562')}
<rect x="350" y="105" width="34" height="90" rx="8" fill="#8EC3DB"/><rect x="358" y="82" width="18" height="28" rx="4" fill="#8EC3DB"/><rect x="356" y="76" width="22" height="9" rx="3" fill="${C.petrol}"/>
<path d="M205 180 h190 l-18 120 h-154 z" fill="${C.petrol}"/>
<path d="M250 182 q0 -55 50 -55 q50 0 50 55" fill="none" stroke="${C.petrol}" stroke-width="9" stroke-linecap="round"/>
<g transform="translate(270 205) scale(0.6)">${cloverSvg(C.paper)}</g>
<circle cx="130" cy="278" r="22" fill="#D2544C"/><path d="M130 257 q2 -10 10 -12" fill="none" stroke="#6B4423" stroke-width="3" stroke-linecap="round"/>${leafAt(138, 252, 60, 0.9, '#3E8E4F')}
<circle cx="172" cy="282" r="18" fill="${C.apricot}"/>
<g transform="rotate(6 470 270)"><rect x="430" y="232" width="80" height="62" rx="3" fill="${C.paper}" stroke="#D5DEDB" stroke-width="2"/>
${[0, 1, 2, 3].map((i) => `<rect x="440" y="${244 + i * 11}" width="${[44, 56, 36, 50][i]}" height="5" rx="2" fill="#B8C6C2"/>`).join('')}</g>
</svg>`);

// Wohnzimmer mit Sofa, Lampe und Pflanze
write(path.join(IMG, 'illustration-wohnzimmer.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="1200" height="800">
<rect width="600" height="400" rx="24" fill="${C.surface}"/>
<rect y="310" width="600" height="90" fill="${C.surface2}"/>
<ellipse cx="300" cy="360" rx="220" ry="28" fill="${C.apricot}" opacity="0.4"/>
<rect x="240" y="60" width="120" height="90" rx="6" fill="${C.paper}" stroke="${C.muted}" stroke-width="5"/>
<g transform="translate(270 72) scale(0.6)">${markSvg({ house: C.petrol, leaf: C.paper, chimney: C.apricot })}</g>
<rect x="150" y="190" width="300" height="80" rx="22" fill="${C.petrol}"/>
<rect x="130" y="240" width="340" height="60" rx="18" fill="#0D7F70"/>
<rect x="115" y="215" width="40" height="90" rx="18" fill="${C.petrol}"/><rect x="445" y="215" width="40" height="90" rx="18" fill="${C.petrol}"/>
<rect x="150" y="300" width="12" height="18" fill="${C.muted}"/><rect x="438" y="300" width="12" height="18" fill="${C.muted}"/>
<rect x="175" y="205" width="62" height="50" rx="14" fill="${C.apricot}" transform="rotate(-8 206 230)"/>
<rect x="362" y="205" width="62" height="50" rx="14" fill="#5B2A86" transform="rotate(8 393 230)"/>
<path d="M540 330 v-200" stroke="${C.muted}" stroke-width="5"/><ellipse cx="540" cy="332" rx="26" ry="6" fill="${C.muted}"/>
<circle cx="540" cy="135" r="44" fill="${C.apricot}" opacity="0.25"/>
<path d="M512 140 l10 -40 h36 l10 40 z" fill="${C.apricot}"/>
${plant(60, 268, '#8A4A0B')}
<rect x="235" y="318" width="130" height="12" rx="4" fill="#B9773A"/><rect x="245" y="330" width="8" height="26" fill="#9A6230"/><rect x="347" y="330" width="8" height="26" fill="#9A6230"/>
<rect x="262" y="298" width="22" height="20" rx="3" fill="${C.paper}"/><path d="M284 303 q9 0 9 6 q0 6 -9 6" fill="none" stroke="${C.paper}" stroke-width="3"/>
<rect x="305" y="308" width="44" height="10" rx="2" fill="#5B2A86"/>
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
