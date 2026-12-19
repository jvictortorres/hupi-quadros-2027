/* Monta as partes repetitivas da página a partir de js/content.js.
   Os textos ficam como chaves data-i18n, então trocar o idioma não recria o DOM. */
(function () {
  "use strict";
  var C = window.HUPI_CONTENT, D = C.data, I = window.HupiI18n;

  function $(sel) { return document.querySelector(sel); }
  function tbc() { return '<span class="tbc" data-i18n="ui.tbc">' + I.esc(I.t("ui.tbc")) + "</span>"; }
  function l10n(cls, v) {
    return "<span" + (cls ? ' class="' + cls + '"' : "") + ' data-l10n-en="' + I.esc(v.en) + '" data-l10n-pt="' + I.esc(v.pt != null ? v.pt : v.en) +
      '" data-l10n-es="' + I.esc(v.es != null ? v.es : (v.pt != null ? v.pt : v.en)) + '"></span>';
  }
  function val(v) {
    if (v == null || v === "") return tbc();
    if (typeof v === "object") return l10n("", v);
    return I.esc(v);
  }
  /* valor de preço: número/texto em USD ou null (a confirmar) */
  function usd(v) {
    return v == null || v === "" ? 'USD ' + tbc() : '<span class="price__v">USD $' + I.esc(v) + "</span>";
  }
  function tierLabel(key) {
    return D.tiers.filter(function (t) { return t.key === key; })[0].label;
  }
  function tiersHtml(p) {
    return '<dl class="tiers">' + D.tiers.map(function (t) {
      return "<div><dt>" + I.esc(t.label) + "</dt><dd>" + usd(p.price[t.key]) + "</dd></div>";
    }).join("") + "</dl>";
  }
  function swatchBg(colors) {
    if (colors.length === 1) return colors[0];
    var step = 100 / colors.length, stops = [];
    colors.forEach(function (c, i) { stops.push(c + " " + (i * step) + "% " + ((i + 1) * step) + "%"); });
    return "linear-gradient(135deg," + stops.join(",") + ")";
  }
  function src(p, cw) {
    var s = p.img.sizes, b = "assets/img/" + p.img.base + "-" + cw.id + "-";
    return {
      src: b + s[1] + ".webp",
      srcset: b + s[0] + ".webp " + s[0] + "w, " + b + s[1] + ".webp " + s[1] + "w"
    };
  }
  var arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* Marquee */
  var mq = $("[data-marquee]");
  if (mq) {
    var spans = "";
    for (var i = 0; i < 8; i++) spans += '<span data-i18n="marquee"></span>';
    mq.innerHTML = spans;
  }

  /* Manifesto: pares */
  var pairs = $('[data-render="pairs"]');
  pairs.innerHTML = C.en.manifesto.pairs.map(function (_, i) {
    return '<li style="--i:' + i + '"><b data-i18n="manifesto.pairs.' + i + '.0"></b><span data-i18n="manifesto.pairs.' + i + '.1"></span></li>';
  }).join("");

  /* Lineup: cards */
  $('[data-render="cards"]').innerHTML = D.products.map(function (p) {
    var s = src(p, p.colorways[0]);
    return '<a class="card card--' + p.theme + '" href="#' + p.id + '">' +
      '<span class="card__num">' + p.num + "</span>" +
      '<h3 class="card__name" data-i18n="products.' + p.id + '.name"></h3>' +
      '<p class="card__tag" data-i18n="products.' + p.id + '.tagline"></p>' +
      '<img class="card__img" src="' + s.src + '" srcset="' + s.srcset + '" sizes="(min-width:900px) 32vw, 92vw" alt="" loading="lazy" decoding="async">' +
      '<span class="card__go" aria-hidden="true">' + arrow + "</span></a>";
  }).join("");

  /* Produtos */
  $('[data-render="products"]').outerHTML = D.products.map(function (p) {
    var k = "products." + p.id + ".";
    var light = p.theme === "light";
    var ar = light ? "1" : (p.id === "bandit" ? "2000/1131" : "1");
    var imgs = p.colorways.map(function (cw, i) {
      var s = src(p, cw);
      return '<img src="' + s.src + '" srcset="' + s.srcset + '" sizes="(min-width:900px) 58vw, 100vw" alt="" data-cw="' + cw.id + '"' +
        (i === 0 ? ' class="is-active"' : ' loading="lazy"') + ' decoding="async">';
    }).join("");
    var sw = p.colorways.map(function (cw, i) {
      return '<button type="button" class="swatch" data-i="' + i + '" aria-pressed="' + (i === 0) + '" data-i18n-attr="aria-label:' + k + "colors." + cw.id + '">' +
        '<span style="background:' + swatchBg(cw.swatch) + '"></span></button>';
    }).join("");
    var hl = C.en.products[p.id].highlights.map(function (_, i) {
      return '<li data-i18n="' + k + "highlights." + i + '"></li>';
    }).join("");
    var dots = p.colorways.map(function (_, i) { return "<i" + (i === 0 ? ' class="is-on"' : "") + "></i>"; }).join("");

    return '<section class="product product--' + p.tone + (p.tone === "light" ? " is-light" : "") + " img-" + p.theme + ' wipe" id="' + p.id + '" data-product="' + p.id + '" style="--steps:' + p.colorways.length + '">' +
      '<div class="product__sticky">' +
        '<div class="product__ghost" aria-hidden="true" data-i18n="' + k + 'name"></div>' +
        '<div class="product__grid wrap">' +
          '<div class="product__info">' +
            '<p class="eyebrow reveal"><span>' + p.num + '</span> · <span data-i18n="nav.lineup"></span></p>' +
            '<h2 class="display product__name split" data-i18n="' + k + 'name"></h2>' +
            '<p class="product__tagline reveal" data-i18n="' + k + 'tagline"></p>' +
            '<p class="product__desc reveal" data-i18n="' + k + 'desc"></p>' +
            '<ul class="product__hl reveal">' + hl + "</ul>" +
            '<div class="product__price reveal"><span class="product__price-l" data-i18n="ui.priceFrom"></span>' + tiersHtml(p) + "</div>" +
          "</div>" +
          '<div class="product__visual">' +
            '<div class="stage stage--' + p.theme + '" style="--ar:' + ar + '" role="img">' + imgs + "</div>" +
            '<div class="product__controls reveal">' +
              '<div class="swatches" role="group" data-i18n-attr="aria-label:ui.colorway">' + sw + "</div>" +
              '<p class="product__color" aria-live="polite"><span class="product__count">01 / 0' + p.colorways.length + '</span> <span class="product__cname"></span></p>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="product__dots" aria-hidden="true">' + dots + "</div>" +
      "</div></section>";
  }).join("");

  /* Comparativo */
  var head = '<thead><tr><th scope="col" data-i18n="compare.model"></th>' + D.products.map(function (p) {
    return '<th scope="col"><span>' + p.num + '</span><span class="grad-off" data-i18n="products.' + p.id + '.name"></span></th>';
  }).join("") + "</tr></thead>";
  var body = "<tbody>" + D.specs.map(function (row) {
    var rowHead = row.tier
      ? '<th scope="row"><span data-i18n="compare.rows.price"></span> <b class="tier">' + I.esc(tierLabel(row.tier)) + "</b></th>"
      : '<th scope="row" data-i18n="compare.rows.' + row.key + '"></th>';
    return "<tr>" + rowHead + D.products.map(function (p) {
      var extra = "";
      if (row.key === "colors") {
        extra = '<span class="dots" aria-hidden="true">' + p.colorways.map(function (cw) {
          return '<i style="background:' + swatchBg(cw.swatch) + '"></i>';
        }).join("") + "</span>";
      }
      var cell = row.tier ? usd(p.price[row.tier]) : val(row[p.id]);
      return '<td data-label="">' + cell + extra + "</td>";
    }).join("") + "</tr>";
  }).join("") + "</tbody>";
  $('[data-render="compare"]').innerHTML = '<table class="spec">' + head + body + "</table>";

  /* Lojista */
  $('[data-render="reasons"]').innerHTML = C.en.dealers.reasons.map(function (_, i) {
    return '<li style="--i:' + i + '"><h3 data-i18n="dealers.reasons.' + i + '.0"></h3><p data-i18n="dealers.reasons.' + i + '.1"></p></li>';
  }).join("");
  $('[data-render="steps"]').innerHTML = C.en.dealers.steps.map(function (s, i) {
    return '<li style="--i:' + i + '"><span class="n">0' + (i + 1) + '</span><h4 data-i18n="dealers.steps.' + i + '.0"></h4>' +
      '<p data-i18n="dealers.steps.' + i + '.1"></p>' +
      '<p class="when"><span data-i18n="dealers.stepWhen"></span> <span data-step-when="' + i + '"></span></p></li>';
  }).join("");

  /* Partes que dependem do idioma além do texto simples */
  function localized() {
    /* rótulos dos modelos na tabela (mobile) */
    document.querySelectorAll(".spec tbody tr").forEach(function (tr) {
      tr.querySelectorAll("td").forEach(function (td, i) {
        td.setAttribute("data-label", I.t("products." + D.products[i].id + ".name"));
      });
    });
    /* prazos dos passos */
    document.querySelectorAll("[data-step-when]").forEach(function (el) {
      var v = I.t("dealers.steps." + el.getAttribute("data-step-when") + ".2");
      el.innerHTML = val(v);
    });
    /* alt das imagens */
    D.products.forEach(function (p) {
      var name = I.t("products." + p.id + ".name");
      document.querySelectorAll("#" + p.id + " .stage img").forEach(function (img) {
        img.alt = "Hupi " + name + " — " + I.t("products." + p.id + ".colors." + img.getAttribute("data-cw"));
      });
      var st = document.querySelector("#" + p.id + " .stage");
      if (st) st.setAttribute("aria-label", "Hupi " + name);
    });
    document.querySelectorAll(".card").forEach(function (a, i) {
      a.querySelector(".card__img").alt = "Hupi " + I.t("products." + D.products[i].id + ".name");
    });
    /* contato */
    var c = D.contact, out = "";
    var msg = encodeURIComponent(I.t("contact.msg"));
    if (c.whatsapp) {
      out += '<a class="btn btn--primary" href="https://wa.me/' + c.whatsapp.replace(/\D/g, "") + "?text=" + msg + '" target="_blank" rel="noopener">' + I.esc(I.t("contact.whatsapp")) + arrow + "</a>";
    } else {
      out += '<span class="btn btn--primary" aria-disabled="true">' + I.esc(I.t("contact.whatsapp")) + " " + tbc() + "</span>";
    }
    if (c.email) {
      out += '<a class="btn btn--ghost" href="mailto:' + I.esc(c.email) + "?" + (c.cc ? "cc=" + encodeURIComponent(c.cc) + "&" : "") + "subject=" + encodeURIComponent(I.t("meta.title")) + "&body=" + msg + '">' + I.esc(I.t("contact.email")) + arrow + "</a>";
    } else {
      out += '<span class="btn btn--ghost" aria-disabled="true">' + I.esc(I.t("contact.email")) + " " + tbc() + "</span>";
    }
    $('[data-render="contact"]').innerHTML = out;
    I.apply(document.querySelector(".spec"));
  }

  window.HupiRender = { localized: localized };
})();
