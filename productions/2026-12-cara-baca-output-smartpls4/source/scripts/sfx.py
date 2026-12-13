"""SFX track: whoosh per transition (read from Main.tsx), ticks on checks and key reveals, subscribe clicks + bell.
usage: sfx.py <audio dir with whoosh/tick/click.wav> <Main.tsx> <words.json> <out.wav>"""
import json, os, re, sys, wave, numpy as np

SR = 48000
d, main_tsx, words_path, out = sys.argv[1:5]
W = json.load(open(words_path))
W = W["words"] if isinstance(W, dict) else W


def at(w, after=0.0):
    for o in W:
        if o["s"] >= after - 0.05 and o["w"] == w.lower():
            return o["s"]
    raise SystemExit(f"missing {w} after {after}")


def load(name):
    with wave.open(f"{d}/{name}.wav") as f:
        x = np.frombuffer(f.readframes(f.getnframes()), np.int16).astype(float) / 32767
        if f.getnchannels() == 2:
            x = x.reshape(-1, 2).mean(1)
    return x


whoosh, tick, click = load("whoosh"), load("tick"), load("click")
t = np.arange(int(1.6 * SR)) / SR
ding = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, a, k in [(1318.5, 1, 3.2), (2637, 0.35, 5), (3951, 0.15, 7), (1975.5, 0.25, 4)])
ding /= np.abs(ding).max()
t2 = np.arange(int(0.12 * SR)) / SR
pop = np.sin(2 * np.pi * (300 + 900 * t2 / 0.12) * t2) * np.exp(-t2 * 30)
pop /= np.abs(pop).max()
t3 = np.arange(int(0.35 * SR)) / SR
thud = np.sin(2 * np.pi * (140 - 60 * t3 / 0.35) * t3) * np.exp(-t3 * 14)
thud /= np.abs(thud).max()

src = open(main_tsx).read()
DUR = float(re.search(r"DURATION = ([\d.]+)", src).group(1))
ends = [float(x) for x in re.findall(r"^  \[[\d.]+, ([\d.]+), ", src, re.M)]
trans = re.findall(r'"(cut|fade|blur|slide|slideUp|zoom|iris|diag|cube|wipe|panels)"', src.split("export const TRANS")[1].split("];")[0])
docs_src = open(os.path.join(os.path.dirname(main_tsx), "docs.tsx")).read()
doc_starts = [float(x) for x in re.findall(r'^  \[([\d.]+), "', docs_src, re.M)]
assert len(ends) == len(trans) == 45, (len(ends), len(trans))

track = np.zeros(int(DUR * SR) + 2 * SR)


def place(x, ts, db):
    i = int(max(0, ts) * SR)
    track[i : i + len(x)] += x[: len(track) - i] * 10 ** (db / 20)


for b, tr in zip(ends, trans):
    if tr in ("cut", "fade"):
        continue
    lead = {"iris": 0.1, "diag": 0.15, "zoom": 0.3, "blur": 0.3}.get(tr, 0.35)
    db = {"wipe": -19, "panels": -19, "blur": -29, "zoom": -23, "iris": -23, "diag": -24}.get(tr, -22)
    place(whoosh, b - lead, db)
# doc peeks: soft whoosh in, tick when the label lands
for d0 in doc_starts:
    place(whoosh, d0 - 0.12, -28)
    place(tick, d0 + 0.45, -27)

ticks = [
    # S1 calculate click, S8 checks, S20 checklist, S27 stamp, S34 counter, S36 verdicts, S44 checks
    (at("calculate"), click, -18),
    (at("bersih", 73) + 0.2, tick, -24), (at("input", 73) + 0.2, tick, -24), (at("instrumen", 73) + 0.2, tick, -24),
    *[(242.34 + 0.3 + i * 0.35, tick, -25) for i in range(4)],
    (at("menyarankan", 341) + 0.3, thud, -15),
    (at("10", 433) + 1.4, tick, -21),
    (at("rentangnya", 473) + 0.2, tick, -23), (at("rentangnya", 473) + 0.45, thud, -20),
    *[(at("alur", 609) + i * 0.35, tick, -25) for i in range(5)],
    (at("link", 637), pop, -22),
]
for ts, x, db in ticks:
    place(x, ts, db)
# mistakes cards (S43)
for w in ["pertama", "kedua", "ketiga", "keempat", "kelima"]:
    place(pop, at(w, 568.4) - 0.2, -26)
# subscribe pop (cursor clicks subscribe at +1.55, bell at +2.45)
for p in [364.4]:
    place(pop, p, -24)
    place(click, p + 1.55, -18)
    place(click, p + 2.45, -20)
    place(ding, p + 2.45, -25)
place(ding, 646.58 + 0.9, -24)

track = track[: int(DUR * SR)]
print("peak", round(20 * np.log10(np.abs(track).max()), 1), "dBFS")
st = np.repeat((np.clip(track, -1, 1) * 32767).astype(np.int16)[:, None], 2, axis=1)
with wave.open(out, "wb") as f:
    f.setnchannels(2)
    f.setsampwidth(2)
    f.setframerate(SR)
    f.writeframes(st.tobytes())
print("sfx ok", len(ends), "boundaries")
