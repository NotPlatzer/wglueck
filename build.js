// WGlück – kleiner statischer Seitengenerator (ohne Abhängigkeiten).
// Liest src/pages/*.html (Front-Matter + Inhalt von <main>), setzt Header, Footer und
// Cookie-Dialog aus src/partials/ ein und schreibt fertiges, ohne JavaScript lesbares HTML
// in den Projektordner. Außerdem erzeugt er die Medien-/Lizenztabelle (credits.html und
// docs/medien-lizenzen.md) aus einer einzigen Quelle: src/data/medien.json.
//
// Aufruf: node build.js
//
// Platzhalter in Seiten und Partials:
//   {{> name}}        bindet src/partials/name.html bzw. name.svg ein
//   {{icon name}}     bindet assets/img/icons/name.svg inline ein (dekorativ, aria-hidden)
//   {{media-table}}   Medien-/Lizenztabelle
//   {{stand}}         Stand-Datum
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const STAND = new Date().toLocaleDateString('de-AT', { day: 'numeric', month: 'long', year: 'numeric' });

const partial = (name) => {
  for (const ext of ['.html', '.svg']) {
    const p = path.join(SRC, 'partials', name + ext);
    if (fs.existsSync(p)) return fs.readFileSync(p, 'utf8').trim();
  }
  throw new Error('Partial fehlt: ' + name);
};
const icon = (name) => fs.readFileSync(path.join(ROOT, 'assets/img/icons', name + '.svg'), 'utf8').trim()
  .replace('<svg ', '<svg class="icon" aria-hidden="true" focusable="false" ');

const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// --------------------------------------------------------------- Medientabelle
const media = JSON.parse(fs.readFileSync(path.join(SRC, 'data', 'medien.json'), 'utf8'));
const COLS = [['datei', 'Datei'], ['art', 'Medienart'], ['titel', 'Titel'], ['urheber', 'Urheber'], ['quelle', 'Quelle'],
  ['lizenz', 'Lizenz'], ['aenderungen', 'Änderungen'], ['zweck', 'Verwendungszweck']];

function mediaTableHtml() {
  const rows = media.map((m) => '<tr>' + COLS.map(([k, label]) => {
    let v = k === 'datei' ? m.datei.map((d) => `<code>${escHtml(d)}</code>`).join('<br>') : escHtml(m[k]);
    if (k === 'lizenz') v = m.lizenzUrl ? `<a href="${escHtml(m.lizenzUrl)}">${escHtml(m.lizenz)}</a>` : escHtml(m.lizenz);
    if (k === 'quelle' && m.quelleUrl) v = `<a href="${escHtml(m.quelleUrl)}">${escHtml(m.quelle)}</a>`;
    return k === 'datei' ? `<th scope="row" data-label="${label}">${v}</th>` : `<td data-label="${label}">${v}</td>`;
  }).join('') + '</tr>').join('\n');
  return `<table class="table-stack credits-table">
<caption>Alle auf dieser Website verwendeten Medien (Stand: ${STAND})</caption>
<thead><tr>${COLS.map(([, l]) => `<th scope="col">${l}</th>`).join('')}</tr></thead>
<tbody>
${rows}
</tbody>
</table>`;
}
function mediaTableMd() {
  const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
  const head = `| ${COLS.map(([, l]) => l).join(' | ')} |\n|${COLS.map(() => '---').join('|')}|\n`;
  return head + media.map((m) => '| ' + COLS.map(([k]) => {
    if (k === 'datei') return m.datei.map((d) => '`' + d + '`').join('<br>');
    if (k === 'lizenz' && m.lizenzUrl) return `[${cell(m.lizenz)}](${m.lizenzUrl.startsWith('http') ? m.lizenzUrl : '../' + m.lizenzUrl})`;
    if (k === 'quelle' && m.quelleUrl) return `[${cell(m.quelle)}](${m.quelleUrl.startsWith('http') ? m.quelleUrl : '../' + m.quelleUrl})`;
    return cell(m[k]);
  }).join(' | ') + ' |').join('\n') + '\n';
}

// --------------------------------------------------------------- Seiten
function parsePage(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error('Front-Matter fehlt in ' + file);
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: m[2].trim() };
}

function expand(html) {
  for (let i = 0; i < 3; i++) {
    html = html
      .replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (_, n) => partial(n))
      .replace(/\{\{icon\s+([\w-]+)\s*\}\}/g, (_, n) => icon(n))
      .replace(/\{\{media-table\}\}/g, mediaTableHtml)
      .replace(/\{\{stand\}\}/g, STAND);
  }
  return html;
}

function markCurrent(html, file) {
  // aria-current="page" für Links auf die aktuelle Seite (Header- und Footer-Navigation)
  return html.replace(/<a ([^>]*?)href="([^"#]+)"([^>]*)>/g, (all, a, href, b) =>
    href === file && !/aria-current/.test(a + b) && /data-nav/.test(a + b) ? `<a ${a}href="${href}"${b} aria-current="page">` : all);
}

const COMMON_SCRIPTS = ['storage.js', 'analytics-mock.js', 'consent.js', 'nav.js', 'cart.js'];

function render(file, { meta, body }) {
  const title = file === 'index.html' ? 'WGlück – die App für eure WG' : `${meta.title} – WGlück`;
  const scripts = [...COMMON_SCRIPTS, ...(meta.scripts ? meta.scripts.split(/\s+/) : [])];
  const page = `<!DOCTYPE html>
<html lang="de" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escHtml(title)}</title>
<meta name="description" content="${escHtml(meta.description || '')}">
<meta name="robots" content="noindex">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="stylesheet" href="assets/css/tokens.css">
<link rel="stylesheet" href="assets/css/base.css">
<link rel="stylesheet" href="assets/css/components.css">
<script>document.documentElement.classList.replace("no-js", "js");</script>
${scripts.map((s) => `<script src="assets/js/${s}" defer></script>`).join('\n')}
</head>
<body>
${partial('header')}
<main id="inhalt" tabindex="-1">
${body}
</main>
${partial('footer')}
${partial('cookie-dialog')}
</body>
</html>
`;
  return markCurrent(expand(page), file);
}

const pages = fs.readdirSync(path.join(SRC, 'pages')).filter((f) => f.endsWith('.html'));
for (const f of pages) {
  fs.writeFileSync(path.join(ROOT, f), render(f, parsePage(path.join(SRC, 'pages', f))));
  console.log('  ✓', f);
}

// docs/medien-lizenzen.md aus derselben Quelle
const mdTpl = fs.readFileSync(path.join(SRC, 'data', 'medien-lizenzen.template.md'), 'utf8');
fs.writeFileSync(path.join(ROOT, 'docs', 'medien-lizenzen.md'), mdTpl.replace('{{media-table}}', mediaTableMd()).replace(/\{\{stand\}\}/g, STAND));
console.log('  ✓ docs/medien-lizenzen.md');
console.log(`${pages.length} Seiten gebaut.`);
