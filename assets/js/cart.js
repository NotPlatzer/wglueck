/* WGlück – Warenkorb (Mock). Speicherung in localStorage (über WG.storage mit Fallback).
   Änderungen werden über aria-live-Regionen angekündigt. */
(function () {
  "use strict";
  var KEY = "wglueck-warenkorb";
  var MAX_QTY = 10;
  var PRODUCTS = {
    "basic": { name: "WGlück Basic", price: 0, info: "gratis · Putzplan & Einkaufsliste · bis 4 Mitglieder" },
    "pro-monat": { name: "WGlück Pro (monatlich)", price: 299, info: "Abo, monatlich kündbar · pro WG" },
    "pro-jahr": { name: "WGlück Pro (jährlich)", price: 2999, info: "Abo, 12 Monate · pro WG" },
    "lifetime": { name: "WGlück Lifetime", price: 4900, info: "Einmalzahlung · Pro dauerhaft" }
  };
  var euro = function (c) { return window.WG.formatEuro(c); };

  function load() {
    var raw = window.WG.storage.getJSON(KEY, {});
    var clean = {};
    Object.keys(raw || {}).forEach(function (id) {
      var q = parseInt(raw[id], 10);
      if (PRODUCTS[id] && q > 0) clean[id] = Math.min(q, MAX_QTY);
    });
    return clean;
  }
  function save(cart) { window.WG.storage.setJSON(KEY, cart); updateBadge(); }

  var api = {
    products: PRODUCTS,
    items: function () {
      var cart = load();
      return Object.keys(cart).map(function (id) {
        return { id: id, name: PRODUCTS[id].name, info: PRODUCTS[id].info, price: PRODUCTS[id].price, qty: cart[id], sum: PRODUCTS[id].price * cart[id] };
      });
    },
    count: function () { var c = load(); return Object.keys(c).reduce(function (s, k) { return s + c[k]; }, 0); },
    total: function () { return api.items().reduce(function (s, i) { return s + i.sum; }, 0); },
    add: function (id) { var c = load(); c[id] = Math.min((c[id] || 0) + 1, MAX_QTY); save(c); return c[id]; },
    setQty: function (id, qty) { var c = load(); qty = Math.max(1, Math.min(MAX_QTY, qty)); c[id] = qty; save(c); return qty; },
    remove: function (id) { var c = load(); delete c[id]; save(c); },
    clear: function () { save({}); },
    MAX_QTY: MAX_QTY
  };
  window.WG = window.WG || {};
  window.WG.cart = api;

  function updateBadge() {
    var n = api.count();
    Array.prototype.forEach.call(document.querySelectorAll("[data-cart-count]"), function (el) { el.textContent = String(n); });
  }

  /* ---------- Shop: „In den Warenkorb“ ---------- */
  function initShop() {
    var status = document.getElementById("shop-status");
    Array.prototype.forEach.call(document.querySelectorAll("[data-add]"), function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-add");
        if (id === "pro") {
          var sel = document.querySelector('input[name="pro-abrechnung"]:checked');
          id = sel ? sel.value : "pro-monat";
        }
        var qty = api.add(id);
        window.WG.announce(PRODUCTS[id].name + " liegt jetzt im Warenkorb (Menge " + qty + "). Warenkorb: " + api.count() + " Artikel.", status);
      });
    });
  }

  /* ---------- Warenkorb-Seite ---------- */
  function initCartPage(root) {
    var status = document.getElementById("cart-status");
    var heading = document.getElementById("cart-heading");

    function render(focusId) {
      var items = api.items();
      if (!items.length) {
        root.innerHTML = '<p>Dein Warenkorb ist leer.</p><p><a class="btn" href="shop.html">Zum Shop</a></p>';
        return;
      }
      var rows = items.map(function (i) {
        return '<tr data-id="' + i.id + '">' +
          '<th scope="row" data-label="Produkt"><span class="cart-product">' + i.name + '</span><br><small class="muted">' + i.info + '</small></th>' +
          '<td class="num" data-label="Einzelpreis">' + euro(i.price) + '</td>' +
          '<td data-label="Menge"><div class="qty">' +
            '<button type="button" class="btn btn--secondary btn--small" id="minus-' + i.id + '" data-step="-1" aria-label="Menge von ' + i.name + ' verringern"' + (i.qty <= 1 ? ' aria-disabled="true"' : '') + '>−</button>' +
            '<label class="visually-hidden" for="qty-' + i.id + '">Menge ' + i.name + '</label>' +
            '<input type="number" inputmode="numeric" id="qty-' + i.id + '" min="1" max="' + api.MAX_QTY + '" value="' + i.qty + '">' +
            '<button type="button" class="btn btn--secondary btn--small" id="plus-' + i.id + '" data-step="1" aria-label="Menge von ' + i.name + ' erhöhen"' + (i.qty >= api.MAX_QTY ? ' aria-disabled="true"' : '') + '>+</button>' +
          '</div></td>' +
          '<td class="num" data-label="Summe">' + euro(i.sum) + '</td>' +
          '<td data-label="Aktion"><button type="button" class="btn btn--secondary btn--small" id="remove-' + i.id + '" data-remove aria-label="' + i.name + ' entfernen">Entfernen</button></td>' +
          '</tr>';
      }).join("");
      root.innerHTML =
        '<table class="table-stack cart-table">' +
        '<caption>Produkte in deinem Warenkorb</caption>' +
        '<thead><tr><th scope="col">Produkt</th><th scope="col" class="num">Einzelpreis</th><th scope="col">Menge</th><th scope="col" class="num">Summe</th><th scope="col">Aktion</th></tr></thead>' +
        '<tbody>' + rows + '</tbody>' +
        '<tfoot><tr><th scope="row" colspan="3">Gesamtsumme (inkl. 20 % USt.)</th><td class="num cart-total" colspan="2">' + euro(api.total()) + '</td></tr></tfoot>' +
        '</table>' +
        '<p class="muted">Enthaltene Umsatzsteuer: ' + euro(Math.round(api.total() / 6)) + '. Das Pro-Abo verlängert sich automatisch und ist jederzeit zum Ende der laufenden Zahlungsperiode kündbar (<a href="lizenz.html">Lizenzbedingungen</a>).</p>' +
        '<div class="btn-row"><a class="btn" href="checkout.html">Zur Kasse</a><a class="btn btn--secondary" href="shop.html">Weiter einkaufen</a></div>';
      if (focusId) {
        var el = document.getElementById(focusId);
        if (el) el.focus();
      }
    }

    function totalText() { return " Gesamtsumme: " + euro(api.total()) + "."; }

    root.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn) return;
      var id = btn.closest("tr").getAttribute("data-id");
      var name = PRODUCTS[id].name;
      if (btn.hasAttribute("data-remove")) {
        api.remove(id);
        render();
        heading.focus();
        window.WG.announce(name + " wurde entfernt." + (api.count() ? totalText() : " Dein Warenkorb ist jetzt leer."), status);
        return;
      }
      if (btn.getAttribute("aria-disabled") === "true") return;
      var current = load()[id] || 1;
      var qty = api.setQty(id, current + parseInt(btn.getAttribute("data-step"), 10));
      render(btn.id);
      window.WG.announce("Menge von " + name + " auf " + qty + " geändert." + totalText(), status);
    });
    root.addEventListener("change", function (e) {
      if (e.target.type !== "number") return;
      var id = e.target.closest("tr").getAttribute("data-id");
      var val = parseInt(e.target.value, 10);
      if (isNaN(val)) val = 1;
      var qty = api.setQty(id, val);
      render(e.target.id);
      window.WG.announce("Menge von " + PRODUCTS[id].name + " auf " + qty + " geändert" + (qty !== val ? " (erlaubt sind 1 bis " + api.MAX_QTY + ")" : "") + "." + totalText(), status);
    });
    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    updateBadge();
    if (document.querySelector("[data-add]")) initShop();
    var root = document.getElementById("cart-root");
    if (root) initCartPage(root);
  });
  /* Badge aktuell halten, wenn der Warenkorb in einem anderen Tab geändert wird */
  window.addEventListener("storage", function (e) { if (e.key === KEY) updateBadge(); });
})();
