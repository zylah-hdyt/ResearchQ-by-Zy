"""English dub VO: one Kokoro TTS clip per sentence, placed at the sentence's original start time
(from subtitles_en.srt, whose timings match the Indonesian VO) and sped up only when it would run
into the next sentence.

usage: python dub_build.py <subtitles_en.srt> <kokoro dir> <voice> <out.wav>
"""
import re, sys, json
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

srt, kdir, voice, out = sys.argv[1:5]
TOTAL = 354.4
SR = 24000
GAP = 0.06          # minimum silence between sentences
MAX_SPEED = 1.35

def ts(s):
    h, m, r = s.split(":"); sec, ms = r.split(",")
    return int(h) * 3600 + int(m) * 60 + int(sec) + int(ms) / 1000

cues = []
for blk in open(srt, encoding="utf-8").read().strip().split("\n\n"):
    l = blk.split("\n")
    a, b = l[1].split(" --> ")
    cues.append((ts(a), ts(b), " ".join(l[2:]).strip()))

# group cues into sentences
sents, cur = [], None
for a, b, t in cues:
    if cur is None:
        cur = [a, b, t]
    else:
        cur[1] = b; cur[2] += " " + t
    if re.search(r"[.?!]$", cur[2]):
        sents.append(cur); cur = None
if cur: sents.append(cur)

k = Kokoro(f"{kdir}/kokoro-v1.0.onnx", f"{kdir}/voices-v1.0.bin")
lang = "en-us" if voice[0] == "a" else "en-gb"

def trim(x, thr=0.01):
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx): return x
    return x[max(idx[0] - int(0.02 * SR), 0): idx[-1] + int(0.05 * SR)]

track = np.zeros(int(TOTAL * SR) + SR, np.float32)
log, cursor = [], 0.0
for i, (a, b, t) in enumerate(sents):
    nxt = sents[i + 1][0] if i + 1 < len(sents) else min(b + 2.0, TOTAL - 0.3)
    start = max(a, cursor + GAP)
    window = nxt - start - GAP
    speed = 1.0
    x, _ = k.create(t, voice=voice, speed=speed, lang=lang); x = trim(x)
    d = len(x) / SR
    if d > window:
        speed = min(d / window * 1.03, MAX_SPEED)
        x, _ = k.create(t, voice=voice, speed=speed, lang=lang); x = trim(x)
        d = len(x) / SR
    s0 = int(start * SR)
    track[s0:s0 + len(x)] += x
    cursor = start + d
    log.append(dict(i=i, start=round(start, 2), orig=round(a, 2), drift=round(start - a, 2),
                    dur=round(d, 2), window=round(nxt - a, 2), speed=round(speed, 2),
                    overrun=round(max(cursor + GAP - nxt, 0), 2), text=t))

track = track[: int(TOTAL * SR)]
sf.write(out, track, SR, subtype="PCM_16")
json.dump(log, open(out.replace(".wav", ".json"), "w"), indent=1, ensure_ascii=False)
sp = [l["speed"] for l in log]; dr = [l["drift"] for l in log]
print(f"{len(sents)} sentences; sped up: {sum(s > 1 for s in sp)} (max {max(sp)}); "
      f"max drift {max(dr)} s; overruns: {sum(l['overrun'] > 0 for l in log)}; voice ends {cursor:.2f} s")
