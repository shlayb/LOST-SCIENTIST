"""Records the cutscene voices with VoxCPM2, one of VoiceStudio's engines.

  node tools/voice/lines.mjs > lines.json
  python record.py design --model DIR --work DIR            # new candidate voices in WORK/ref
  python record.py speak  --model DIR --work DIR lines.json [key ...]

Existing takes in WORK/takes are kept, so an interrupted run carries on where it stopped.
"""
import argparse, json, os, time
from pathlib import Path

HERE = Path(__file__).parent
D = json.loads((HERE / "direction.json").read_text())

ap = argparse.ArgumentParser()
ap.add_argument("mode", choices=["design", "speak"])
ap.add_argument("lines", nargs="?")
ap.add_argument("keys", nargs="*")
ap.add_argument("--model", required=True)
ap.add_argument("--work", required=True)
ap.add_argument("--steps", type=int, default=10)
ap.add_argument("--takes", type=int, default=1)
ap.add_argument("--who", default="")
a = ap.parse_args()
work = Path(a.work)

import numpy as np
import soundfile as sf
import torch

if not hasattr(torch.jit, "script"):  # gone from recent torch; voxcpm only uses it as a speed-up
    torch.jit.script = lambda fn: fn
from voxcpm import VoxCPM

torch.set_num_threads(os.cpu_count() or 4)
t0 = time.time()
model = VoxCPM.from_pretrained(a.model, load_denoiser=False, optimize=False, device="cpu")
rate = model.tts_model.sample_rate
print(f"loaded in {time.time() - t0:.0f}s, {rate} Hz", flush=True)


def say(text: str, ref: str | None, seed: int) -> np.ndarray:
    torch.manual_seed(seed)
    return model.generate(text=text, reference_wav_path=ref, cfg_value=2.0, inference_timesteps=a.steps, max_len=max(200, len(text) * 6), retry_badcase=False, retry_badcase_max_times=1)


def keep(path: Path, wav: np.ndarray, t: float) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    sf.write(path, wav, rate)
    sec = len(wav) / rate
    print(f"{path.stem} {sec:.1f}s audio in {time.time() - t:.0f}s", flush=True)


if a.mode == "design":
    for who, look in D["voices"].items():
        if a.who and who not in a.who.split(","):
            continue
        for n in range(a.takes):
            f = work / "ref" / f"{who}_{n}.wav"
            if not f.exists():
                t = time.time()
                keep(f, say(f"({look}){D['sample']}", None, 100 + n), t)
else:
    for line in json.loads(Path(a.lines).read_text()):
        key = line["key"]
        if a.keys and key not in a.keys:
            continue
        who = D["as"].get(key, line["who"])
        for n in range(a.takes):
            f = work / "takes" / f"{key}_{n}.wav"
            if f.exists():
                continue
            t = time.time()
            how = D["how"].get(key)
            text = D["say"].get(key, line["text"])
            keep(f, say(f"({how}){text}" if how else text, str(HERE / "ref" / f"{who}.wav"), 7 + n), t)
