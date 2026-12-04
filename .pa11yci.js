// Konfiguration für pa11y-ci (Standard WCAG2AA, Runner HTML_CodeSniffer).
// Start über: node tools/run-pa11y.js (startet vorher den lokalen Test-Server auf Port 4321)
const fs = require('fs');
const { chromium } = require('playwright');

const pages = fs.readdirSync(__dirname).filter((f) => f.endsWith('.html')).sort();

module.exports = {
  defaults: {
    standard: 'WCAG2AA',
    runners: ['htmlcs'],
    timeout: 60000,
    // Chromium aus Playwright verwenden (kein zusätzlicher Chrome-Download nötig)
    chromeLaunchConfig: { executablePath: chromium.executablePath(), args: ['--no-sandbox'] },
  },
  urls: [
    // 1) Startseite beim ersten Besuch – Cookie-Dialog ist offen
    'http://localhost:4321/index.html',
    // 2) Alle Seiten nach getroffener Cookie-Auswahl („Nur notwendige“)
    ...pages.map((f) => ({
      url: `http://localhost:4321/${f}`,
      actions: [
        'click element [data-consent="necessary"]',
        'wait for element #cookie-dialog to be hidden',
      ],
    })),
  ],
};
