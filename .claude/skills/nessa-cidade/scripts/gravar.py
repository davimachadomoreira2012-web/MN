"""Grava as falas do roteiro, com a emoção de cada uma, sempre com as vozes fixas.
uso: python gravar.py <pasta do vídeo> [tomadas por fala=2] [falas, ex.: 1,6,14]"""
import json, pathlib, sys
import soundfile as sf
from vozlib import CFG, PASTA, carrega, fala
pasta = pathlib.Path(sys.argv[1]); n = int(sys.argv[2]) if len(sys.argv) > 2 else 2
so = {int(x) for x in sys.argv[3].split(',')} if len(sys.argv) > 3 else None
falas = json.loads((pasta / "roteiro.json").read_text(encoding="utf-8"))["falas"]
saida = pasta / "tomadas"; saida.mkdir(exist_ok=True)
m, sr = carrega()
for i, f in enumerate(falas):
    if so is not None and i not in so: continue
    for k in range(n):
        arq = saida / f"f{i:02d}_{k}.wav"
        if arq.exists(): continue
        x = fala(m, f.get("dito", f["texto"]).replace("*", ""), f["emocao"], 1000 + i * 10 + k, PASTA / CFG["vozes"][f["quem"]]["referencia"])
        sf.write(arq, x, sr); print("gravada", arq.name, round(len(x) / sr, 1), "s", flush=True)
print("FIM", flush=True)
