---
name: nessa-cidade
description: Cria vídeos verticais animados do canal Menos Eu Dark ("Nessa cidade...", "menos eu", vídeo "3D", historinha narrada) com a voz 2 oficial, emoção por cena, legenda e efeitos sincronizados. Use quando pedirem vídeo novo, parte 2, "a minha voz", "a voz 2", mudar o jeito da voz ou manter o mesmo formato.
---

# Menos Eu Dark: voz e formato

## A voz
Códigos em `vozes/vozes.json`. Narrador é **sempre** a voz 2 (Will), salvo pedido.
- Gerar no vidIQ (`vidiq_voiceover_generate`, modo `dialogue`, com pelo menos 2 personagens; mais ou menos 1 crédito
  por 100 letras, marcações incluídas). Antes: `vidiq_balance` e `vidiq_daily_credits_claim` (créditos grátis por dia, renovam 21h de Brasília).
- A voz fica no vidIQ/ElevenLabs: precisa do conector e de créditos. Não clonar a partir dos áudios.
- Sem créditos: avisar antes, gravar o que der e usar voz provisória (Piper pt_BR) só em prévia, dizendo isso.

### Modelar a voz
Marcação em inglês entre colchetes antes da frase, MAIÚSCULA em uma palavra forte por frase, "…" para suspense.
| Pedido ou cena | Marcação |
|---|---|
| abertura forte | [intense] ou [excited] |
| alegre, festa | [joyful], [playful], [warm] |
| triste | [sad], [voice breaking] |
| mistério | [mysterious], [suspenseful] |
| segredo, medo | [whispers], [whispers, terrified] |
| raiva, grito | [angry, building up], [shouting] |
| urgência, susto | [urgent], [alarmed] |
| descoberta | [awed], [emotional] |
| deboche | [mocking, laughing] |
| idoso | [old man, gentle] |
Mais rápido ou devagar: `voz.mp3:1.07` no `join.py`. Emoção muda sempre que a cena muda.

## O formato
1. Gancho com a regra da cidade em até 7 s; final com gancho para a próxima parte. Falas da pessoa palavra por palavra.
2. 1080x1920, 30 qps, boneco de contorno grosso, 70 a 95 s, uma imagem nova a cada 2 a 3 s.
3. Cada corte preso ao número da palavra: `A(15)` é o início da palavra 15, `B(15)` o fim. Meta: 86% ou mais a menos de 0,15 s de uma palavra.
4. Todo evento visível tem som no mesmo instante, na lista única `ev` do `build.py`. Nas viradas a narração para (lista `P`) e só o som conta.
5. Legenda de 1 a 3 palavras, a atual colorida por personagem (narrador amarelo). Nada importante nos 370 px de baixo nem nos 140 px da direita.
6. Música segue a emoção; susto = música para de uma vez; fim = batida e tela preta com o texto da próxima parte.
7. Não usar nome, rosto nem dado pessoal do dono do canal.

## Como fazer um vídeo
Trabalhar em uma pasta nova.
1. `roteiro.json`: lista `[["N","fala"],["C","fala"]]` na ordem (letra = quem fala; cor da letra em `HL`, no `motor/quadro.js`).
2. Gravar a voz e rodar `python3 <motor>/join.py voz.mp3:1.0` (precisa de faster-whisper, numpy, ffmpeg). Imprime o número de cada palavra.
3. Escrever `build.py` (pausas, cortes, eventos), `cenas.js` (`const SC=[(t,a,b)=>...]`, uma por corte, mesma ordem) e `musica.py`. Exemplo completo (motor antigo) em `engine/`.
4. `SO_PREPARAR=1 motor/montar.sh <pasta> x`, depois na pasta `node render.js s 0 15 folha.jpg` para ver as cenas. Corrigir.
5. `motor/montar.sh <pasta> video.mp4`. Conferir duração, cortes, volume perto de -14 LUFS e transcrição do áudio final.
6. Entregar e esperar o "sim" antes de publicar. Marcar como feito com IA.

## Personagens prontos (`motor/desenho.js`)
Sofia `so`, crianças `kid(0..4)`, senhor `velho`, Pedro `pe`, mãe `ma`, pai `pa`, menino da nuvem `eu`; objetos: `balao`, `giga`, `barb`, `foto`, `carta`, `env`, `espelho`, `parque`, `foguete`.

## Histórias
Os roteiros ficam só no plugin privado menos-eu-dark, nunca neste repositório (é público).
