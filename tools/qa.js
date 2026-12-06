// WGlück – automatisierte Qualitätssicherung (Barrierefreiheit, Tastatur, Reflow, Links, Screenshots).
// Aufruf: node tools/qa.js            → Ergebnisse in docs/qa-ergebnisse.json, Screenshots in docs/screenshots/
//         node tools/qa.js --no-shots → ohne Screenshots
// Prüft:
//  1. axe-core (WCAG 2.0/2.1/2.2 A+AA + Best Practices) für jede Seite – hell, dunkel, mit Cookie-Dialog,
//     sowie Zustände: gefüllter Warenkorb, Formularfehler (Kontakt, Checkout, Newsletter)
//  2. Tastatur: Skip-Link, Tab-Reihenfolge mit sichtbarem, nicht verdecktem Fokus, Cookie-Dialog
//     (Fokus, Fokusfalle im Modal, Gleichwertigkeit der Buttons, Wiederöffnen), Warenkorb, Formulare, Checkout
//  3. Reflow bei 320 px und Textabstände (1.4.12) ohne horizontales Scrollen
//  4. Zielgröße ≥ 24 px (2.5.8), prefers-reduced-motion, aria-current, eine h1, eindeutige Titel
//  5. Linkprüfung (interne Links, Anker, Ressourcen)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { default: AxeBuilder } = require('@axe-core/playwright');
const { start } = require('./static-server');

const ROOT = path.join(__dirname, '..');
const PORT = 4321;
const BASE = `http://localhost:${PORT}/`;
const PAGES = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
const SHOTS = !process.argv.includes('--no-shots');
const CONSENT = JSON.stringify({ version: 1, notwendig: true, statistik: false, marketing: false, datum: '2026-12-03T00:00:00.000Z' });
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

const results = { datum: new Date().toISOString(), axe: [], tests: [], links: [], reflow: [], seiten: PAGES };
let failures = 0;
function test(name, ok, detail = '') {
  results.tests.push({ name, ok, detail });
  if (!ok) failures++;
  console.log(`${ok ? '  ✓' : '  ✗'} ${name}${detail ? ' – ' + detail : ''}`);
}

async function newPage(browser, { consent = true, viewport = { width: 1280, height: 800 }, colorScheme = 'light', reducedMotion = 'no-preference' } = {}) {
  const ctx = await browser.newContext({ viewport, colorScheme, reducedMotion });
  if (consent) await ctx.addInitScript((c) => { try { localStorage.setItem('wglueck-consent', c); } catch (e) { /* */ } }, CONSENT);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => test(`Kein JS-Fehler (${page.url()})`, false, e.message));
  return page;
}

async function axe(page, label) {
  const r = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const v = r.violations.map((x) => ({ id: x.id, impact: x.impact, help: x.help, nodes: x.nodes.map((n) => n.target.join(' ')).slice(0, 5) }));
  results.axe.push({ seite: label, verstoesse: v.length, regeln: v, bestanden: r.passes.length, unvollstaendig: r.incomplete.map((x) => x.id) });
  console.log(`${v.length ? '  ✗' : '  ✓'} axe ${label}: ${v.length} Verstöße${v.length ? ' → ' + v.map((x) => `${x.id} (${x.nodes.join(', ')})`).join('; ') : ''}`);
  failures += v.length;
}

/** Fokus sichtbar (Outline) und nicht verdeckt (Element an seiner Mitte zuoberst, im Viewport) */
async function focusInfo(page) {
  return page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return { tag: 'body' };
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const cx = Math.min(Math.max(r.left + r.width / 2, 0), innerWidth - 1);
    const cy = Math.min(Math.max(r.top + r.height / 2, 0), innerHeight - 1);
    const top = document.elementFromPoint(cx, cy);
    const inView = r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
    const label = (el.getAttribute('aria-label') || el.textContent || el.id || '').trim().replace(/\s+/g, ' ').slice(0, 50);
    return {
      tag: el.tagName.toLowerCase(), label, id: el.id,
      outline: parseFloat(cs.outlineWidth) >= 2 && cs.outlineStyle !== 'none',
      notObscured: inView && !!top && (el === top || el.contains(top) || top.contains(el) || !!top.closest('label')),
    };
  });
}

