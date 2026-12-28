"""Batida leve e efeitos sintetizados (sem direitos autorais). uso: som.py eventos.json saida.wav"""
import json, sys, wave
import numpy as np
R = 44100
d = json.load(open(sys.argv[1])); n = int(d["dur"] * R); mix = np.zeros(n)
rng = np.random.default_rng(7)
def poe(s, t, v):
    i = int(t * R)
    if i < n: s = s[: n - i]; mix[i:i + len(s)] += s * v
def tempo(s): return np.arange(int(s * R)) / R
def tom(f, s, q): x = tempo(s); return np.sin(2 * np.pi * f * x) * np.exp(-q * x) * np.minimum(1, x * 400)
x = tempo(.25); bumbo = np.sin(2 * np.pi * (48 * x + 5 * (1 - np.exp(-28 * x)))) * np.exp(-14 * x)
x = tempo(.05); chimbal = np.diff(rng.standard_normal(len(x) + 1)) * np.exp(-90 * x)
x = tempo(.4); whoosh = np.convolve(rng.standard_normal(len(x)), np.ones(24) / 24, "same") * np.sin(np.pi * x / .4) ** 2
fx = {"clique": (tom(1900, .05, 90), .22), "pop": (tom(620, .14, 32), .32), "whoosh": (whoosh, .5),
      "ok": (np.concatenate([tom(880, .11, 9), tom(1318, .5, 8)]), .28)}
b = 60 / 96
for k in range(int(d["dur"] / b) + 1):
    if k % 2 == 0: poe(bumbo, k * b, .38)
    poe(chimbal, (k + .5) * b, .05)
    if k % 4 == 0:
        for f in [(220, 261.6, 329.6), (174.6, 220, 261.6)][k // 4 % 2]: poe(tom(f, 2.4, 1.4), k * b, .07)
for t, nome in d["ev"]: s, v = fx[nome]; poe(s, t, v)
f = int(.3 * R); mix[-f:] *= np.linspace(1, 0, f)
mix *= .8 / max(.8, np.abs(mix).max())
w = wave.open(sys.argv[2], "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
w.writeframes((mix * 32767).astype("<i2").tobytes()); w.close()
