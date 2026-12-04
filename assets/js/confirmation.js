/* WGlück – Bestätigungsseite der Demo-Bestellung */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var box = document.getElementById("order-details");
    if (!box) return;
    var o = window.WG.session.getJSON("wglueck-letzte-bestellung", null);
    if (!o) return;
    var euro = window.WG.formatEuro;
    box.innerHTML =
      '<h2>Deine Demo-Bestellung</h2>' +
      '<dl class="dl-grid">' +
      '<dt>Bestellnummer</dt><dd>' + o.nummer + ' (fiktiv)</dd>' +
      '<dt>Datum</dt><dd>' + o.datum + '</dd>' +
      '<dt>Produkte</dt><dd><ul>' + o.positionen.map(function (p) { return '<li>' + p.qty + ' × ' + p.name + ' – ' + euro(p.sum) + '</li>'; }).join("") + '</ul></dd>' +
      '<dt>Summe</dt><dd>' + euro(o.summe) + ' (inkl. 20 % USt.)</dd>' +
      '<dt>Zahlungsart</dt><dd>' + o.zahlungsart + ' – es wurde nichts abgebucht</dd>' +
      '</dl>';
    box.hidden = false;
  });
})();
