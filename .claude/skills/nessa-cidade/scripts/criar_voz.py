"""Cria a voz de referência de cada personagem a partir da descrição. Não refaz as que já existem.
uso: python criar_voz.py"""
import soundfile as sf
from vozlib import CFG, PASTA, carrega, fala
faltam = {k: v for k, v in CFG["vozes"].items() if not (PASTA / v["referencia"]).exists()}
if faltam:
    m, sr = carrega()
    for k, v in faltam.items():
        sf.write(PASTA / v["referencia"], fala(m, CFG["texto_referencia"], v["descricao"], v["semente"]), sr)
        print("criada", k, v["nome"], flush=True)
print("vozes prontas:", ", ".join(CFG["vozes"]))
