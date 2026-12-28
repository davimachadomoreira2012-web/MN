---
name: painel-vivo
description: Estilo padrão de vídeo do usuário. Use sempre que ele pedir um vídeo, reel, TikTok ou short, a não ser que peça outro estilo, e quando disser "Painel Vivo".
---

# Painel Vivo

Vídeo vertical em que a ideia é contada por telas de aplicativo animadas em código, sem filmagem.
Referência de formato: https://www.tiktok.com/@castilho.ai/video/7705502191376764180
Use o formato, nunca o conteúdo: roteiro, telas, marca e cor são sempre próprios.

## Regras do estilo

- 1080x1920, 30 fps, de 30 a 60 s. Fundo quase preto e uma única cor de destaque; verde só para "concluído".
- Moldura fixa: marca no topo à esquerda, etapa no topo à direita, cantos coloridos, barra de progresso embaixo.
- Cada cena é uma interface que mostra a frase acontecendo (conversa, tabela, agenda, editor, gráfico), com 3 a 6 s.
- Algo se move o tempo todo: texto digitado, barra enchendo, cartão entrando com mola, zoom lento.
- Legenda de 1 a 4 palavras por vez, junto com a voz, com a palavra-chave na cor de destaque.
- Narração em português do Brasil, em tom de conversa. Batida baixa, cliques e pops nas mudanças.
- Roteiro: gancho (0 a 3 s, já com movimento e texto no primeiro quadro), problema, virada, passos, chamada final.

## Como fazer

1. Escreva o roteiro. Dados citados precisam de fonte confiável; não invente números nem depoimentos.
2. Narração: use a ferramenta de voz disponível. Diga o custo em créditos e espere o sim antes de gastar.
   Sem voz, entregue só com legenda, batida e efeitos, e avise.
3. Copie `modelo/` para uma pasta nova e reescreva `cenas.js`. Ajuste `dur` e `legenda` aos tempos reais da voz.
   Cada cena é função pura do tempo: sem `Math.random`, `Date` ou animação CSS.
4. Gere: `node scripts/render.js <pasta> <saida.mp4> [narracao.mp3]`. A narração é cortada na duração total das cenas.
5. Antes de entregar, extraia quadros de todas as cenas e confira texto cortado, sobreposição e erros de português.
