/* WGlück – Mock eines selbst gehosteten Matomo-Trackings.
   Wird NUR nach Einwilligung in die Kategorie „Statistik“ von consent.js gestartet.
   Es wird KEIN Skript nachgeladen und KEIN Request gesendet – nur console.log. */
(function () {
  "use strict";
  var loaded = false;
  window.WG = window.WG || {};
  window.WG.analytics = {
    load: function () {
      if (loaded) return;
      loaded = true;
      console.log("[Matomo-Mock] Statistik „geladen“ (Demo) – es wird kein echter Request gesendet.");
      console.log("[Matomo-Mock] Seitenaufruf erfasst (anonymisiert):", window.location.pathname.split("/").pop() || "index.html");
    },
    unload: function () {
      if (!loaded) return;
      loaded = false;
      console.log("[Matomo-Mock] Einwilligung widerrufen – Statistik deaktiviert.");
    },
    isLoaded: function () { return loaded; }
  };
})();
