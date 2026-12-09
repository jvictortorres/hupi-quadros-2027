/* Motion: reveals, texto dividido, wipe diagonal, parallax, pin dos produtos. Sem bibliotecas. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var pinMQ = window.matchMedia("(min-width: 1100px) and (min-height: 620px)");
  var vh = window.innerHeight;
  var ticking = false;
  var products = [];
  var wipes = [], parallax = [];
  var lastY = window.scrollY;
  var hdr, dirAcc = 0;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* ---------- texto em palavras ---------- */
  function split(el) {
    var html = el.innerHTML;
    if (el._splitFrom === html) return;
    var txt = el.textContent.trim();
    var hasGrad = el.querySelector(".grad");
    var gradWord = hasGrad ? hasGrad.textContent : null;
    el.setAttribute("aria-label", txt);
    el.innerHTML = txt.split(/\s+/).map(function (w, i) {
      var cls = gradWord && w.indexOf(gradWord) > -1 ? ' class="grad"' : "";
      return '<span class="w" aria-hidden="true"><span' + cls + ' style="--i:' + i + '">' + w.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</span></span>";
    }).join(" ");
    el._splitFrom = el.innerHTML;
  }
  function splitAll() { document.querySelectorAll(".split").forEach(split); }

  /* ---------- aparecer ao entrar na tela ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });

  function observeAll() {
    document.querySelectorAll(".reveal,.split,.cards,.pairs,.reasons,.steps,.stripes:not(.stripes--hero),.cta__title").forEach(function (el) {
      if (!el.classList.contains("is-in")) io.observe(el);
    });
  }

  /* ---------- seção ativa no menu ---------- */
  function navSpy() {
    var links = {};
    document.querySelectorAll('.hdr__nav a[href^="#"]').forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (id) { links[id].removeAttribute("aria-current"); });
        var a = links[e.target.id];
        if (a) a.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main > section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- loop de rolagem ---------- */
  function frame() {
    ticking = false;
    var y = window.scrollY;
    var max = root.scrollHeight - vh;
    root.style.setProperty("--progress", max > 0 ? (y / max).toFixed(4) : 0);

    if (hdr) {
      hdr.classList.toggle("is-scrolled", y > 40);
      var menuOpen = document.querySelector(".hdr__nav.is-open");
      /* histerese: só esconde/mostra após ~80px de rolagem contínua na mesma direção
         (evita o “pulo” com trackpad/inércia e com as seções fixas dos quadros) */
      var dy = y - lastY;
      if (dy !== 0) {
        if (dirAcc * dy < 0) dirAcc = 0;
        dirAcc += dy;
      }
      if (y < vh * 0.8 || menuOpen) { if (!menuOpen) hdr.classList.remove("is-hidden"); dirAcc = 0; }
      else if (dirAcc > 80) { hdr.classList.add("is-hidden"); dirAcc = 0; }
      else if (dirAcc < -80) { hdr.classList.remove("is-hidden"); dirAcc = 0; }
    }
    lastY = y;

    if (reduced.matches) return;

    wipes.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top > vh * 1.2 || r.bottom < 0) return;
      var p = clamp((vh - r.top) / (vh * 0.75), 0, 1);
      var s = p.toFixed(3);
      if (el._p !== s) { el.style.setProperty("--p", s); el._p = s; }
    });

    parallax.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var f = parseFloat(el.getAttribute("data-parallax")) || 0;
      el.style.setProperty("--py", ((r.top + r.height / 2 - vh / 2) * f).toFixed(1));
    });

    products.forEach(function (P) {
      var r = P.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      if (root.classList.contains("pin")) {
        var span = r.height - vh;
        var p = clamp(-r.top / span, 0, 0.9999);
        P.ghost.style.setProperty("--gx", (-p * vh * 0.9).toFixed(1));
        if (!P.lock) {
          var idx = Math.floor(p * P.n);
          if (idx !== P.idx) P.set(idx);
        }
      } else {
        P.ghost.style.setProperty("--gx", ((r.top - vh / 2) * 0.35).toFixed(1));
      }
    });
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

  function updatePin() {
    root.classList.toggle("pin", pinMQ.matches && !reduced.matches);
    vh = window.innerHeight;
    onScroll();
  }

  /* ---------- controlador de produto ---------- */
  function Product(el) {
    var P = this;
    P.el = el;
    P.id = el.getAttribute("data-product");
    P.imgs = Array.prototype.slice.call(el.querySelectorAll(".stage img"));
    P.sw = Array.prototype.slice.call(el.querySelectorAll(".swatch"));
    P.dots = Array.prototype.slice.call(el.querySelectorAll(".product__dots i"));
    P.count = el.querySelector(".product__count");
    P.cname = el.querySelector(".product__cname");
    P.ghost = el.querySelector(".product__ghost");
    P.n = P.imgs.length;
    P.idx = 0;
    P.lock = false;

    P.label = function () {
      var I = window.HupiI18n;
      P.cname.textContent = I.t("products." + P.id + ".colors." + P.imgs[P.idx].getAttribute("data-cw"));
    };

    P.set = function (i) {
      i = (i + P.n) % P.n;
      if (i === P.idx) return;
      var prev = P.imgs[P.idx], next = P.imgs[i];
      prev.classList.remove("is-active");
      prev.classList.add("is-out");
      next.removeAttribute("loading");
      next.classList.add("is-active");
      clearTimeout(prev._t);
      prev._t = setTimeout(function () { prev.classList.remove("is-out"); }, 1050);
      P.idx = i;
      P.sw.forEach(function (b, j) { b.setAttribute("aria-pressed", String(j === i)); });
      P.dots.forEach(function (d, j) { d.classList.toggle("is-on", j === i); });
      P.count.textContent = "0" + (i + 1) + " / 0" + P.n;
      P.cname.classList.add("is-swap");
      setTimeout(function () { P.label(); P.cname.classList.remove("is-swap"); }, reduced.matches ? 0 : 280);
    };

    P.go = function (i) {
      if (root.classList.contains("pin")) {
        var top = el.getBoundingClientRect().top + window.scrollY;
        var span = el.offsetHeight - vh;
        P.lock = true;
        P.set(i);
        window.scrollTo({ top: top + span * (i + 0.5) / P.n, behavior: reduced.matches ? "auto" : "smooth" });
        clearTimeout(P._lt);
        P._lt = setTimeout(function () { P.lock = false; }, 900);
      } else {
        P.set(i);
      }
    };

    P.sw.forEach(function (b, j) {
      b.addEventListener("click", function () { P.go(j); });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          var k = (j + (e.key === "ArrowRight" ? 1 : -1) + P.n) % P.n;
          P.sw[k].focus();
          P.go(k);
        }
      });
    });

    /* arrastar / swipe no palco (fora do modo pin) */
    var stage = el.querySelector(".stage"), x0 = null, y0 = null;
    stage.addEventListener("pointerdown", function (e) { x0 = e.clientX; y0 = e.clientY; });
    stage.addEventListener("pointerup", function (e) {
      if (x0 == null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) P.go(P.idx + (dx < 0 ? 1 : -1));
    });
    stage.addEventListener("pointercancel", function () { x0 = null; });
  }

  function init() {
    hdr = document.querySelector(".hdr");
    wipes = Array.prototype.slice.call(document.querySelectorAll(".wipe"));
    parallax = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
    products = Array.prototype.slice.call(document.querySelectorAll("[data-product]")).map(function (el) { return new Product(el); });
    splitAll();
    observeAll();
    navSpy();
    updatePin();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { vh = window.innerHeight; onScroll(); }, { passive: true });
    (pinMQ.addEventListener ? pinMQ.addEventListener("change", updatePin) : pinMQ.addListener(updatePin));
    (reduced.addEventListener ? reduced.addEventListener("change", updatePin) : reduced.addListener(updatePin));
    frame();
  }

  window.HupiMotion = {
    init: init,
    splitAll: splitAll,
    labels: function () { products.forEach(function (P) { P.label(); }); },
    reveal: function (el) { el.classList.add("is-in"); },
    reduced: reduced
  };
})();
