# Map storyboard scenes to VO timestamps by locating each scene's anchor phrase in the word-level transcript.
# Usage: python3 align_scenes.py words_raw.json scenes.tsv out.json
import json, re, sys, csv
from difflib import SequenceMatcher

words_json, scenes_tsv, out = sys.argv[1:4]
data = json.load(open(words_json))
words = [w for s in data["segments"] for w in s["words"]]
dur = data["duration"]

def norm(t):
    t = t.lower().replace(",", " ").replace(".", " ")
    return re.sub(r"[^a-z0-9\- ]", "", t).split()

toks = []  # (token, start)
for w in words:
    for t in norm(w["w"]):
        toks.append((t, w["s"]))

rows = list(csv.DictReader(open(scenes_tsv), delimiter="\t"))
pos, res = 0, []
for r in rows:
    a = norm(r["anchor"])
    n = len(a)
    best, bi = 0.0, None
    for i in range(pos, len(toks) - n + 1):
        sc = SequenceMatcher(None, a, [t for t, _ in toks[i:i + n]]).ratio()
        if sc > best:
            best, bi = sc, i
        if sc == 1.0:
            break
    if bi is None or best < 0.6:
        print("NOT FOUND:", r["anchor"], round(best, 2)); res.append(None); continue
    pos = bi + 1
    res.append(toks[bi][1])
    if best < 1.0:
        print(f"fuzzy {best:.2f}: {r['anchor']!r} -> {' '.join(t for t, _ in toks[bi:bi+n])!r}")

scenes = []
for k, r in enumerate(rows):
    st = res[k]
    en = next((x for x in res[k + 1:] if x is not None), dur)
    scenes.append({**r, "start": st, "end": en})
json.dump(scenes, open(out, "w"), ensure_ascii=False, indent=1)
f = lambda s: "%d:%02d" % divmod(int(round(s)), 60)
for i, s in enumerate(scenes, 1):
    print(f"{i:2d} {f(s['start'])}-{f(s['end'])} {s['section']}")
