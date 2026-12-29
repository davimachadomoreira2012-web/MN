#!/usr/bin/env bash
# Faz o vídeo inteiro a partir de roteiro.json e cenas.js.  uso: fazer.sh <pasta do vídeo> <nome.mp4>
# PY_VOZ = python com voxcpm; PY_SOM = python com faster-whisper e librosa (podem ser o mesmo).
set -euo pipefail
S="$(cd "$(dirname "$0")" && pwd)"; V="$(realpath "$1")"; N="$2"
"${PY_VOZ:-python3}" "$S/criar_voz.py"; "${PY_VOZ:-python3}" "$S/gravar.py" "$V" "${TOMADAS:-2}"
"${PY_SOM:-python3}" "$S/montar.py" "$V"
node "$S/render.js" "$V" quadros
"${PY_SOM:-python3}" "$S/som.py" "$V"
ffmpeg -y -loglevel error -framerate 30 -i "$V/quadros/%05d.jpg" -i "$V/trilha-final.wav" -af loudnorm=I=-14:TP=-1.2:LRA=11 -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -ar 44100 -movflags +faststart -shortest "$V/$N"
rm -rf "$V/quadros"; ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$V/$N"
