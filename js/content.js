/*
 * HUPI · Quadros 2027 — conteúdo da apresentação (PT / EN)
 * ---------------------------------------------------------
 * Edite somente este arquivo para trocar textos, specs, cores e contatos.
 * Qualquer valor `null` aparece na página como “a confirmar” / “TBC”.
 * Imagens ficam em assets/img (nome-1300.webp / nome-650.webp ou -2000/-1000).
 */
window.HUPI_CONTENT = {

  /* ---------- dados que não mudam com o idioma ---------- */
  data: {
    contact: {
      email: "bender@jalim.com.br",   // contato comercial: Daniel Bender (questionário do cliente)
      whatsapp: "5547999640004"       // +55 47 99964-0004. Instagram: @hupibr e @hupibikes (rodapé, em index.html)
    },

    products: [
      {
        id: "whistler",
        price: { pt: "R$ 0.000,00", en: "R$ 0,000.00" },   // PLACEHOLDER: troque pelo preço sugerido
        num: "01",
        theme: "light",                 // fundo claro (fotos de estúdio)
        img: { base: "whistler", sizes: [650, 1300] },
        colorways: [
          { id: "amarelo", swatch: ["#f5b014", "#1d4fc4"] },
          { id: "azul",    swatch: ["#1e6fe0", "#e8f21a"] },
          { id: "branco",  swatch: ["#f4f4f6", "#111111"] },
          { id: "cinza",   swatch: ["#3a3a42", "#2f35e0"] },
          { id: "prata",   swatch: ["#9a9da3", "#f0f0f2"] },
          { id: "raw",     swatch: ["#c9cacd", "#111111"] },
          { id: "roxo",    swatch: ["#8a2be2", "#f4f4f6"] },
          { id: "vinho",   swatch: ["#a3144a", "#f4f4f6"] },
          { id: "preto",   swatch: ["#141414", "#ff2a45"] }
        ]
      },
      {
        id: "bandit",
        price: { pt: "R$ 0.000,00", en: "R$ 0,000.00" },   // PLACEHOLDER: troque pelo preço sugerido
        num: "02",
        theme: "dark",                  // renders sobre preto
        img: { base: "bandit", sizes: [1000, 2000] },
        colorways: [
          { id: "preto-azul",   swatch: ["#111111", "#1e7bff"] },
          { id: "preto-neon",   swatch: ["#1b1b1b", "#ff8a1f", "#ff2fa0", "#2ec5ff"] },
          { id: "roxo-sunset",  swatch: ["#4b1c9e", "#ffb020", "#ff2f9a"] }
        ]
      },
      {
        id: "strip",
        price: { pt: "R$ 0.000,00", en: "R$ 0,000.00" },   // PLACEHOLDER: troque pelo preço sugerido
        num: "03",
        theme: "light",
        img: { base: "strip", sizes: [650, 1300] },
        colorways: [
          { id: "preto-azul",   swatch: ["#111111", "#2a9df4"] },
          { id: "preto-branco", swatch: ["#111111", "#ffffff"] },
          { id: "preto-rosa",   swatch: ["#111111", "#f08cb8"] }
        ]
      }
    ],

    /* linhas da tabela comparativa: chave -> valor por quadro (null = a confirmar)
       Para valores que dependem do idioma, use { pt: "...", en: "..." } */
    specs: [
      { key: "use",      whistler: null, bandit: null, strip: null },
      { key: "material", whistler: null, bandit: null, strip: null },
      { key: "wheel",    whistler: null, bandit: null, strip: null },
      { key: "sizes",    whistler: null, bandit: null, strip: null },
      { key: "weight",   whistler: null, bandit: null, strip: null },
      { key: "colors",   whistler: "9",  bandit: "3",  strip: "3" },
      { key: "price",    whistler: "@price", bandit: "@price", strip: "@price" }   // "@price" usa o preço do produto acima
    ]
  },

  /* ---------- PORTUGUÊS ---------- */
  pt: {
    meta: {
      title: "Hupi · Quadros 2027 — Whistler, Bandit e Strip",
      description: "Apresentação comercial da linha de quadros Hupi 2027 para lojistas: Whistler, Bandit e Strip."
    },
    ui: {
      tbc: "a confirmar",
      skip: "Pular para o conteúdo",
      menu: "Menu",
      close: "Fechar",
      lang: "Idioma",
      colorway: "Cor",
      of: "de",
      prev: "Cor anterior",
      next: "Próxima cor",
      backTop: "Voltar ao início",
      priceFrom: "Preço sugerido",
      pricePh: "valor de exemplo",
      noscript: "Esta apresentação precisa de JavaScript ativado."
    },
    nav: {
      lineup: "Linha 2027",
      whistler: "Whistler",
      bandit: "Bandit",
      strip: "Strip",
      compare: "Comparativo",
      dealers: "Lojista",
      contact: "Contato"
    },
    hero: {
      eyebrow: "Linha de quadros · Apresentação comercial",
      title1: "Quadros",
      title2: "2027",
      lead: "Três quadros novos para a vitrine da sua loja. Whistler, Bandit e Strip: pintura de impacto, desenho de pista e o DNA Hupi em cada tubo.",
      cue: "Role para ver"
    },
    marquee: "Hupi 2027 · Whistler · Bandit · Strip ·",
    manifesto: {
      eyebrow: "A linha",
      statement: "Quadro bom é o que anda forte na pista e vende sozinho na vitrine.",
      pairs: [
        ["Agressivo", "sem exagero"],
        ["Colorido", "sem perder a marca"],
        ["Pronto pra rua", "e para a pista"],
        ["Fácil de vender", "difícil de esquecer"]
      ]
    },
    lineup: {
      eyebrow: "Linha 2027",
      title: "Três quadros. Uma atitude.",
      lead: "Cada modelo fala com um tipo de ciclista. Juntos, cobrem a parede da loja do street ao dirt."
    },
    products: {
      whistler: {
        name: "Whistler",
        tagline: "A referência, renovada.",
        desc: "O quadro mais conhecido da Hupi chega à versão 9 com gráficos limpos, acentos em neon e acabamento de alto brilho. Desenho testado, visual novo.",
        highlights: ["Versão 9 do quadro mais conhecido da marca", "Gráfico com respingo e filete fino", "Nove cores para montar a grade"],
        colors: { amarelo: "Amarelo", azul: "Azul + neon", branco: "Branco", cinza: "Cinza + azul", prata: "Prata", raw: "Alumínio raw", roxo: "Roxo", vinho: "Vinho", preto: "Preto + vermelho" }
      },
      bandit: {
        name: "Bandit",
        tagline: "Novo. Barulhento. Anos 90.",
        desc: "O lançamento da linha. Raio, listras em degradê e textura de spray inspirados no BMX dos anos 80 e 90, com a marca Hupi grande no tubo inferior.",
        highlights: ["Lançamento 2027", "Gráfico retrô: raio, listras e spray", "Peça de vitrine que puxa o olhar"],
        colors: { "preto-azul": "Preto + azul", "preto-neon": "Preto fosco + neon", "roxo-sunset": "Roxo + pôr do sol" }
      },
      strip: {
        name: "Strip",
        tagline: "Cultura de rua no tubo.",
        desc: "Bicolor com grafismo de tag e pichação. Visual urbano para quem anda na rua e no skatepark, em combinações que funcionam em qualquer montagem.",
        highlights: ["Pintura bicolor", "Grafismo de tag em toda a frente", "Combina com qualquer componente"],
        colors: { "preto-azul": "Preto + azul", "preto-branco": "Preto + branco", "preto-rosa": "Preto + rosa" }
      }
    },
    compare: {
      eyebrow: "Comparativo",
      title: "Lado a lado",
      lead: "Ficha técnica resumida para orientar a compra. Valores marcados “a confirmar” serão fechados com a Hupi antes da pré-venda.",
      model: "Modelo",
      rows: {
        use: "Uso indicado",
        material: "Material",
        wheel: "Aro",
        sizes: "Tamanhos",
        weight: "Peso do quadro",
        colors: "Cores",
        price: "Preço sugerido"
      }
    },
    dealers: {
      eyebrow: "Para o lojista",
      title: "Por que ter a linha 2027 na loja",
      reasons: [
        ["Vitrine que chama", "Quinze combinações de cor entre os três modelos. Dá para montar uma parede inteira sem repetir."],
        ["Público certo para cada modelo", "Whistler para quem já conhece a marca, Bandit para quem quer novidade, Strip para o ciclista de rua."],
        ["Material de venda pronto", "Fotos e renders em alta para site, redes sociais e ponto de venda, junto com o pedido."],
        ["Marca que o cliente procura", "Hupi já é nome conhecido em dirt e street. O quadro novo chega com demanda."]
      ],
      stepsTitle: "Como comprar",
      steps: [
        ["Pré-venda", "Reserve sua grade de modelos e cores.", null],
        ["Pedido", "Confirmação de quantidades e condições.", null],
        ["Produção", "Fabricação e pintura do lote 2027.", null],
        ["Entrega", "Quadros na sua loja, prontos para montar.", null]
      ],
      stepWhen: "Quando"
    },
    contact: {
      eyebrow: "Próximo passo",
      title1: "Garanta sua",
      title2: "grade 2027",
      lead: "Fale com o comercial da Hupi para reservar modelos, cores e quantidades antes da abertura da pré-venda.",
      email: "Enviar e-mail",
      whatsapp: "Chamar no WhatsApp",
      msg: "Olá! Quero saber mais sobre os quadros Hupi 2027 (Whistler, Bandit e Strip)."
    },
    footer: {
      rights: "Hupi · Quadros 2027. Imagens ilustrativas; cores e grafismos podem variar no produto final."
    }
  },

  /* ---------- ENGLISH ---------- */
  en: {
    meta: {
      title: "Hupi · 2027 Frames — Whistler, Bandit and Strip",
      description: "Hupi 2027 frame line-up for retailers: Whistler, Bandit and Strip."
    },
    ui: {
      tbc: "TBC",
      skip: "Skip to content",
      menu: "Menu",
      close: "Close",
      lang: "Language",
      colorway: "Colour",
      of: "of",
      prev: "Previous colour",
      next: "Next colour",
      backTop: "Back to top",
      priceFrom: "Suggested retail price",
      pricePh: "sample value",
      noscript: "This presentation needs JavaScript enabled."
    },
    nav: {
      lineup: "2027 Line-up",
      whistler: "Whistler",
      bandit: "Bandit",
      strip: "Strip",
      compare: "Compare",
      dealers: "Retailers",
      contact: "Contact"
    },
    hero: {
      eyebrow: "Frame line-up · Sales presentation",
      title1: "2027",
      title2: "Frames",
      lead: "Three new frames for your shop floor. Whistler, Bandit and Strip: loud paint, track-ready geometry and Hupi DNA in every tube.",
      cue: "Scroll to explore"
    },
    marquee: "Hupi 2027 · Whistler · Bandit · Strip ·",
    manifesto: {
      eyebrow: "The line-up",
      statement: "A good frame rides hard on the track and sells itself on the wall.",
      pairs: [
        ["Aggressive", "not overdone"],
        ["Colourful", "still on brand"],
        ["Ready for the street", "and for the track"],
        ["Easy to sell", "hard to forget"]
      ]
    },
    lineup: {
      eyebrow: "2027 Line-up",
      title: "Three frames. One attitude.",
      lead: "Each model speaks to a different rider. Together they cover your wall from street to dirt."
    },
    products: {
      whistler: {
        name: "Whistler",
        tagline: "The benchmark, renewed.",
        desc: "Hupi's best-known frame reaches version 9 with clean graphics, neon accents and a high-gloss finish. Proven design, fresh look.",
        highlights: ["Version 9 of the brand's best-known frame", "Splash graphics with fine pinstripes", "Nine colours to build your range"],
        colors: { amarelo: "Yellow", azul: "Blue + neon", branco: "White", cinza: "Grey + blue", prata: "Silver", raw: "Raw aluminium", roxo: "Purple", vinho: "Burgundy", preto: "Black + red" }
      },
      bandit: {
        name: "Bandit",
        tagline: "New. Loud. Pure '90s.",
        desc: "The headline launch. Lightning bolts, gradient stripes and spray texture inspired by '80s and '90s BMX, with a big Hupi mark on the down tube.",
        highlights: ["New for 2027", "Retro graphics: bolts, stripes and spray", "A wall piece that pulls people in"],
        colors: { "preto-azul": "Black + blue", "preto-neon": "Matte black + neon", "roxo-sunset": "Purple + sunset" }
      },
      strip: {
        name: "Strip",
        tagline: "Street culture on the tubes.",
        desc: "Two-tone paint with tag and graffiti graphics. An urban look for street and skatepark riders, in combinations that suit any build.",
        highlights: ["Two-tone paint", "Tag graphics across the front", "Works with any component kit"],
        colors: { "preto-azul": "Black + blue", "preto-branco": "Black + white", "preto-rosa": "Black + pink" }
      }
    },
    compare: {
      eyebrow: "Compare",
      title: "Side by side",
      lead: "A short spec sheet to guide your order. Values marked “TBC” will be confirmed by Hupi before pre-orders open.",
      model: "Model",
      rows: {
        use: "Intended use",
        material: "Material",
        wheel: "Wheel size",
        sizes: "Sizes",
        weight: "Frame weight",
        colors: "Colours",
        price: "Suggested retail price"
      }
    },
    dealers: {
      eyebrow: "For retailers",
      title: "Why stock the 2027 line-up",
      reasons: [
        ["A wall that stops people", "Fifteen colourways across three models. Fill a whole wall without repeating one."],
        ["The right rider for each model", "Whistler for Hupi regulars, Bandit for riders who want something new, Strip for street riders."],
        ["Sales material included", "High-res photos and renders for your website, social media and shop floor, delivered with the order."],
        ["A brand riders ask for", "Hupi is a known name in dirt and street. The new frames arrive with demand already built."]
      ],
      stepsTitle: "How to order",
      steps: [
        ["Pre-order", "Reserve your mix of models and colours.", null],
        ["Order", "Quantities and terms confirmed.", null],
        ["Production", "The 2027 batch is built and painted.", null],
        ["Delivery", "Frames arrive at your shop, ready to build.", null]
      ],
      stepWhen: "When"
    },
    contact: {
      eyebrow: "Next step",
      title1: "Secure your",
      title2: "2027 range",
      lead: "Talk to the Hupi sales team to reserve models, colours and quantities before pre-orders open.",
      email: "Send an email",
      whatsapp: "Message on WhatsApp",
      msg: "Hi! I'd like to know more about the Hupi 2027 frames (Whistler, Bandit and Strip)."
    },
    footer: {
      rights: "Hupi · 2027 Frames. Images for illustration; colours and graphics may vary on the final product."
    }
  }
};
