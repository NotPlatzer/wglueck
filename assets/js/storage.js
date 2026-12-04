/* WGlück – sicherer Zugriff auf localStorage/sessionStorage.
   Alle Zugriffe in try/catch; ist der Speicher gesperrt (z. B. privater Modus, Datei-URL,
   blockierte Cookies), wird auf einen Speicher im Arbeitsspeicher ausgewichen. */
(function () {
  "use strict";
  function make(type) {
    var memory = {};
    var store = null;
    try {
      store = window[type];
      var probe = "__wg_probe__";
      store.setItem(probe, "1");
      store.removeItem(probe);
    } catch (e) {
      store = null;
    }
    return {
      persistent: store !== null,
      get: function (key) {
        try { if (store) return store.getItem(key); } catch (e) { /* Fallback */ }
        return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : null;
      },
      set: function (key, value) {
        try { if (store) { store.setItem(key, value); return; } } catch (e) { /* Fallback */ }
        memory[key] = String(value);
      },
      remove: function (key) {
        try { if (store) store.removeItem(key); } catch (e) { /* Fallback */ }
        delete memory[key];
      },
      getJSON: function (key, fallback) {
        try { var v = this.get(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
      },
      setJSON: function (key, value) { this.set(key, JSON.stringify(value)); }
    };
  }
  window.WG = window.WG || {};
  window.WG.storage = make("localStorage");
  window.WG.session = make("sessionStorage");

  /* Ansage über die globale Live-Region (für Screenreader) und optional sichtbar */
  window.WG.announce = function (message, visibleEl) {
    var live = document.getElementById("live-region");
    if (visibleEl) {
      visibleEl.textContent = "";
      window.setTimeout(function () { visibleEl.textContent = message; }, 50);
      return; // sichtbare Region ist selbst role="status"
    }
    if (live) {
      live.textContent = "";
      window.setTimeout(function () { live.textContent = message; }, 50);
    }
  };

  window.WG.formatEuro = function (cents) {
    return (cents / 100).toLocaleString("de-AT", { style: "currency", currency: "EUR" });
  };
})();
