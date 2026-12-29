---
name: nessa-cidade
description: Cria vídeos verticais animados no formato "Nessa cidade... menos eu" (história com uma regra maluca, narração, legenda palavra por palavra, efeitos sincronizados). Use quando pedirem vídeo de "nessa cidade", "menos eu", historinha animada ou "vídeo 3D" nesse estilo.
---

# Formato "Nessa cidade"

Medido em 4 vídeos de referência (76 a 176 s). História, falas e personagens são sempre originais.

## Roteiro
1. **0-3 s:** a regra da cidade em uma frase. Sem introdução.
2. **3-15 s:** consequências concretas e engraçadas, com números ("um pão custa 3 minutos").
3. **O problema de quem narra**, em primeira pessoa.
4. **Tentativas ou investigação**, frases de 3 a 10 palavras.
5. **Virada** que usa a própria regra, e última frase que retoma a primeira (ou um gancho).

## Voz
- Voz de biblioteca licenciada, português do Brasil. Nunca clonar a voz de alguém sem autorização.
- Voz oficial de quem narra: **Will**, vidIQ `CstacWqMhJQlnfLPxRG4`. Outros papéis: menina = Keren
  `33B4UnXyTNbgLmdEDh5P`; homem adulto = Diego `rpNe0HOx7heUulPiOEaG`. Usar o modo `dialogue` (1 crédito por 100 letras).
- **A emoção segue a cena.** Antes de gravar, olhar o que acontece em cada cena e marcar a fala: alegre no sol,
  [sad, slow] na chuva, [angry, building up] e [shouting] no raio, [urgent, fast] na fuga, [gentle, whispering]
  ao consolar, [suspenseful, whispering] antes da revelação, [deadpan] ou [mischievous] em "Menos eu".
  Conferir depois: o tom médio tem que variar bastante entre cenas (ep. 1: 98 a 250 Hz).
- 145-165 palavras/min com suspense; até 230 em história longa e densa.
- Falar com vontade: tom sobe e desce bastante, ênfase em UMA palavra por frase, pausa curta (0,25-0,6 s)
  antes da revelação. Marcações: [intense], [excited], [whispers], [sad]; MAIÚSCULA na palavra forte.
- Personagens têm voz própria nas falas curtas.

## Sincronia
- Narração primeiro. Extrair o tempo de cada palavra e só depois desenhar.
- Corte ou aparição a menos de 0,1 s do início da palavra que ela mostra (referências: 86-91% em 3 de 4 vídeos).
- Imagem nova a cada 2-3,6 s; em plano longo, algo muda dentro do quadro.
- Todo evento visível tem som no MESMO quadro. Usar uma única lista de eventos (tempo, imagem, som)
  para a animação e o áudio, sem digitar os tempos duas vezes.
- Som que conta a história aparece na tela: palma = "CLAP!" + ondas, mais alto e maior ao chegar perto.
- Na revelação, a narração para e só o efeito toca (até 3 s).
- Música bem abaixo da fala, abaixando enquanto alguém fala.

## Imagem
- 1080x1920, 30 qps. Boneco 2D de contorno grosso, cabeça grande, olhos expressivos; profundidade por luz,
  sombra, câmera andando e desfoque de movimento nas transições.
- Quem narra usa sempre a mesma roupa. Cor da cena segue a emoção.
- Legenda de 1 a 3 palavras, branca com a palavra atual em amarelo, perto de 72-80% da altura.
- Nada importante nos 370 px de baixo nem nos 140 px da direita (interface do TikTok).

## Motor (engine/)
Exemplo completo do episódio 1. Precisa da narração em `vo.mp3` e dos tempos das palavras em `words.json`.
1. `build.py` abre pausas para os efeitos e gera `tl.json`: a lista única de eventos, cortes, palavras e volume da voz.
2. `film.html` desenha o quadro lendo `tl.json` (textos como "CABUM!", tremor, borrão nos cortes, boca pela voz).
3. `audio.py` toca os sons lendo o mesmo `tl.json`.
4. `render.js s 1,2,3` gera a folha de prévia; `render.js r <início> <fim> saida.mp4` renderiza (dividir em 4 processos).

As cenas foram escritas no tempo de `old.json`; `build.py` converte para a narração atual palavra por palavra.
As correções de transcrição no começo de `build.py` valem só para este episódio.

## Roteiro que já vem pronto
- Usar as falas da pessoa palavra por palavra. Não publicar o roteiro dela neste repositório (é público).
- Marcar cada corte pelo número da palavra (`A(15)` = início da palavra 15), não por segundos: 94% dos cortes
  caíram a menos de 0,15 s de uma palavra, contra 70% no episódio 1.
- História de mistério: piano triste discreto, cordas crescendo na carta, batida grave e silêncio total no fim.
- Legenda com cor por personagem: narrador amarelo, mãe rosa, pai azul. Voz de mãe: Roberta
  `RGymW84CSmfVugnA5tvA`; pai: Diego.

## Créditos
Consultar `vidiq_balance` antes de gravar, nunca calcular de cabeça. Há créditos diários grátis em
`vidiq_daily_credits_claim`.

## Antes de publicar
Mostrar o vídeo e esperar o "sim". Marcar como conteúdo feito com IA.
