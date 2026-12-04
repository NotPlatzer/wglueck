// Kopiert Atkinson Hyperlegible (SIL OFL 1.1) aus dem npm-Paket @fontsource/atkinson-hyperlegible
// nach assets/fonts/, damit die Schrift lokal gehostet wird (kein Google-Fonts-CDN).
const fs = require('fs');
const path = require('path');
const pkg = path.join(__dirname, '..', 'node_modules', '@fontsource', 'atkinson-hyperlegible');
const out = path.join(__dirname, '..', 'assets', 'fonts');
fs.mkdirSync(out, { recursive: true });
const files = [];
for (const subset of ['latin', 'latin-ext']) {
  for (const variant of ['400-normal', '400-italic', '700-normal']) {
    files.push(`atkinson-hyperlegible-${subset}-${variant}.woff2`);
  }
}
for (const f of files) fs.copyFileSync(path.join(pkg, 'files', f), path.join(out, f));
fs.copyFileSync(path.join(pkg, 'LICENSE'), path.join(out, 'OFL.txt'));
const version = require(path.join(pkg, 'package.json')).version;
console.log(`Kopiert: ${files.length} woff2-Dateien + OFL.txt (Paketversion ${version})`);
