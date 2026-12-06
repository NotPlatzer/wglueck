/* WGlück – Checkout (Mock). Es wird nichts gesendet und es werden keine Zahlungsdaten erfasst.
   Name und E-Mail werden NICHT gespeichert (Datenminimierung); für die Bestätigungsseite
   wird nur die Bestellübersicht kurz im sessionStorage abgelegt. */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("checkout-form");
    if (!form) return;
    var summary = document.getElementById("order-summary");
    var empty = document.getElementById("checkout-empty");
    var items = window.WG.cart.items();
    var euro = window.WG.formatEuro;

    if (!items.length) {
      form.hidden = true;
      summary.hidden = true;
      empty.hidden = false;
      return;
    }
    summary.querySelector("ul").innerHTML = items.map(function (i) {
      return "<li>" + i.qty + " × " + i.name + " – " + euro(i.sum) + "</li>";
    }).join("");
    summary.querySelector("[data-total]").textContent = euro(window.WG.cart.total());

    var F = window.WG.forms;
    F.init(form, [
      { id: "co-name", check: F.required("Bitte gib deinen Namen ein.") },
      { id: "co-email", check: F.email },
      { id: "co-pay-card", focusId: "co-pay-card", check: function () {
        return form.querySelector('input[name="zahlungsart"]:checked') ? "" : "Bitte wähle eine Zahlungsart.";
      } },
      { id: "co-eula", check: function (f) { return f.checked ? "" : "Bitte akzeptiere die Lizenzbedingungen, um die Demo-Bestellung abzuschließen."; } },
      { id: "co-start", check: function (f) { return f.checked ? "" : "Bitte bestätige, dass WGlück sofort freigeschaltet werden soll."; } }
    ], function () {
      var pay = form.querySelector('input[name="zahlungsart"]:checked');
      var order = {
        nummer: "DEMO-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
        datum: new Date().toLocaleDateString("de-AT"),
        positionen: items.map(function (i) { return { name: i.name, qty: i.qty, sum: i.sum }; }),
        summe: window.WG.cart.total(),
        zahlungsart: pay.getAttribute("data-label")
      };
      window.WG.session.setJSON("wglueck-letzte-bestellung", order);
      window.WG.cart.clear();
      window.location.href = "bestellung-abgeschlossen.html";
    });
  });
})();
