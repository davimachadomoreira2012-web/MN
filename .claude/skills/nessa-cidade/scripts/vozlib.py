"""Carrega o VoxCPM2 e gera falas com as vozes fixas de voz/voz.json."""
import json, pathlib
import numpy as np, torch
PASTA = pathlib.Path(__file__).resolve().parent.parent / "voz"
CFG = json.loads((PASTA / "voz.json").read_text(encoding="utf-8"))
# O voxcpm 2.0.3 usa torch.jit.script só como acelerador; versões novas do torch o removeram.
if not hasattr(torch.jit, "script"):
    torch.jit.script = lambda f=None, *a, **k: f

def carrega():
    from huggingface_hub import snapshot_download
    from voxcpm import VoxCPM
    torch.set_num_threads(4)
    dev = "cuda" if torch.cuda.is_available() else "cpu"
    m = VoxCPM.from_pretrained(snapshot_download(CFG["modelo"], revision=CFG["revisao_modelo"]), load_denoiser=False, device=dev, optimize=False)
    return m, m.tts_model.sample_rate

def fala(m, texto, instrucao, semente, referencia=None):
    torch.manual_seed(semente)
    extra = {"reference_wav_path": str(referencia)} if referencia else {}
    return np.asarray(m.generate(text=f"({instrucao}){texto}", **CFG["parametros"], **extra)).squeeze().astype(np.float32)
