/* WGlück – Cookie-/Einwilligungs-Dialog (Mock).
   - erscheint beim ersten Besuch als modaler <dialog> (Fokus bleibt im Dialog, nichts wird verdeckt)
   - drei gleichwertige Optionen: „Alle akzeptieren“, „Nur notwendige“, „Einstellungen“
   - Auswahl in localStorage
   - „Cookie-Einstellungen“ im Footer öffnet den Dialog erneut */
(function () {
  "use strict";
  var KEY = "wglueck-consent";
  var VERSION = 1;
  var dialog, settings, settingsBtn, lastFocus, isFirstVisit;

  function read() {
    var c = window.WG.storage.getJSON(KEY, null);
    return c && c.version === VERSION ? c : null;
  }

  function apply(consent) {
    if (consent && consent.statistik) window.WG.analytics.load();
    else window.WG.analytics.unload();
  }

  function save(statistik, marketing) {
    var consent = { version: VERSION, notwendig: true, statistik: !!statistik, marketing: !!marketing, datum: new Date().toISOString() };
    window.WG.storage.setJSON(KEY, consent);
    apply(consent);
    close();
    window.WG.announce("Cookie-Einstellungen gespeichert: Statistik " + (consent.statistik ? "an" : "aus") + ", Marketing " + (consent.marketing ? "an" : "aus") + ".");
  }

  function toggleSettings(show) {
    settings.hidden = !show;
    settingsBtn.setAttribute("aria-expanded", String(show));
    if (show) dialog.querySelector("#consent-statistik").focus();
  }

  function open(showSettings) {
    var current = read();
    dialog.querySelector("#consent-statistik").checked = !!(current && current.statistik);
    dialog.querySelector("#consent-marketing").checked = !!(current && current.marketing);
    lastFocus = document.activeElement;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    toggleSettings(false);
    if (showSettings) toggleSettings(true);
    else dialog.querySelector("#cookie-title").focus(); // Dialog-Fokus auf Überschrift → Screenreader liest Titel + Beschreibung
  }

  function close() {
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
    isFirstVisit = false;
    if (lastFocus && lastFocus !== document.body && document.contains(lastFocus)) lastFocus.focus();
  }

  document.addEventListener("DOMContentLoaded", function () {
    dialog = document.getElementById("cookie-dialog");
    if (!dialog) return;
    settings = document.getElementById("consent-settings");
    settingsBtn = dialog.querySelector('[data-consent="settings"]');

    dialog.querySelector('[data-consent="all"]').addEventListener("click", function () { save(true, true); });
    dialog.querySelector('[data-consent="necessary"]').addEventListener("click", function () { save(false, false); });
    settingsBtn.addEventListener("click", function () { toggleSettings(settings.hidden); });
    settings.addEventListener("submit", function (e) {
      e.preventDefault();
      save(dialog.querySelector("#consent-statistik").checked, dialog.querySelector("#consent-marketing").checked);
    });
    /* Escape: beim ersten Besuch muss eine der drei gleichwertigen Optionen gewählt werden
       (keine Tastaturfalle – alle Buttons sind per Tab erreichbar); danach schließt Escape ohne Änderung. */
    dialog.addEventListener("cancel", function (e) {
      if (isFirstVisit) e.preventDefault();
      else { e.preventDefault(); close(); }
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-consent-open]"), function (link) {
      link.setAttribute("role", "button");
      link.addEventListener("click", function (e) { e.preventDefault(); open(true); });
      link.addEventListener("keydown", function (e) { if (e.key === " ") { e.preventDefault(); open(true); } });
    });

    var consent = read();
    if (consent) apply(consent);
    else { isFirstVisit = true; open(false); }
  });

  window.WG = window.WG || {};
  window.WG.consent = { read: read, open: open };
})();
