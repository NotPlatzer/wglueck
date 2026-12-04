// Startet den Test-Server, führt pa11y-ci (WCAG2AA) aus und beendet den Server wieder.
// Aufruf: node tools/run-pa11y.js   – Ergebnis zusätzlich in docs/pa11y-ergebnisse.json
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');
const { start } = require('./static-server');

(async () => {
  const server = await start(4321);
  const root = path.join(__dirname, '..');
  const bin = path.join(root, 'node_modules', 'pa11y-ci', 'bin', 'pa11y-ci.js');
  const child = spawn(process.execPath, [bin, '--config', path.join(root, '.pa11yci.js'), '--json'], { cwd: root });
  let out = '';
  child.stdout.on('data', (d) => { out += d; });
  child.stderr.on('data', (d) => process.stderr.write(d));
  child.on('close', (code) => {
    server.close();
    try {
      const json = JSON.parse(out);
      fs.writeFileSync(path.join(root, 'docs', 'pa11y-ergebnisse.json'), JSON.stringify(json, null, 2));
      console.log(`pa11y-ci (WCAG2AA): ${json.passes}/${json.total} URLs ohne Fehler, ${json.errors} Fehler`);
      for (const [url, issues] of Object.entries(json.results)) {
        for (const i of issues) console.log(`  ✗ ${url}: ${i.code}\n      ${i.message}\n      ${i.selector}`);
      }
    } catch (e) {
      console.log(out);
    }
    process.exit(code);
  });
})();
