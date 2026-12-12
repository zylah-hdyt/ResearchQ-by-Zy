"""SFX track for the Claude-style revision: whoosh per transition, ticks, subscribe clicks and bell."""
import json, sys, wave, numpy as np
SR = 48000
d, words_path, out = sys.argv[1], sys.argv[2], sys.argv[3]
W = json.load(open(words_path))
def at(w, after=0):
    for o in W:
        if o["s"] >= after - 0.05 and o["w"] == w.lower(): return o["s"]
    raise SystemExit(f"missing {w}")
def load(name):
    with wave.open(f"{d}/{name}.wav") as f: return np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(float) / 32767
whoosh, tick, click = load("whoosh"), load("tick"), load("click")
t = np.arange(int(1.6 * SR)) / SR
ding = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, a, k in [(1318.5, 1, 3.2), (2637, .35, 5), (3951, .15, 7), (1975.5, .25, 4)])
ding /= np.abs(ding).max()
t2 = np.arange(int(0.12 * SR)) / SR
pop = np.sin(2 * np.pi * (300 + 900 * t2 / 0.12) * t2) * np.exp(-t2 * 30); pop /= np.abs(pop).max()
DUR = 354.4
track = np.zeros(int(DUR * SR) + SR)
def place(x, ts, db):
    i = int(max(0, ts) * SR); g = 10 ** (db / 20)
    track[i:i + len(x)] += x[: len(track) - i] * g
bounds = [19.4, 26.2, 35.4, 42.46, 51.3, 58.38, 70.6, 77.4, 85.5, 107.9, 120.1, 132.26, 144.2, 158.26, 169.6, 189.2, 201.3, 222.0, 236.6, 248.3, 279.4, 293.2, 328.8, 335.0]
trans = ["iris", "stripes", "wipe", "push", "push", "zoom", "iris", "stripes", "wipe", "iris", "zoom", "push", "stripes", "wipe", "push", "iris", "zoom", "wipe", "push", "stripes", "iris", "zoom", "iris", "stripes"]
assert len(bounds) == len(trans)
for b, tr in zip(bounds, trans):
    place(whoosh, b - (0.1 if tr == "iris" else 0.3), -19 if tr in ("stripes", "wipe") else -22)
for ts in [0.0, 1.1, 2.4, 29.1, 29.9, 31.2, 96.7, 100.4, 101.6, 103.5, 104.6, 106.5, 235.0]:
    place(tick, ts, -26)
place(click, at("konfirmasi", 209.5) + 0.4, -20)
for p in [29.6, 194.0]:
    place(pop, p, -24); place(click, p + 1.55, -18); place(click, p + 2.45, -20); place(ding, p + 2.45, -25)
like, sub = at("like", 346.4), at("subscribe", 347)
for ts in [like + 0.1, sub + 0.1]: place(click, ts, -17)
place(click, sub + 1.0, -19); place(ding, sub + 1.0, -22)
track = track[: int(DUR * SR)]
print("peak", round(20 * np.log10(np.abs(track).max()), 1), "dBFS")
st = np.repeat((np.clip(track, -1, 1) * 32767).astype(np.int16)[:, None], 2, axis=1)
with wave.open(out, "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(st.tobytes())
print("sfx track ok", like, sub)
