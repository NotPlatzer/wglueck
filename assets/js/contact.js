/* WGlück – Kontaktformular und Newsletter-Anmeldung (Mock, es wird nichts gesendet) */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var F = window.WG.forms;

    var form = document.getElementById("contact-form");
    if (form) {
      var success = document.getElementById("contact-success");
      /* Betreff vorbelegen (z. B. kontakt.html?betreff=studentenheim) – erspart doppelte Eingaben */
      var wanted = new URLSearchParams(window.location.search).get("betreff");
      var select = document.getElementById("ct-subject");
      if (wanted && select.querySelector('option[value="' + wanted.replace(/[^a-z]/g, "") + '"]')) select.value = wanted.replace(/[^a-z]/g, "");
      F.init(form, [
        { id: "ct-name", check: F.required("Bitte gib deinen Namen ein.") },
        { id: "ct-email", check: F.email },
        { id: "ct-subject", check: F.required("Bitte wähle einen Betreff.") },
        { id: "ct-message", check: function (f) {
          var v = f.value.trim();
          if (!v) return "Bitte schreib uns eine Nachricht.";
          return v.length < 10 ? "Deine Nachricht ist zu kurz – bitte mindestens 10 Zeichen." : "";
        } }
      ], function () {
        F.reset(form);
        success.hidden = false;
        success.querySelector("h2").focus();
      });
    }

    var nl = document.getElementById("newsletter-form");
    if (nl) {
      var nlStatus = document.getElementById("newsletter-status");
      F.init(nl, [{ id: "nl-email", check: F.email }], function () {
        F.reset(nl);
        window.WG.announce("Fast geschafft! Im echten Betrieb bekämst du jetzt eine E-Mail mit einem Bestätigungslink (Double-Opt-In). Demo: Es wurde nichts gesendet.", nlStatus);
      });
    }
  });
})();
