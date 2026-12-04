/* WGlück – barrierefreie clientseitige Formularvalidierung.
   - Fehlermeldung je Feld (verknüpft über aria-describedby), aria-invalid="true"
   - Fehlerzusammenfassung oben im Formular mit Links zu den Feldern; erhält den Fokus
   - Seitentitel bekommt das Präfix „Fehler:“
   Regeln: [{ id, label, check(field, form) → Fehlertext oder "" , focusId? }] */
(function () {
  "use strict";
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var baseTitle = document.title;

  function errorEl(id) { return document.getElementById(id + "-error"); }

  function setError(field, msg) {
    var el = errorEl(field.id);
    var targets = field.type === "radio" ? document.querySelectorAll('input[name="' + field.name + '"]') : [field];
    Array.prototype.forEach.call(targets, function (t) {
      if (msg) t.setAttribute("aria-invalid", "true"); else t.removeAttribute("aria-invalid");
    });
    if (el) el.textContent = msg ? "Fehler: " + msg : "";
  }

  function validate(form, rules) {
    var errors = [];
    rules.forEach(function (r) {
      var field = document.getElementById(r.id);
      var msg = r.check(field, form) || "";
      setError(field, msg);
      if (msg) errors.push({ id: r.focusId || r.id, msg: msg });
    });
    return errors;
  }

  function showSummary(form, errors) {
    var box = form.querySelector(".error-summary");
    if (!errors.length) {
      box.hidden = true;
      box.innerHTML = "";
      document.title = baseTitle;
      return;
    }
    box.innerHTML = '<h2 id="' + form.id + '-errors-title">' + (errors.length === 1 ? "Bitte korrigiere 1 Fehler:" : "Bitte korrigiere " + errors.length + " Fehler:") + '</h2><ul>' +
      errors.map(function (e) { return '<li><a href="#' + e.id + '">' + e.msg + '</a></li>'; }).join("") + '</ul>';
    box.hidden = false;
    document.title = "Fehler: " + baseTitle;
    box.focus();
  }

  window.WG = window.WG || {};
  window.WG.forms = {
    EMAIL: EMAIL,
    required: function (msg) { return function (f) { return f.value.trim() ? "" : msg; }; },
    email: function (f) {
      var v = f.value.trim();
      if (!v) return "Bitte gib deine E-Mail-Adresse ein.";
      return EMAIL.test(v) ? "" : "Bitte gib eine gültige E-Mail-Adresse ein, zum Beispiel name@beispiel.at.";
    },
    init: function (form, rules, onSuccess) {
      form.setAttribute("novalidate", "");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var errors = validate(form, rules);
        showSummary(form, errors);
        if (!errors.length) onSuccess(form);
      });
      /* Links in der Zusammenfassung setzen den Fokus ins Feld */
      form.addEventListener("click", function (e) {
        var a = e.target.closest(".error-summary a");
        if (!a) return;
        e.preventDefault();
        var target = document.getElementById(a.getAttribute("href").slice(1));
        if (target) { target.focus(); target.scrollIntoView({ block: "center" }); }
      });
      /* Bewusst KEINE Live-Validierung beim Verlassen eines Feldes: Das Verschwinden einer
         Fehlermeldung verschiebt das Layout, sodass ein Klick auf „Senden“ danebengehen kann.
         Fehler werden – wie im GOV.UK-Designsystem – nur beim Absenden aktualisiert. */
    },
    reset: function (form) {
      form.reset();
      Array.prototype.forEach.call(form.querySelectorAll("[aria-invalid]"), function (f) { f.removeAttribute("aria-invalid"); });
      Array.prototype.forEach.call(form.querySelectorAll(".error-message"), function (f) { f.textContent = ""; });
      showSummary(form, []);
    }
  };
})();
