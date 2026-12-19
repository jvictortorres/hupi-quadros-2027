/*
 * HUPI · Quadros 2027 — conteúdo da apresentação (EN padrão / PT / ES)
 * ---------------------------------------------------------
 * Edite somente este arquivo para trocar textos, specs, cores, preços e contatos.
 * Qualquer valor `null` aparece na página como “a confirmar” / “TBC”.
 * Imagens ficam em assets/img (nome-1300.webp / nome-650.webp ou -2000/-1000).
 */
window.HUPI_CONTENT = {

  /* ---------- dados que não mudam com o idioma ---------- */
  data: {
    contact: {
      email: "denis@hupishop.com",    // contato comercial
      cc: "bender@jalim.com.br",      // cópia do e-mail
      whatsapp: "5547997113779"       // +55 47 99711-3779. Instagram: @hupibikes (rodapé, em index.html)
    },

    /* condições de preço (iguais em todos os idiomas). Valores em USD. */
    tiers: [
      { key: "fcl40",    label: "40HC FCL" },
      { key: "fcl40mix", label: "40HC FCL Mix" },
      { key: "fcl20",    label: "20HC FCL" },
      { key: "lcl",      label: "LCL" }
    ],

    /* price.<condição>: número/texto em USD (ex.: "1,250.00") ou null = a confirmar */
    products: [
      {
        id: "naja",
        price: { fcl40: null, fcl40mix: null, fcl20: null, lcl: null },
        num: "01",
        theme: "light",
        tone: "light",                    // fundo da seção: alterna claro/escuro
        img: { base: "naja", sizes: [650, 1300] },
        colorways: [
          { id: "azul",    swatch: ["#8fc4e0", "#1a2fa8"] },
          { id: "militar", swatch: ["#6b6a2a", "#111111"] },
          { id: "areia",   swatch: ["#c9c0a0", "#111111"] },
          { id: "chumbo",  swatch: ["#4a525c", "#111111"] },
          { id: "preto",   swatch: ["#141414", "#e8e8ea"] },
          { id: "prata",   swatch: ["#b9bbc0", "#111111"] },
          { id: "limao",   swatch: ["#8fd11b", "#111111"] },
          { id: "roxo",    swatch: ["#6a2aa0", "#f4f4f6"] }
        ]
      },
      {
        id: "whistler",
        price: { fcl40: null, fcl40mix: null, fcl20: null, lcl: null },
        num: "02",
        theme: "light",                 // fundo claro (fotos de estúdio)
        tone: "dark",                    // fundo da seção: alterna claro/escuro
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
        id: "strip",
        price: { fcl40: null, fcl40mix: null, fcl20: null, lcl: null },
        num: "03",
        theme: "light",
        tone: "light",                    // fundo da seção: alterna claro/escuro
        img: { base: "strip", sizes: [650, 1300] },
        colorways: [
          { id: "preto-azul",   swatch: ["#111111", "#2a9df4"] },
          { id: "preto-branco", swatch: ["#111111", "#ffffff"] },
          { id: "preto-rosa",   swatch: ["#111111", "#f08cb8"] }
        ]
      },
      {
        id: "bandit",
        price: { fcl40: null, fcl40mix: null, fcl20: null, lcl: null },
        num: "04",
        theme: "light",                 // fotos de estúdio (fundo claro)
        tone: "dark",                    // fundo da seção: alterna claro/escuro
        img: { base: "bandit", sizes: [650, 1024] },
        colorways: [
          { id: "preto-dourado", swatch: ["#111111", "#b8995a"] },
          { id: "preto-azul",    swatch: ["#111111", "#3b8fd9"] },
          { id: "preto-rosa",    swatch: ["#111111", "#d0509a"] }
        ]
      }
    ],

    /* linhas da tabela comparativa: chave -> valor por quadro (null = a confirmar).
       Valor que depende do idioma: { en: "...", pt: "...", es: "..." }.
       { tier: "..." } = linha de preço daquela condição (data.tiers). */
    specs: [
      { key: "material", strip: "AL6061 T6", whistler: "AL6061 T6", naja: "AL6061 T6", bandit: "AL6061 T6" },
      { key: "sizes",    strip: null, whistler: null, naja: null, bandit: null },
      { key: "wheel",    strip: "26\u201d", whistler: { en: "26\u201d / 27.5\u201d", pt: "26\u201d / 27,5\u201d", es: "26\u201d / 27,5\u201d" }, naja: { en: "26\u201d / 27.5\u201d", pt: "26\u201d / 27,5\u201d", es: "26\u201d / 27,5\u201d" }, bandit: { en: "26\u201d / 27.5\u201d", pt: "26\u201d / 27,5\u201d", es: "26\u201d / 27,5\u201d" } },
      { key: "weight",   strip: null, whistler: null, naja: null, bandit: null },
      { key: "colors",   strip: "3", whistler: "9", naja: "8", bandit: "3" },
      { tier: "fcl40" }, { tier: "fcl40mix" }, { tier: "fcl20" }, { tier: "lcl" }
    ]
  },

  /* ---------- PORTUGUÊS ---------- */
  pt: {
    meta: {
      title: "HUPI · Quadros 2027 - Naja, Whistler, Strip e Bandit",
      description: "Apresentação comercial da linha de quadros Hupi 2027 para exportação: Naja, Whistler, Strip e Bandit"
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
      priceFrom: "Preço sugerido (USD)",
      pricePh: "valor de exemplo",
      noscript: "Esta apresentação precisa de JavaScript ativado."
    },
    nav: {
      lineup: "Linha 2027",
      whistler: "Whistler",
      bandit: "Bandit",
      strip: "Strip",
      naja: "Naja",
      compare: "Comparativo",
      dealers: "Lojistas",
      contact: "Contato"
    },
    hero: {
      eyebrow: "Linha de quadros · Apresentação comercial",
      title1: "Quadros",
      title2: "2027",
      lead: "Quatro quadros novos para a vitrine da sua loja. Naja, Whistler, Strip e Bandit: pintura de impacto, desenho de pista e o DNA Hupi em cada tubo.",
      cue: "Role para ver"
    },
    marquee: "HUPI 2027 · Naja · Whistler · Strip · Bandit ·",
    manifesto: {
      eyebrow: "Os quadros que você precisa",
      statement: "Marca forte com qualidade se vende sozinho na vitrine.",
      pairs: [
        ["Agressivo", "sem exagero"],
        ["Colorido", "sem perder a marca"],
        ["Pronto pra rua", "e para a pista"],
        ["Fácil de vender", "difícil de esquecer"]
      ]
    },
    lineup: {
      eyebrow: "Linha 2027",
      title: "Quatro quadros. Uma atitude.",
      lead: "Cada modelo fala com um tipo de cliente. Juntos, cobrem a parede da loja com todas as gamas de preço"
    },
    products: {
      whistler: {
        name: "Whistler",
        tagline: "A referência, renovada.",
        desc: "O quadro mais antigo da HUPI chega à versão 9 com gráficos limpos, acentos em neon e acabamento de alto brilho. Desenho testado, visual novo.",
        highlights: ["Versão 9 do quadro mais conhecido da marca", "Gráfico com respingo e filete fino", "Nove cores para montar a grade"],
        colors: { amarelo: "Amarelo", azul: "Azul + neon", branco: "Branco", cinza: "Cinza + azul", prata: "Prata", raw: "Alumínio raw", roxo: "Roxo", vinho: "Vinho", preto: "Preto + vermelho" }
      },
      bandit: {
        name: "Bandit",
        tagline: "Novo. Barulhento. Anos 90.",
        desc: "O lançamento da linha. Raio, listras em degradê e textura de spray inspirados no BMX dos anos 80 e 90, com a marca Hupi grande no tubo inferior.",
        highlights: ["Lançamento 2027", "Gráfico retrô: raio, listras e spray", "Peça de vitrine que puxa o olhar"],
        colors: { "preto-dourado": "Preto + dourado", "preto-azul": "Preto + azul", "preto-rosa": "Preto + rosa" }
      },
      strip: {
        name: "Strip",
        tagline: "A porta de entrada",
        desc: "O quadro mais novo da HUPI chega à segunda versão com gráficos limpos, acentos em neon e acabamento de alto brilho. Desenho testado, visual novo.",
        highlights: ["O começo", "Desenhando por Mess Creative Studio", "Três cores para montar a grade"],
        colors: { "preto-azul": "Preto + azul", "preto-branco": "Preto + branco", "preto-rosa": "Preto + rosa" }
      },
      naja: {
        name: "Naja",
        tagline: "O querido de todos",
        desc: "Versão 2 do modelo 2.0 com novas cores",
        highlights: ["Lançamento 2027", "Novas Cores", "O mais aguardado sempre"],
        colors: { azul: "Azul céu", militar: "Verde militar", areia: "Areia", chumbo: "Chumbo", preto: "Preto", prata: "Prata", limao: "Verde limão", roxo: "Roxo" }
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
        price: "Preço (USD)"
      }
    },
    dealers: {
      eyebrow: "Para o lojista",
      title: "Por que ter a linha 2027 na loja",
      reasons: [
        ["Gama completa", "Com os nossos quatro quadros podemos atender todos os orçamentos dos clientes para as montagens."],
        ["Público certo para cada modelo", "Strip para entrantes no esporte, Whistler para quem já conhece a marca, Bandit para quem quer novidade, Naja para quem é fã."],
        ["Material de venda pronto", "Fotos e renders em alta para site, redes sociais e ponto de venda, junto com o pedido."],
        ["Marca que o cliente procura", "A real é que todo mundo quer uma HUPI. E agora você tem quatro modelos para oferecer."]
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
      msg: "Olá! Quero saber mais sobre os quadros HUPI 2027 (Naja, Whistler, Strip e Bandit)."
    },
    footer: {
      rights: "Hupi · Quadros 2027. Todos os preços em dólares americanos (USD). Imagens ilustrativas; cores e grafismos podem variar no produto final."
    }
  },

  /* ---------- ENGLISH (idioma padrão) ---------- */
  en: {
    meta: {
      title: "HUPI · 2027 Frames - Naja, Whistler, Strip and Bandit",
      description: "Hupi 2027 frame line-up for export: Naja, Whistler, Strip and Bandit"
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
      priceFrom: "Suggested retail price (USD)",
      pricePh: "sample value",
      noscript: "This presentation needs JavaScript enabled."
    },
    nav: {
      lineup: "2027 Line-up",
      whistler: "Whistler",
      bandit: "Bandit",
      strip: "Strip",
      naja: "Naja",
      compare: "Compare",
      dealers: "Retailers",
      contact: "Contact"
    },
    hero: {
      eyebrow: "Frame line-up · Sales presentation",
      title1: "2027",
      title2: "Frames",
      lead: "Four new frames for your shop floor. Naja, Whistler, Strip and Bandit: loud paint, track-ready geometry and Hupi DNA in every tube.",
      cue: "Scroll to explore"
    },
    marquee: "HUPI 2027 · Naja · Whistler · Strip · Bandit ·",
    manifesto: {
      eyebrow: "The frames you need",
      statement: "A strong brand with quality sells itself on the wall.",
      pairs: [
        ["Aggressive", "not overdone"],
        ["Colourful", "still on brand"],
        ["Ready for the street", "and for the track"],
        ["Easy to sell", "hard to forget"]
      ]
    },
    lineup: {
      eyebrow: "2027 Line-up",
      title: "Four frames. One attitude.",
      lead: "Each model speaks to a different kind of customer. Together they cover your shop wall across every price range."
    },
    products: {
      whistler: {
        name: "Whistler",
        tagline: "The benchmark, renewed.",
        desc: "HUPI's oldest frame reaches version 9 with clean graphics, neon accents and a high-gloss finish. Proven design, fresh look.",
        highlights: ["Version 9 of the brand's best-known frame", "Splash graphics with fine pinstripes", "Nine colours to build your range"],
        colors: { amarelo: "Yellow", azul: "Blue + neon", branco: "White", cinza: "Grey + blue", prata: "Silver", raw: "Raw aluminium", roxo: "Purple", vinho: "Burgundy", preto: "Black + red" }
      },
      bandit: {
        name: "Bandit",
        tagline: "New. Loud. Pure '90s.",
        desc: "The headline launch. Lightning bolts, gradient stripes and spray texture inspired by '80s and '90s BMX, with a big Hupi mark on the down tube.",
        highlights: ["New for 2027", "Retro graphics: bolts, stripes and spray", "A wall piece that pulls people in"],
        colors: { "preto-dourado": "Black + gold", "preto-azul": "Black + blue", "preto-rosa": "Black + pink" }
      },
      strip: {
        name: "Strip",
        tagline: "The entry point",
        desc: "HUPI's newest frame reaches its second version with clean graphics, neon accents and a high-gloss finish. Proven design, fresh look.",
        highlights: ["The beginning", "Designed by Mess Creative Studio", "Three colours to build your range"],
        colors: { "preto-azul": "Black + blue", "preto-branco": "Black + white", "preto-rosa": "Black + pink" }
      },
      naja: {
        name: "Naja",
        tagline: "Everybody's favourite",
        desc: "Version 2 of the 2.0 model with new colours",
        highlights: ["New for 2027", "New colours", "Always the most awaited"],
        colors: { azul: "Sky blue", militar: "Military green", areia: "Sand", chumbo: "Gunmetal", preto: "Black", prata: "Silver", limao: "Lime green", roxo: "Purple" }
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
        price: "Price (USD)"
      }
    },
    dealers: {
      eyebrow: "For retailers",
      title: "Why stock the 2027 line-up",
      reasons: [
        ["Complete range", "With our four frames we can serve every customer budget for their builds."],
        ["The right rider for each model", "Strip for riders entering the sport, Whistler for those who already know the brand, Bandit for those who want something new, Naja for the fans."],
        ["Sales material included", "High-res photos and renders for your website, social media and shop floor, delivered with the order."],
        ["A brand riders ask for", "The truth is, everybody wants a HUPI. And now you have four models to offer."]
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
      msg: "Hi! I'd like to know more about the HUPI 2027 frames (Naja, Whistler, Strip and Bandit)."
    },
    footer: {
      rights: "Hupi · 2027 Frames. All prices in US dollars (USD). Images for illustration; colours and graphics may vary on the final product."
    }
  },

  /* ---------- ESPAÑOL ---------- */
  es: {
    meta: {
      title: "HUPI · Cuadros 2027 - Naja, Whistler, Strip y Bandit",
      description: "Presentación comercial de la línea de cuadros Hupi 2027 para exportación: Naja, Whistler, Strip y Bandit"
    },
    ui: {
      tbc: "por confirmar",
      skip: "Saltar al contenido",
      menu: "Menú",
      close: "Cerrar",
      lang: "Idioma",
      colorway: "Color",
      of: "de",
      prev: "Color anterior",
      next: "Siguiente color",
      backTop: "Volver al inicio",
      priceFrom: "Precio sugerido (USD)",
      pricePh: "valor de ejemplo",
      noscript: "Esta presentación necesita JavaScript activado."
    },
    nav: {
      lineup: "Línea 2027",
      whistler: "Whistler",
      bandit: "Bandit",
      strip: "Strip",
      naja: "Naja",
      compare: "Comparativo",
      dealers: "Tiendas",
      contact: "Contacto"
    },
    hero: {
      eyebrow: "Línea de cuadros · Presentación comercial",
      title1: "Cuadros",
      title2: "2027",
      lead: "Cuatro cuadros nuevos para la vitrina de tu tienda. Naja, Whistler, Strip y Bandit: pintura de impacto, diseño de pista y el ADN Hupi en cada tubo.",
      cue: "Desliza para ver"
    },
    marquee: "HUPI 2027 · Naja · Whistler · Strip · Bandit ·",
    manifesto: {
      eyebrow: "Los cuadros que necesitas",
      statement: "Una marca fuerte con calidad se vende sola en la vitrina.",
      pairs: [
        ["Agresivo", "sin exagerar"],
        ["Colorido", "sin perder la marca"],
        ["Listo para la calle", "y para la pista"],
        ["Fácil de vender", "difícil de olvidar"]
      ]
    },
    lineup: {
      eyebrow: "Línea 2027",
      title: "Cuatro cuadros. Una actitud.",
      lead: "Cada modelo le habla a un tipo de cliente. Juntos cubren la pared de la tienda con todas las gamas de precio."
    },
    products: {
      whistler: {
        name: "Whistler",
        tagline: "La referencia, renovada.",
        desc: "El cuadro más antiguo de HUPI llega a la versión 9 con gráficos limpios, acentos en neón y acabado de alto brillo. Diseño probado, look nuevo.",
        highlights: ["Versión 9 del cuadro más conocido de la marca", "Gráfico con salpicadura y filete fino", "Nueve colores para armar la gama"],
        colors: { amarelo: "Amarillo", azul: "Azul + neón", branco: "Blanco", cinza: "Gris + azul", prata: "Plata", raw: "Aluminio raw", roxo: "Morado", vinho: "Vino", preto: "Negro + rojo" }
      },
      bandit: {
        name: "Bandit",
        tagline: "Nuevo. Ruidoso. Años 90.",
        desc: "El lanzamiento de la línea. Rayo, rayas en degradé y textura de spray inspirados en el BMX de los años 80 y 90, con la marca Hupi grande en el tubo inferior.",
        highlights: ["Lanzamiento 2027", "Gráfico retro: rayo, rayas y spray", "Una pieza de vitrina que atrae las miradas"],
        colors: { "preto-dourado": "Negro + dorado", "preto-azul": "Negro + azul", "preto-rosa": "Negro + rosa" }
      },
      strip: {
        name: "Strip",
        tagline: "La puerta de entrada",
        desc: "El cuadro más nuevo de HUPI llega a la segunda versión con gráficos limpios, acentos en neón y acabado de alto brillo. Diseño probado, look nuevo.",
        highlights: ["El comienzo", "Diseñado por Mess Creative Studio", "Tres colores para armar la gama"],
        colors: { "preto-azul": "Negro + azul", "preto-branco": "Negro + blanco", "preto-rosa": "Negro + rosa" }
      },
      naja: {
        name: "Naja",
        tagline: "El favorito de todos",
        desc: "Versión 2 del modelo 2.0 con nuevos colores",
        highlights: ["Lanzamiento 2027", "Nuevos colores", "El más esperado de siempre"],
        colors: { azul: "Azul cielo", militar: "Verde militar", areia: "Arena", chumbo: "Plomo", preto: "Negro", prata: "Plata", limao: "Verde limón", roxo: "Morado" }
      }
    },
    compare: {
      eyebrow: "Comparativo",
      title: "Lado a lado",
      lead: "Ficha técnica resumida para orientar la compra. Los valores marcados “por confirmar” se definirán con Hupi antes de la preventa.",
      model: "Modelo",
      rows: {
        use: "Uso indicado",
        material: "Material",
        wheel: "Rodado",
        sizes: "Tallas",
        weight: "Peso del cuadro",
        colors: "Colores",
        price: "Precio (USD)"
      }
    },
    dealers: {
      eyebrow: "Para la tienda",
      title: "Por qué tener la línea 2027 en tu tienda",
      reasons: [
        ["Gama completa", "Con nuestros cuatro cuadros podemos atender todos los presupuestos de los clientes para sus armados."],
        ["El público correcto para cada modelo", "Strip para quien se inicia en el deporte, Whistler para quien ya conoce la marca, Bandit para quien busca novedad, Naja para los fans."],
        ["Material de venta listo", "Fotos y renders en alta para web, redes sociales y punto de venta, junto con el pedido."],
        ["La marca que el cliente busca", "La verdad es que todo el mundo quiere una HUPI. Y ahora tienes cuatro modelos para ofrecer."]
      ],
      stepsTitle: "Cómo comprar",
      steps: [
        ["Preventa", "Reserva tu surtido de modelos y colores.", null],
        ["Pedido", "Confirmación de cantidades y condiciones.", null],
        ["Producción", "Fabricación y pintura del lote 2027.", null],
        ["Entrega", "Cuadros en tu tienda, listos para armar.", null]
      ],
      stepWhen: "Cuándo"
    },
    contact: {
      eyebrow: "Próximo paso",
      title1: "Asegura tu",
      title2: "surtido 2027",
      lead: "Habla con el equipo comercial de Hupi para reservar modelos, colores y cantidades antes de la apertura de la preventa.",
      email: "Enviar correo",
      whatsapp: "Escribir por WhatsApp",
      msg: "¡Hola! Quiero saber más sobre los cuadros HUPI 2027 (Naja, Whistler, Strip y Bandit)."
    },
    footer: {
      rights: "Hupi · Cuadros 2027. Todos los precios en dólares estadounidenses (USD). Imágenes ilustrativas; colores y grafismos pueden variar en el producto final."
    }
  }
};
