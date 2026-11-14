/* ============================================================
   SITE.JS — Lógica compartida: tema claro/oscuro y animaciones
   de aparición al hacer scroll. Ligero, sin dependencias.
   ============================================================ */

(function () {
  "use strict";

  var THEME_KEY = "tgt-theme";

  function applyIcon(btn, theme) {
    btn.textContent = theme === "dark" ? "☀️" : "🌙";
    btn.setAttribute(
      "aria-label",
      theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
    );
  }

  function initThemeToggle() {
    var buttons = document.querySelectorAll(".theme-toggle");
    if (!buttons.length) return;

    var current = document.documentElement.getAttribute("data-theme") || "light";
    buttons.forEach(function (btn) {
      applyIcon(btn, current);
      btn.addEventListener("click", function () {
        var now = document.documentElement.getAttribute("data-theme") || "light";
        var next = now === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (e) {}
        buttons.forEach(function (b) {
          applyIcon(b, next);
        });
      });
    });
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("in-view");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initHeaderShadow() {
    var header = document.querySelector("header");
    if (!header) return;
    var toggleClass = function () {
      if (window.scrollY > 12) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    };
    toggleClass();
    window.addEventListener("scroll", toggleClass, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initReveal();
    initHeaderShadow();
  });
})();
