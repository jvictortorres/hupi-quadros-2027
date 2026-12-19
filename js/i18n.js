/* i18n: EN (padrão) / PT / ES. Lê window.HUPI_CONTENT, aplica em [data-i18n] e [data-i18n-attr]. */
(function () {
  "use strict";
  var C = window.HUPI_CONTENT;
  var LANGS = ["en", "pt", "es"];
  var DEFAULT = "en";
  var HTML_LANG = { en: "en", pt: "pt-BR", es: "es" };
  var KEY = "hupi2027:lang";
  var listeners = [];

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function detect() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && LANGS.indexOf(q) > -1) return q;
    try {
      var s = localStorage.getItem(KEY);
      if (s && LANGS.indexOf(s) > -1) return s;
    } catch (e) {}
    return DEFAULT; /* público estrangeiro: sempre abre em inglês */
  }

  var I = {
    lang: detect(),
    langs: LANGS,
    t: function (path) {
      var v = get(C[I.lang], path);
      return v == null ? get(C.en, path) : v;
    },
    /* valor de dado que pode ser string ou {pt,en} */
    pick: function (v) {
      if (v && typeof v === "object") return v[I.lang] != null ? v[I.lang] : v.en;
      return v;
    },
    esc: esc,
    onChange: function (fn) { listeners.push(fn); },

    apply: function (root) {
      root = root || document;
      root.querySelectorAll("[data-i18n]").forEach(function (el) {
        var v = I.t(el.getAttribute("data-i18n"));
        if (v == null) return;
        var g = el.getAttribute("data-grad");
        if (g && String(v).indexOf(g) > -1) {
          el.innerHTML = esc(v).split(g).join('<span class="grad">' + g + "</span>");
        } else {
          el.textContent = v;
        }
      });
      root.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
        el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
          var p = pair.split(":");
          var v = I.t(p[1].trim());
          if (v != null) el.setAttribute(p[0].trim(), v);
        });
      });
      root.querySelectorAll("[data-l10n-en]").forEach(function (el) {
        el.textContent = el.getAttribute("data-l10n-" + I.lang) || el.getAttribute("data-l10n-en");
      });
    },

    set: function (lang, opts) {
      if (LANGS.indexOf(lang) < 0) return;
      I.lang = lang;
      document.documentElement.lang = HTML_LANG[lang];
      document.title = I.t("meta.title");
      var d = document.querySelector('meta[name="description"]');
      if (d) d.setAttribute("content", I.t("meta.description"));
      document.querySelectorAll("[data-lang]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
      });
      try { localStorage.setItem(KEY, lang); } catch (e) {}
      if (!(opts && opts.silentUrl)) {
        try {
          var u = new URL(location.href);
          u.searchParams.set("lang", lang);
          history.replaceState(null, "", u.pathname + u.search + u.hash);
        } catch (e) {}
      }
      I.apply();
      listeners.forEach(function (fn) { fn(lang); });
    }
  };

  window.HupiI18n = I;
})();