(async () => {
  const server = await start(PORT);
  const browser = await chromium.launch();

  // ------------------------------------------------------------ 1. axe
  console.log('\n1) axe-core');
  for (const f of PAGES) {
    const p = await newPage(browser);
    await p.goto(BASE + f);
    await axe(p, `${f} (hell)`);
    await p.context().close();
    const d = await newPage(browser, { colorScheme: 'dark' });
    await d.goto(BASE + f);
    await axe(d, `${f} (dunkel)`);
    await d.context().close();
  }
  {
    const p = await newPage(browser, { consent: false });
    await p.goto(BASE + 'index.html');
    await p.waitForSelector('#cookie-dialog[open]');
    await axe(p, 'index.html (Cookie-Dialog offen)');
    await p.click('[data-consent="settings"]');
    await axe(p, 'index.html (Cookie-Einstellungen offen)');
    await p.context().close();
  }
  {
    const p = await newPage(browser);
    await p.goto(BASE + 'shop.html');
    await p.click('[data-add="lifetime"]');
    await p.check('#pro-jahr');
    await p.click('[data-add="pro"]');
    await p.goto(BASE + 'warenkorb.html');
    await axe(p, 'warenkorb.html (gefüllt)');
    await p.setViewportSize({ width: 320, height: 800 });
    await axe(p, 'warenkorb.html (gefüllt, 320 px)');
    await p.setViewportSize({ width: 1280, height: 800 });
    await p.goto(BASE + 'checkout.html');
    await p.click('#checkout-form button[type="submit"]');
    await axe(p, 'checkout.html (Fehlermeldungen)');
    await p.goto(BASE + 'kontakt.html');
    await p.click('#contact-form button[type="submit"]');
    await axe(p, 'kontakt.html (Fehlermeldungen)');
    await p.goto(BASE + 'index.html');
    await p.click('#newsletter-form button[type="submit"]');
    await axe(p, 'index.html (Newsletter-Fehler)');
    await p.context().close();
  }

  // ------------------------------------------------------------ 2. Tastatur
  console.log('\n2) Tastaturbedienung');
  {
    const p = await newPage(browser);
    await p.goto(BASE + 'index.html');
    await p.keyboard.press('Tab');
    let fi = await focusInfo(p);
    test('Skip-Link ist erstes fokussierbares Element und sichtbar', fi.label === 'Zum Inhalt springen' && fi.outline && fi.notObscured, JSON.stringify(fi));
    await p.keyboard.press('Enter');
    fi = await focusInfo(p);
    test('Skip-Link setzt Fokus auf <main>', fi.tag === 'main' && fi.id === 'inhalt', fi.tag);

    // Tab-Reihenfolge einer ganzen Seite: jeder Fokus sichtbar und nicht verdeckt, keine Falle
    for (const f of ['index.html', 'shop.html', 'kontakt.html', 'about.html']) {
      await p.goto(BASE + f);
      const order = [];
      let bad = [];
      for (let i = 0; i < 120; i++) {
        await p.keyboard.press('Tab');
        const info = await focusInfo(p);
        if (info.tag === 'body') break;
        const key = info.tag + '|' + info.label + '|' + info.id;
        if (order.length && order[0] === key) break; // einmal herum
        order.push(key);
        if (!info.notObscured || (!info.outline && info.tag !== 'main' && info.tag !== 'audio')) bad.push(info);
      }
      results.tests.push({ name: `Tab-Reihenfolge ${f}`, ok: bad.length === 0, detail: order.map((o) => o.split('|').slice(0, 2).join(': ')) });
      test(`Tab-Reihenfolge ${f}: ${order.length} Stopps, Fokus immer sichtbar und nicht verdeckt`, bad.length === 0, bad.length ? JSON.stringify(bad.slice(0, 3)) : '');
      results.tests.pop(); // Detail-Eintrag oben behalten, Duplikat entfernen
    }
    await p.context().close();
  }
  {
    // Cookie-Dialog
    const p = await newPage(browser, { consent: false });
    const logs = [];
    p.on('console', (m) => logs.push(m.text()));
    await p.goto(BASE + 'index.html');
    await p.waitForSelector('#cookie-dialog[open]');
    let fi = await focusInfo(p);
    test('Cookie-Dialog erscheint beim ersten Besuch und erhält den Fokus (Überschrift)', fi.id === 'cookie-title', fi.id);
    const boxes = await p.$$eval('.consent-actions .btn', (bs) => bs.map((b) => { const r = b.getBoundingClientRect(); const s = getComputedStyle(b); return [Math.round(r.width), Math.round(r.height), s.backgroundColor, s.color, s.fontSize, s.fontWeight].join('|'); }));
    test('Drei Hauptoptionen gleich groß und gleich gestaltet (kein Dark Pattern)', boxes.length === 3 && new Set(boxes).size === 1, boxes.join(' / '));
    // Natives Modal: Tab läuft durch die Dialog-Elemente; am Ende darf der Fokus in die Browser-Oberfläche
    // wechseln (document.body), aber nie auf Seiteninhalte hinter dem Dialog.
    const inside = [];
    for (let i = 0; i < 10; i++) { await p.keyboard.press('Tab'); inside.push(await p.evaluate(() => document.activeElement === document.body || !!document.activeElement.closest('#cookie-dialog'))); }
    test('Fokus erreicht keine Inhalte hinter dem modalen Dialog', inside.every(Boolean));
    await p.keyboard.press('Escape');
    test('Escape schließt den Dialog beim ersten Besuch nicht (Wahl nötig, keine Falle)', await p.$eval('#cookie-dialog', (d) => d.open));
    await p.focus('[data-consent="necessary"]');
    await p.keyboard.press('Enter');
    const c1 = await p.evaluate(() => JSON.parse(localStorage.getItem('wglueck-consent')));
    test('„Nur notwendige“ per Tastatur speichert Statistik = aus', c1 && c1.statistik === false && !(await p.$eval('#cookie-dialog', (d) => d.open)));
    test('Ohne Einwilligung wird kein Matomo-Mock geladen', !logs.some((l) => l.includes('Matomo-Mock] Statistik')));
    await p.focus('[data-consent-open]');
    await p.keyboard.press('Enter');
    fi = await focusInfo(p);
    test('„Cookie-Einstellungen“ im Footer öffnet Dialog mit Einstellungen, Fokus auf erster Option', fi.id === 'consent-statistik', fi.id);
    await p.keyboard.press('Space');
    await p.focus('#consent-settings button[type="submit"]');
    await p.keyboard.press('Enter');
    const c2 = await p.evaluate(() => JSON.parse(localStorage.getItem('wglueck-consent')));
    test('Statistik-Einwilligung per Tastatur speicherbar', c2 && c2.statistik === true);
    test('Matomo-Mock „lädt“ erst nach Einwilligung (nur console.log)', logs.some((l) => l.includes('Matomo-Mock] Statistik')));
    fi = await focusInfo(p);
    test('Nach Schließen kehrt der Fokus zum Auslöser zurück', fi.label.includes('Cookie-Einstellungen'), fi.label);
    await p.keyboard.press('Enter');
    await p.keyboard.press('Escape');
    test('Escape schließt den Dialog nach erfolgter Wahl', !(await p.$eval('#cookie-dialog', (d) => d.open)));
    await p.context().close();
  }
  {
    // Warenkorb
    const p = await newPage(browser);
    await p.goto(BASE + 'shop.html');
    await p.focus('[data-add="lifetime"]');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(150);
    test('„In den Warenkorb“ per Tastatur, Ansage in Live-Region', (await p.textContent('#shop-status')).includes('Lifetime'), await p.textContent('#shop-status'));
    test('Warenkorb-Zähler im Header aktualisiert', (await p.textContent('[data-cart-count]')) === '1');
    await p.goto(BASE + 'warenkorb.html');
    await p.focus('#plus-lifetime');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(150);
    let fi = await focusInfo(p);
    test('Menge erhöhen: Fokus bleibt auf dem Button, Ansage mit neuer Summe', fi.id === 'plus-lifetime' && (await p.textContent('#cart-status')).includes('auf 2') && (await p.textContent('#cart-status')).includes('98'), await p.textContent('#cart-status'));
    await p.fill('#qty-lifetime', '20');
    await p.keyboard.press('Tab');
    await p.waitForTimeout(150);
    test('Eingabe über Maximum wird begrenzt und angesagt', (await p.inputValue('#qty-lifetime')) === '10' && (await p.textContent('#cart-status')).includes('1 bis 10'));
    test('Warenkorb in localStorage gespeichert', (await p.evaluate(() => localStorage.getItem('wglueck-warenkorb'))).includes('"lifetime":10'));
    await p.focus('#remove-lifetime');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(150);
    fi = await focusInfo(p);
    test('Entfernen: Fokus auf Überschrift, Ansage „entfernt“', fi.id === 'cart-heading' && (await p.textContent('#cart-status')).includes('entfernt'));
    // Fallback ohne localStorage
    const ctx = await browser.newContext();
    await ctx.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('blockiert'); } }); });
    const q = await ctx.newPage();
    const errs = [];
    q.on('pageerror', (e) => errs.push(e.message));
    await q.goto(BASE + 'shop.html');
    await q.click('[data-consent="necessary"]');
    await q.click('[data-add="basic"]');
    test('Gesperrter localStorage: kein Fehler, Fallback im Speicher funktioniert', errs.length === 0 && (await q.textContent('[data-cart-count]')) === '1', errs.join(';'));
    await ctx.close();
    await p.context().close();
  }
  {
    // Formulare
    const p = await newPage(browser);
    await p.goto(BASE + 'kontakt.html');
    await p.focus('#contact-form button[type="submit"]');
    await p.keyboard.press('Enter');
    let fi = await focusInfo(p);
    const inv = await p.$$eval('#contact-form [aria-invalid="true"]', (e) => e.length);
    test('Kontakt: Fehlerzusammenfassung erhält Fokus, 4 Felder aria-invalid', fi.tag === 'div' && inv === 4, `${fi.tag}, ${inv}`);
    test('Kontakt: Seitentitel mit „Fehler:“', (await p.title()).startsWith('Fehler:'));
    const described = await p.$eval('#ct-email', (el) => el.getAttribute('aria-describedby').split(' ').map((id) => document.getElementById(id).textContent).join(' '));
    test('Kontakt: Fehlermeldung über aria-describedby verknüpft', described.includes('Fehler:'), described);
    await p.click('.error-summary a[href="#ct-message"]');
    fi = await focusInfo(p);
    test('Link in Fehlerzusammenfassung setzt Fokus ins Feld', fi.id === 'ct-message');
    await p.fill('#ct-name', 'Test Person');
    await p.fill('#ct-email', 'test@beispiel.at');
    await p.selectOption('#ct-subject', 'app');
    await p.fill('#ct-message', 'Das ist eine Testnachricht.');
    await p.click('#contact-form button[type="submit"]');
    fi = await focusInfo(p);
    test('Kontakt: Erfolgsmeldung sichtbar und fokussiert', fi.tag === 'h2' && (await p.isVisible('#contact-success')));
    await p.goto(BASE + 'kontakt.html?betreff=studentenheim');
    test('Betreff wird aus Link vorbelegt (keine redundante Eingabe)', (await p.inputValue('#ct-subject')) === 'studentenheim');

    // Checkout komplett
    await p.goto(BASE + 'shop.html');
    await p.click('[data-add="pro"]');
    await p.goto(BASE + 'checkout.html');
    await p.fill('#co-name', 'Test Person');
    await p.fill('#co-email', 'test@beispiel.at');
    await p.check('#co-pay-paypal');
    await p.click('#checkout-form button[type="submit"]');
    fi = await focusInfo(p);
    test('Checkout ohne Pflicht-Häkchen: 2 Fehler, Zusammenfassung fokussiert', fi.tag === 'div' && (await p.textContent('.error-summary')).includes('2 Fehler'));
    test('Checkout: autocomplete für Name und E-Mail', (await p.getAttribute('#co-name', 'autocomplete')) === 'name' && (await p.getAttribute('#co-email', 'autocomplete')) === 'email');
    await p.check('#co-eula');
    await p.check('#co-start');
    await Promise.all([p.waitForURL('**/bestellung-abgeschlossen.html'), p.click('#checkout-form button[type="submit"]')]);
    test('Checkout: Bestätigungsseite „Demo-Bestellung abgeschlossen“ mit Bestelldetails', (await p.textContent('h1')).includes('Demo-Bestellung abgeschlossen') && (await p.isVisible('#order-details')));
    test('Checkout: Name/E-Mail nicht gespeichert, Warenkorb geleert', !(await p.evaluate(() => JSON.stringify(sessionStorage) + JSON.stringify(localStorage))).includes('beispiel.at') && (await p.textContent('[data-cart-count]')) === '0');
    await p.context().close();
  }
  {
    // Mobile Navigation
    const p = await newPage(browser, { viewport: { width: 375, height: 812 } });
    await p.goto(BASE + 'index.html');
    test('Mobil: Navigation eingeklappt, Button mit aria-expanded="false"', (await p.getAttribute('.nav-toggle', 'aria-expanded')) === 'false' && !(await p.isVisible('#hauptnavigation')));
    await p.focus('.nav-toggle');
    await p.keyboard.press('Enter');
    test('Mobil: Menü öffnet per Tastatur, aria-expanded="true"', (await p.getAttribute('.nav-toggle', 'aria-expanded')) === 'true' && (await p.isVisible('#hauptnavigation')));
    await p.keyboard.press('Tab');
    await p.keyboard.press('Escape');
    const fi = await focusInfo(p);
    test('Mobil: Escape schließt Menü, Fokus zurück auf Button', (await p.getAttribute('.nav-toggle', 'aria-expanded')) === 'false' && fi.label.includes('Menü'));
    await p.context().close();
  }

  // ------------------------------------------------------------ 3./4. Reflow, Textabstände, Struktur
  console.log('\n3) Reflow, Textabstände, Zielgröße, Struktur');
  const titles = new Set();
  for (const f of PAGES) {
    const p = await newPage(browser, { viewport: { width: 320, height: 640 } });
    await p.goto(BASE + f);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    await p.addStyleTag({ content: '* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }' });
    const sw2 = await p.evaluate(() => document.documentElement.scrollWidth);
    results.reflow.push({ seite: f, scrollWidth320: sw, scrollWidthTextabstand: sw2 });
    test(`Reflow 320 px ohne horizontales Scrollen: ${f}`, sw <= 320 && sw2 <= 320, `${sw} / ${sw2} px`);

    await p.setViewportSize({ width: 1280, height: 800 });
    await p.reload();
    const s = await p.evaluate((file) => {
      const h1 = document.querySelectorAll('h1').length;
      const levels = [...document.querySelectorAll('main h1, main h2, main h3, main h4')].map((h) => +h.tagName[1]);
      const skip = levels.some((l, i) => i > 0 && l > levels[i - 1] + 1);
      const small = [...document.querySelectorAll('button, input, select, textarea, summary, nav a, .footer-links a, .btn')].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.width < 24 || r.height < 24) && getComputedStyle(el).visibility !== 'hidden';
      }).map((el) => el.outerHTML.slice(0, 60));
      const cur = [...document.querySelectorAll('a[aria-current="page"]')].map((a) => a.getAttribute('href'));
      return { h1, skip, small, cur, title: document.title, lang: document.documentElement.lang, file };
    }, f);
    test(`Struktur ${f}: lang=de, genau eine h1, keine übersprungenen Ebenen`, s.lang === 'de' && s.h1 === 1 && !s.skip, `h1=${s.h1}, skip=${s.skip}`);
    test(`Zielgröße ≥ 24 px: ${f}`, s.small.length === 0, s.small.join(' | '));
    const inNav = ['index.html', 'shop.html', 'about.html', 'kontakt.html', 'warenkorb.html', 'impressum.html', 'datenschutz.html', 'lizenz.html', 'barrierefreiheit.html', 'credits.html'].includes(f);
    test(`aria-current="page": ${f}`, inNav ? s.cur.length >= 1 && s.cur.every((h) => h === f) : s.cur.length === 0, s.cur.join(','));
    test(`Eindeutiger Seitentitel: ${f}`, !titles.has(s.title), s.title);
    titles.add(s.title);
    await p.context().close();
  }
  {
    const p = await newPage(browser, { reducedMotion: 'reduce' });
    await p.goto(BASE + 'index.html');
    const anim = await p.$eval('.logo-anim .leaf-t', (el) => getComputedStyle(el).animationName);
    test('prefers-reduced-motion: Logo-Animation wird nicht abgespielt', anim === 'none', anim);
    const a = await p.$$eval('audio', (els) => els.every((e) => e.controls && !e.autoplay));
    test('Audio: nur mit Steuerung, kein Autoplay', a);
    await p.context().close();
    const n = await newPage(browser);
    await n.goto(BASE + 'index.html');
    const anim2 = await n.$eval('.logo-anim .leaf-t', (el) => getComputedStyle(el).animationName);
    test('Ohne reduce: Logo-Animation läuft (leaf-open)', anim2 === 'leaf-open', anim2);
    // ohne JS vollständig lesbar
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const nj = await ctx.newPage();
    for (const f of ['index.html', 'shop.html', 'kontakt.html']) {
      await nj.goto(BASE + f);
      const txt = await nj.evaluate(() => document.querySelector('main').innerText.length);
      const navVisible = await nj.isVisible('#hauptnavigation');
      test(`Ohne JavaScript lesbar und navigierbar: ${f}`, txt > 500 && navVisible, `${txt} Zeichen`);
    }
    await ctx.close();
    await n.context().close();
  }

  // ------------------------------------------------------------ 5. Links
  console.log('\n4) Linkprüfung');
  const idsCache = {};
  const idsOf = (file) => idsCache[file] || (idsCache[file] = new Set([...fs.readFileSync(path.join(ROOT, file), 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  let broken = 0, checked = 0;
  const external = new Set();
  for (const f of PAGES) {
    const html = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of html.matchAll(/\s(?:href|src|srcset|poster)="([^"]+)"/g)) {
      const url = m[1].replace(/&amp;/g, '&');
      if (/^(https?:)/.test(url)) { external.add(url); continue; }
      if (/^(mailto:|tel:)/.test(url)) continue;
      checked++;
      const [p0, hash] = url.split('#');
      const target = p0 ? p0.split('?')[0] : f;
      const exists = fs.existsSync(path.join(ROOT, target));
      const anchorOk = !hash || !target.endsWith('.html') || (exists && idsOf(target).has(hash));
      if (!exists || !anchorOk) { broken++; results.links.push({ seite: f, link: url, problem: !exists ? 'Datei fehlt' : 'Anker fehlt' }); }
    }
  }
  for (const css of fs.readdirSync(path.join(ROOT, 'assets/css'))) {
    for (const m of fs.readFileSync(path.join(ROOT, 'assets/css', css), 'utf8').matchAll(/url\("?([^")]+)"?\)/g)) {
      checked++;
      if (!m[1].startsWith('data:') && !fs.existsSync(path.join(ROOT, 'assets/css', m[1]))) { broken++; results.links.push({ seite: css, link: m[1], problem: 'Datei fehlt' }); }
    }
  }
  results.externeLinks = [...external].sort();
  test(`Interne Links und Ressourcen: ${checked} geprüft, ${broken} defekt`, broken === 0, results.links.map((l) => `${l.seite} → ${l.link} (${l.problem})`).join('; '));

  // ------------------------------------------------------------ Screenshots
  if (SHOTS) {
    console.log('\n5) Screenshots');
    const dir = path.join(ROOT, 'docs', 'screenshots');
    fs.mkdirSync(dir, { recursive: true });
    for (const [name, vp] of [['desktop', { width: 1280, height: 800 }], ['mobil', { width: 375, height: 812 }]]) {
      for (const f of PAGES) {
        const p = await newPage(browser, { viewport: vp });
        await p.goto(BASE + f);
        await p.evaluate(() => document.fonts.ready);
        await p.waitForTimeout(1800); // Logo-Animation abwarten
        await p.screenshot({ path: path.join(dir, `${f.replace('.html', '')}-${name}.jpg`), fullPage: true, type: 'jpeg', quality: 70 });
        await p.context().close();
      }
    }
    const p = await newPage(browser, { consent: false });
    await p.goto(BASE + 'index.html');
    await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(dir, 'cookie-dialog-desktop.jpg'), type: 'jpeg', quality: 70 });
    await p.click('[data-consent="settings"]');
    await p.screenshot({ path: path.join(dir, 'cookie-einstellungen-desktop.jpg'), type: 'jpeg', quality: 70 });
    await p.context().close();
    const dk = await newPage(browser, { colorScheme: 'dark' });
    await dk.goto(BASE + 'index.html');
    await dk.waitForTimeout(1800);
    await dk.screenshot({ path: path.join(dir, 'index-desktop-dunkel.jpg'), type: 'jpeg', quality: 70 });
    await dk.context().close();
    const er = await newPage(browser);
    await er.goto(BASE + 'kontakt.html');
    await er.click('#contact-form button[type="submit"]');
    await er.screenshot({ path: path.join(dir, 'kontakt-fehlermeldungen-desktop.jpg'), type: 'jpeg', quality: 70 });
    await er.context().close();
    console.log(`  ✓ ${PAGES.length * 2 + 4} Screenshots in docs/screenshots/`);
  }

  results.fehler = failures;
  fs.writeFileSync(path.join(ROOT, 'docs', 'qa-ergebnisse.json'), JSON.stringify(results, null, 2));
  await browser.close();
  server.close();
  console.log(`\n${failures === 0 ? 'ALLE PRÜFUNGEN BESTANDEN' : failures + ' Problem(e) gefunden'} – Details: docs/qa-ergebnisse.json`);
  process.exit(failures ? 1 : 0);
})();
