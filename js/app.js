/* Orquestra: idioma, menu, loader e motion. */
(function () {
  "use strict";
  var I = window.HupiI18n, R = window.HupiRender, M = window.HupiMotion;
  var root = document.documentElement;

  /* idioma */
  I.onChange(function () { R.localized(); M.splitAll(); M.labels(); });
  I.set(I.lang, { silentUrl: true });
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.getAttribute("data-lang") !== I.lang) I.set(b.getAttribute("data-lang"));
    });
  });

  /* motion */
  M.init();
  M.labels();

  /* menu mobile */
  var burger = document.querySelector(".burger"), nav = document.getElementById("menu");
  function menu(open) {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", I.t(open ? "ui.close" : "ui.menu"));
    document.body.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", function () { menu(!nav.classList.contains("is-open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { menu(false); burger.focus(); }
  });
  window.matchMedia("(min-width: 1100px)").addEventListener("change", function (e) { if (e.matches) menu(false); });

  /* loader → hero */
  var t0 = performance.now(), done = false;
  function start() {
    if (done) return;
    done = true;
    var wait = M.reduced.matches ? 0 : Math.max(0, 1100 - (performance.now() - t0));
    setTimeout(function () {
      root.classList.add("is-loaded");
      setTimeout(function () {
        var hero = document.querySelector(".hero");
        hero.classList.add("is-in");
        hero.querySelector(".stripes--hero").classList.add("is-in");
      }, M.reduced.matches ? 0 : 380);
    }, wait);
  }
  var heroImg = document.querySelector(".hero__frame img");
  Promise.all([
    document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve(),
    heroImg && !heroImg.complete ? new Promise(function (r) { heroImg.onload = heroImg.onerror = r; }) : Promise.resolve()
  ]).then(start);
  setTimeout(start, 3000); /* segurança */
})();
