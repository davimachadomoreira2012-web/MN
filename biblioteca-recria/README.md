# Biblioteca RECRIA: favoritos

Inventário dos 25 componentes favoritos da biblioteca. Dez já foram recriados e têm código nesta pasta. Os outros 15 ainda não têm código e aparecem só como lista.

As recriações foram escritas do zero em HTML, CSS e JavaScript puros, a partir do visual e do comportamento dos componentes originais publicados no [21st.dev](https://21st.dev). O link de cada original está nas tabelas.

## Com código (10)

Cada item tem dois arquivos em `items/`: o `.html` é o componente e o `.txt` traz nome, altura sugerida, tags, descrição e o prompt para recriar.

| Favorito | Original no 21st.dev | Tema | Componente | Descrição e prompt |
|---|---|---|---|---|
| Agenda do dia | [Tasks & Events Timeline](https://21st.dev/@emiralbayrak038/components/tasks-events-timeline) | Calendários | [47855.html](items/47855.html) | [47855.txt](items/47855.txt) |
| Sobre com faixa de bolhas | [About Section with Bubble Band and Stats](https://21st.dev/@kedhareswer/components/astro-mission-band) | Features | [36129.html](items/36129.html) | [36129.txt](items/36129.txt) |
| Rastro de ícones | [tech-curosr](https://21st.dev/@mdafsarx/components/tech-curosr) | Cursores | [8589.html](items/8589.html) | [8589.txt](items/8589.txt) |
| Sobre mim em blocos | [About Us](https://21st.dev/@clevision/components/shadcn-studio-about-us-page-30) | Features | [46666.html](items/46666.html) | [46666.txt](items/46666.txt) |
| Hero editorial de autora | [Portfolio Hero](https://21st.dev/@clevision/components/elias-author-hero) | Heroes | [46930.html](items/46930.html) | [46930.txt](items/46930.txt) |
| Hero fraturado | [Fracture Hero](https://21st.dev/@automateflows/components/fracture-hero) | Heroes | [48837.html](items/48837.html) | [48837.txt](items/48837.txt) |
| Hélice de projetos | [Helix Ribbon Hero](https://21st.dev/@kedhareswer/components/helix-ribbon-hero) | Heroes | [47147.html](items/47147.html) | [47147.txt](items/47147.txt) |
| Arco de fotos | [Arch Gallery](https://21st.dev/@vinny_b0b96136/components/arch-gallery) | Imagens | [24413.html](items/24413.html) | [24413.txt](items/24413.txt) |
| Cover flow de capas | [Cover Flow](https://21st.dev/@louisstudios/components/cover-flow) | Imagens | [45529.html](items/45529.html) | [45529.txt](items/45529.txt) |
| Cards de destino com tilt | [Card (Destination)](https://21st.dev/@ravikatiyar162/components/card-21) | Cards | [7732.html](items/7732.html) | [7732.txt](items/7732.txt) |

## Sem código (15)

| Favorito (nome original) | Tema | ID |
|---|---|---|
| [Image Stream Hero](https://21st.dev/@ruixen.ui/components/image-stream-hero) | Heroes | 24377 |
| [Image Metadata Preview](https://21st.dev/@educalvolpz/components/image-metadata-preview) | Cards | 18992 |
| [Image Stack](https://21st.dev/@tonyzebastian/components/image-stack) | Imagens | 8018 |
| [Pinwheel Gallery](https://21st.dev/@kedhareswer/components/pinwheel-gallery) | Imagens | 47673 |
| [Image Showcase](https://21st.dev/@ravikatiyar162/components/image-showcase) | Imagens | 8210 |
| [Chapter Player](https://21st.dev/@louisstudios/components/chapter-player) | Imagens | 45089 |
| [Footer Section 4](https://21st.dev/@solaceui/components/footer-section-4) | Rodapés | 19356 |
| [Footer Section 3](https://21st.dev/@solaceui/components/footer-section-3) | Rodapés | 24450 |
| [Sky Toggle](https://21st.dev/@ravikatiyar162/components/sky-toggle) | Botões | 5254 |
| [3D Spider Cursor Follower](https://21st.dev/@kedhareswer/components/silk-spider-cursor) | Cursores | 43936 |
| [Tubes Cursor](https://21st.dev/@jod49034/components/tubes-curor) | Cursores | 8130 |
| [Connoisseur Stack Interactor](https://21st.dev/@hardikkashiyani123456788/components/connoisseur-stack-interactor) | Shaders | 9906 |
| [macOS Dock](https://21st.dev/@dhmnpunit/components/mac-os-dock) | Docks | 2572 |
| [Creative Team Showcase](https://21st.dev/@shadcnspace/components/team-01) | Features | 28564 |
| [Format Morph](https://21st.dev/@framecn/components/format-morph) | Imagens | 39675 |

## Como usar

Os `.html` são trechos (estilo, marcação e script), não páginas completas. O script espera uma variável `root`, que indica onde o componente vive. Para abrir um deles numa página, defina `root` antes de colar o trecho:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>html, body { margin: 0; height: 100% }</style>
</head>
<body>
<script>const root = document;</script>
<!-- cole aqui o conteúdo de items/ID.html -->
</body>
</html>
```

- `46930.html` e `47147.html` usam a fonte Anton, do Google Fonts. Sem ela, aparece uma fonte condensada do sistema.
- As classes CSS têm nomes curtos (`.c`, `.card`) que se repetem entre os componentes. Para usar mais de um na mesma página, coloque cada um no seu próprio Shadow DOM, com `root` apontando para ele.
