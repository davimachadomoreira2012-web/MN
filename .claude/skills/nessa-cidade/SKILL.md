---
name: nessa-cidade
description: Historinhas animadas "Nessa cidade..." em desenho 2D, narradas sempre pela voz 4 (jovem), original e gratuita. Use para vídeo novo de história, próxima parte da Sofia, "a voz 4", "a voz jovem" ou "faz igual ao da Sofia".
---

# Nessa cidade

Vídeo vertical 1080x1920, 30 qps, de 60 a 100 s, com cada ação da tela presa à palavra que a descreve.

## Voz fixa
- O narrador é **sempre** a voz 4 (`N` em `voz/voz.json`). Não trocar nem recriar `voz/referencias/narrador.wav`: esse arquivo é a voz.
- As vozes são sintéticas e originais, criadas só por descrição em texto no VoxCPM2 (Apache-2.0). Não usar como referência áudio de
  pessoas, de outros canais ou de bibliotecas de voz, a não ser que a própria pessoa tenha gravado e autorizado.
- A emoção muda em cada fala pelo campo `emocao` do roteiro, em inglês. É grátis; não usar serviço pago sem o usuário mandar.

## Formato
1. Gancho nos primeiros 3 s, regra absurda da cidade, virada que uma pista do começo explica, gancho para a próxima parte.
2. Imagem nova a cada 2 a 4 s. Cortes no início de uma palavra. Todo evento visível tem som no mesmo instante.
3. Legenda de 1 a 3 palavras, com a palavra falada na cor de quem fala.
4. Personagens, cenários e histórias próprios.

## Como fazer um vídeo
1. Criar `videos/<nome>/roteiro.json` (ver `videos/sofia-parte-2`). `*` marca a palavra forte; `dito` troca a pronúncia; `tomada` fixa uma gravação.
2. Criar `videos/<nome>/cenas.js`. `ini(fala,'palavra')` é o início do corte e `lin(fala,'palavra')` o instante da ação.
   Personagens e peças: `motor/arte.js` e `motor/pecas.js`.
3. `scripts/fazer.sh videos/<nome> <nome>.mp4`. Para só ver as cenas: `node scripts/render.js videos/<nome> folha`.
4. Conferir quadros, palavras alinhadas e transcrição do áudio final antes de entregar.

## Instalação
`pip install -r scripts/requirements.txt`, mais ffmpeg, Node e Playwright com Chromium. Sem placa de vídeo, cada segundo de voz leva uns 5 s.

## História da Sofia
- Parte 1: o balão dela é invisível e guarda os sonhos de quem ela ajuda; o inventor dos balões diz que é o pai dela.
- Parte 2: ele entregou o sonho de ser pai para salvá-la e foi esquecido. "Você finalmente conseguiu encontrá-la" era dito ao balão antigo, onde a mãe está presa.
- Parte 3 (a fazer): quem prendeu a mãe dela.
