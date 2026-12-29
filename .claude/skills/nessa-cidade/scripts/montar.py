"""Escolhe a melhor tomada de cada fala, junta a narração e grava o tempo de cada palavra em dados.js.
uso: python montar.py <pasta do vídeo>
Escolha manual: "tomada": 1 na fala do roteiro.json."""
import difflib, json, pathlib, re, subprocess, sys, tempfile, unicodedata
import librosa, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
R = 24000
pasta = pathlib.Path(sys.argv[1]); rot = json.loads((pasta / "roteiro.json").read_text(encoding="utf-8")); falas = rot["falas"]
CFG = json.loads((pathlib.Path(__file__).resolve().parent.parent / "voz/voz.json").read_text(encoding="utf-8"))["vozes"]
nz = lambda s: re.sub(r"\W", "", unicodedata.normalize("NFKD", s.lower()).encode("ascii", "ignore").decode())
W = WhisperModel("small", compute_type="int8", cpu_threads=4)
ouve = lambda a, **k: list(W.transcribe(librosa.resample(a.astype(np.float32), orig_sr=R, target_sr=16000), language="pt", beam_size=2, **k)[0])

arq = pasta / "tomadas/analise.json"; D = json.loads(arq.read_text(encoding="utf-8")) if arq.exists() else {}
for f in sorted((pasta / "tomadas").glob("f??_?.wav")):
    if f.stem in D: continue
    a, _ = librosa.load(f, sr=R); g = librosa.pyin(a, fmin=65, fmax=600, sr=R)[0]; g = g[~np.isnan(g)]
    if not len(g): g = np.array([900.])  # sussurro sem tom: fica por último na escolha
    D[f.stem] = dict(txt="".join(s.text for s in ouve(a)), f0=float(np.median(g)), st=float(np.std(12 * np.log2(g / np.median(g)))), dur=len(a) / R)
arq.write_text(json.dumps(D, ensure_ascii=False), encoding="utf-8")

pos, buf, FALA, T_, LEG = .12, [np.zeros(int(.12 * R))], [], [], []
for i, f in enumerate(falas):
    ws = f["texto"].split(); al = [nz(w) for w in f["texto"].split()]; cand = []
    for n, d in D.items():
        if int(n[1:3]) != i: continue
        ac = difflib.SequenceMatcher(None, "".join(al), "".join(nz(w) for w in d["txt"].split())).ratio()
        cand.append((3 * ac - 1.3 * abs(np.log2(d["f0"] / CFG[f["quem"]]["tom_hz"])) + .1 * min(d["st"], 6), n, ac))
    esc = f"f{i:02d}_{f['tomada']}" if "tomada" in f else max(cand)[1]; d = D[esc]
    print(i, f["quem"], esc, "acerto", round(next(c[2] for c in cand if c[1] == esc), 2), "tom", round(d["f0"]), "variação", round(d["st"], 1), "|", d["txt"].strip())
    with tempfile.NamedTemporaryFile(suffix=".wav") as t:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(pasta / f"tomadas/{esc}.wav"), "-af", f"silenceremove=stop_periods=-1:stop_duration=0.42:stop_threshold=-42dB:stop_silence=0.34,atempo={rot['velocidade'].get(f['quem'], 1)},highpass=f=70,loudnorm=I=-15:TP=-1.5:LRA=11", "-ar", str(R), "-ac", "1", t.name], check=True)
        a, _ = sf.read(t.name)
    k = np.flatnonzero(abs(a) > .02); a = a[max(0, k[0] - 300):k[-1] + 2000]; H = [w for s in ouve(a, word_timestamps=True) for w in s.words]
    L = sum(len(w) + 1 for w in ws); c = 0; tm = []
    for w in ws: tm.append(len(a) / R * c / L); c += len(w) + 1
    ok = [False] * len(ws)
    for x, y, l in difflib.SequenceMatcher(None, al, [nz(h.word) for h in H], autojunk=False).get_matching_blocks():
        for z in range(l): tm[x + z] = float(H[y + z].start); ok[x + z] = True
    kn = [j for j, o in enumerate(ok) if o]
    if kn:
        xs = ([0] if kn[0] else []) + kn + [len(ws)]; ys = ([0.] if kn[0] else []) + [tm[j] for j in kn] + [len(a) / R]
        tm = [float(np.interp(j, xs, ys)) for j in range(len(ws))]
    e = librosa.feature.rms(y=a.astype(np.float32), frame_length=512, hop_length=120)[0]
    for j in range(len(tm)):  # depois de uma pausa, o tempo vai para onde a voz realmente começa
        s = int(tm[j] * 200); w = e[max(0, s - 4):s + 70]
        if len(w) > 10 and w[:8].mean() < .012 and w.max() > .05: tm[j] = (max(0, s - 4) + int(np.argmax(w > .03))) / 200
    tm = [round(pos + x, 3) for x in tm]; FALA.append([round(pos, 3), round(pos + len(a) / R, 3)]); limpo = [w.replace("*", "") for w in ws]; T_.append([[x, w] for x, w in zip(tm, limpo)])
    b = []
    def fecha():
        if b: LEG.append(dict(cor=CFG[f["quem"]]["legenda"], t=[x for x, _ in b], w=[w for _, w in b]))
        b.clear()
    for x, w in zip(tm, limpo):
        if b and (len(b) == 3 or len(" ".join(y for _, y in b)) + len(w) > 19): fecha()
        b.append((x, w))
        if re.search(r"[.,:?!]$", w): fecha()
    fecha(); LEG[-1]["fl"] = FALA[-1][1]
    buf += [a, np.zeros(int(f["pausa"] * R))]; pos = sum(map(len, buf)) / R
    if len(kn) < len(ws): print("   palavras alinhadas:", len(kn), "de", len(ws))
buf.append(np.zeros(int(3.4 * R))); v = np.concatenate(buf); DUR = len(v) / R
for j, l in enumerate(LEG): l["f"] = l.pop("fl", None) or LEG[j + 1]["t"][0]
sf.write(pasta / "narracao.wav", v, R, subtype="PCM_16")
am = [float(np.sqrt(np.mean(v[int(j / 30 * R):int((j + 1.5) / 30 * R)] ** 2) + 1e-9)) for j in range(int(DUR * 30) + 1)]; m = np.percentile(am, 95)
js = lambda x: json.dumps(x, ensure_ascii=False)
(pasta / "dados.js").write_text(f"const DUR={DUR:.3f},FALA={js(FALA)},T_={js(T_)},LEG={js(LEG)},AMP={js([round(min(1, x / m), 2) for x in am])};\n", encoding="utf-8")
print("duração", round(DUR, 1), "s")
