#!/bin/bash
# uso: montar.sh <pasta da historia> <saida.mp4>   (a pasta tem raw.json e vo_raw.f32 do join.py, build.py, cenas.js, musica.py)
set -e
M="$(cd "$(dirname "$0")" && pwd)"; cd "$1"
cp "$M/render.js" .
python3 build.py
(cat "$M/desenho.js" cenas.js "$M/quadro.js"; echo '</script>') > film.html
cat "$M/sons.py" musica.py "$M/mixar.py" > audio.py
[ -n "$SO_PREPARAR" ] && exit 0
N=$(python3 -c "import json;print(int(json.load(open('tl.json'))['D']*30))")
python3 audio.py & for k in 0 1 2 3; do node render.js r $((N*k/4)) $((N*(k+1)/4)) p$k.mp4 & done; wait
for k in 0 1 2 3; do echo "file p$k.mp4"; done > l.txt
ffmpeg -y -v error -f concat -i l.txt -i mix.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$2"
