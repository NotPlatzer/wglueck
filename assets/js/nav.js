/* WGlück – mobile Navigation (Burger-Menü) mit aria-expanded, Logo-Animation, Klangmarke */
(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("hauptnavigation");
    if (toggle && nav) {
      var label = toggle.querySelector("span");
      var set = function (open) {
        toggle.setAttribute("aria-expanded", String(open));
        nav.setAttribute("data-open", String(open));
        label.textContent = open ? "Menü schließen" : "Menü";
      };
      toggle.addEventListener("click", function () { set(toggle.getAttribute("aria-expanded") !== "true"); });
      nav.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true" && window.getComputedStyle(toggle).display !== "none") {
          set(false);
          toggle.focus();
        }
      });
    }

    /* Bewegungsmarke erneut abspielen (bei prefers-reduced-motion bleibt das Logo statisch) */
    Array.prototype.forEach.call(document.querySelectorAll("[data-replay-logo]"), function (btn) {
      btn.addEventListener("click", function () {
        var svg = document.getElementById(btn.getAttribute("data-replay-logo"));
        if (!svg) return;
        svg.classList.remove("is-playing");
        void svg.getBoundingClientRect(); // Reflow, damit die Animation neu startet
        svg.classList.add("is-playing");
      });
    });

    /* Klangmarke: Button mit Beschriftung spielt das <audio>-Element (das zusätzlich eigene Steuerelemente hat) */
    Array.prototype.forEach.call(document.querySelectorAll("[data-play-sound]"), function (btn) {
      var audio = document.getElementById(btn.getAttribute("data-play-sound"));
      if (!audio) return;
      btn.addEventListener("click", function () {
        audio.currentTime = 0;
        var p = audio.play();
        if (p && p.catch) p.catch(function () { window.WG.announce("Der Ton konnte nicht abgespielt werden."); });
      });
    });
  });
})();
