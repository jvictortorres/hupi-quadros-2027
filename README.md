# Hupi · Quadros 2027 — apresentação comercial

Apresentação dos quadros **Strip, Whistler, Naja e Bandit** para lojistas, em inglês (padrão), português e espanhol.
Site estático e autocontido: não usa CDN, fontes externas nem build.

## Como hospedar
Envie **a pasta inteira** (com `css/`, `js/` e `assets/`) para qualquer hospedagem estática:
Netlify, Vercel, GitHub Pages, cPanel/FTP, S3, etc. O arquivo de entrada é `index.html`.

- Inglês: `index.html?lang=en` · Português: `?lang=pt` · Espanhol: `?lang=es`
- Sem `?lang`, a página abre em **inglês** (cliente estrangeiro) e lembra a última escolha do visitante.
- Para aparecer no Google, apague a linha `<meta name="robots" content="noindex, nofollow">` do `index.html`.
- Também abre direto do computador (duplo clique no `index.html`), mas para apresentar prefira a versão hospedada.

## Como editar
Todo o texto, as especificações, as cores e os contatos ficam em **`js/content.js`**.

| O que | Onde em `js/content.js` |
|---|---|
| Textos EN / PT / ES | blocos `en:`, `pt:` e `es:` |
| Especificações (tabela comparativa) | `data.specs` — `null` aparece como “a confirmar / TBC” |
| Preços em **USD** (40HC FCL, 40HC FCL Mix, 20HC FCL, LCL; hoje “a confirmar”) | `data.products[].price` (`fcl40`, `fcl40mix`, `fcl20`, `lcl`: texto/número ou `null`); aparece na seção do quadro e na tabela |
| Prazos da compra (passos 01–04) | `dealers.steps[n][2]` em `pt` e `en` |
| WhatsApp e e-mail do comercial | `data.contact` |
| Cores de cada quadro (bolinhas) | `data.products[].colorways[].swatch` |

Imagens: `assets/img/<quadro>-<cor>-<largura>.webp`. Para trocar uma foto, mantenha o mesmo nome.
Fotos de todos os quadros (Naja, Whistler, Strip e Bandit) devem ter fundo claro e liso, em tom `#F2F1F6` (a página as apresenta numa placa clara).

## Identidade visual
Segue o Manual de Identidade Visual Hupi 2022: paleta `#FF626D`, `#FCAD72`, `#232227`, `#2E2C30`, branco;
degradê `#FCAD72 → #FF626D`; listras diagonais como elemento complementar; logo sem alterações.
Tipografia (fontes embutidas em `css/tokens.css` como base64 para funcionar também no Safari ao abrir o arquivo local): Barlow (texto) e Barlow Semi Condensed (títulos). O manual pede Barlow Condensed nos títulos;
para usá-la, converta os `.woff2` para base64 e troque os `src` (data URI) de “Barlow Display” em `css/tokens.css`.
As fontes ficam embutidas (data URI) porque o Safari bloqueia fontes externas quando o `index.html` é aberto direto do computador.
Fontes sob licença SIL Open Font License (`assets/fonts/OFL.txt`).

## Estrutura
```
index.html
css/  tokens.css  base.css  sections.css  motion.css
js/   content.js  i18n.js  render.js  motion.js  app.js
assets/  brand/ (logo e símbolo: branco, preto, degradê)  fonts/  img/
```

Apresentação por Mess Creative Studio.
