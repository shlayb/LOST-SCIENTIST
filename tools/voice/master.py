"""Turns chosen takes into game files: python master.py --work DIR lines.json

Trims silence, evens out loudness, adds the radio colour for the visor and the old tapes,
then writes public/voice/*.mp3 and src/story/voice.json. WORK/pick.json ({key: take}) overrides take 0.
"""
import argparse, json, subprocess, tempfile
from pathlib import Path

import numpy as np
import soundfile as sf

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
D = json.loads((HERE / "direction.json").read_text())
ap = argparse.ArgumentParser()
ap.add_argument("--work", required=True)
ap.add_argument("lines")
a = ap.parse_args()
work = Path(a.work)
pick = json.loads((work / "pick.json").read_text()) if (work / "pick.json").exists() else {}

ROOM = "highpass=f=75,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=140,aecho=0.9:0.5:23|37:0.07|0.04"
FX = {
    # Prof. Wijaya only survives on worn tape
    "wijaya": "highpass=f=260,lowpass=f=4300,acompressor=threshold=-22dB:ratio=4,vibrato=f=4.5:d=0.045,aecho=0.9:0.6:55|90:0.16|0.09",
    "sistem": "highpass=f=380,lowpass=f=5200,flanger=delay=2:depth=1:speed=0.3,aecho=0.9:0.6:14|28:0.3|0.2",
}


def trim(x: np.ndarray, rate: int) -> np.ndarray:
    n = rate // 100
    level = np.sqrt([np.mean(x[i : i + n] ** 2) for i in range(0, max(1, len(x) - n), n)])
    on = np.flatnonzero(level > max(0.006, level.max() * 0.035))
    if not len(on):
        return x
    x = x[max(0, on[0] - 4) * n : (on[-1] + 14) * n].copy()
    k = min(len(x), rate // 50)
    x[:k] *= np.linspace(0, 1, k)
    x[-k:] *= np.linspace(1, 0, k)
    return x


def level(x: np.ndarray, rate: int, db: float) -> np.ndarray:
    n = rate // 20
    rms = np.sqrt([np.mean(x[i : i + n] ** 2) for i in range(0, max(1, len(x) - n), n)])
    loud = np.sqrt(np.mean(rms[rms > rms.max() * 0.2] ** 2))
    x = x * (10 ** (db / 20) / loud)
    # Soft ceiling instead of clipping the odd peak
    return np.where(np.abs(x) > 0.7, np.sign(x) * (0.7 + 0.25 * np.tanh((np.abs(x) - 0.7) / 0.25)), x)


out = ROOT / "public" / "voice"
out.mkdir(parents=True, exist_ok=True)
manifest = {}
for line in json.loads(Path(a.lines).read_text()):
    key = line["key"]
    src = work / "takes" / f"{key}_{pick.get(key, 0)}.wav"
    if not src.exists():
        print("missing", key)
        continue
    x, rate = sf.read(src)
    how = D["how"].get(key, "")
    db = -17 if "shout" in how or "panick" in how else -23 if "whisper" in how else -20
    fx = ROOM if key in D["clean"] else FX.get(line["who"], ROOM)
    with tempfile.TemporaryDirectory() as tmp:
        sf.write(f"{tmp}/a.wav", level(trim(x, rate), rate, -20), rate)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"{tmp}/a.wav", "-af", f"apad=pad_dur=0.15,{fx}", "-ar", "44100", "-ac", "1", "-c:a", "pcm_f32le", f"{tmp}/b.wav"], check=True)
        y, r = sf.read(f"{tmp}/b.wav")
        sf.write(f"{tmp}/c.wav", level(y, r, db), r)
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"{tmp}/c.wav", "-c:a", "libmp3lame", "-b:a", "64k", str(out / f"{key}.mp3")], check=True)
    manifest[key] = {"text": line["text"], "sec": round(len(y) / r, 2)}
for old in out.glob("*.mp3"):
    if old.stem not in manifest:
        old.unlink()
(ROOT / "src" / "story" / "voice.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + "\n")
print(len(manifest), "lines,", round(sum(m["sec"] for m in manifest.values()) / 60, 1), "minutes,", sum(f.stat().st_size for f in out.glob("*.mp3")) // 1024, "KB")
