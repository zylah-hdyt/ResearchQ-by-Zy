#!/usr/bin/env python3
"""Plan hard-cut times from the VO word timings so shot lengths land in the profile band.

usage: python3 -I cuts_from_vo.py words.json --profile short|long [--total 31] [--fps 30] [--out cuts.json] [--dna ../dna.json]
words.json: whisper_words.py output (pairs or objects). Output: {"cuts":[t,...], "shots":[len,...], "report":{...}}

Convention (NOT a measured property of the references, see dna.json cut_planner.evidence): a cut is placed 2 frames BEFORE a word start,
preferring starts after a pause (>= phrase_gap) or after .,!?;: so no cut slices a spoken word. Shot targets come from the profile.
"""
import argparse, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))


def load_words(p):
    out = []
    for w in json.load(open(p)):
        out.append(dict(w=w[0], s=w[1], e=w[2]) if isinstance(w, list) else dict(w=w["w"], s=w["start"], e=w["end"]))
    return out


def plan(words, profile, total, fps, dna):
    cfg = dna["cut_planner"][profile]
    gap = dna["cut_planner"]["phrase_gap_s"]
    lo, hi = cfg["target_shot_s"]
    mid = (lo + hi) / 2
    cands = []
    for i, w in enumerate(words):
        prev = words[i - 1] if i else None
        score = 0.0
        if prev:
            if w["s"] - prev["e"] >= gap:
                score += 1.0
            if prev["w"].rstrip()[-1:] in ".,!?;:":
                score += 1.5
        cands.append((w["s"], score))
    cuts, last = [], 0.0
    while total - last > 2 * cfg["min_shot_s"]:
        win = [(s, sc) for s, sc in cands if last + cfg["min_shot_s"] <= s - 2 / fps <= last + cfg["max_shot_s"]]
        if win:
            s, _ = max(win, key=lambda c: (c[1] - abs((c[0] - last) - mid) / 0.5, -c[0]))
            t = s - 2 / fps
        else:
            t = last + cfg["max_shot_s"]  # silence or no word start in range: forced
        t = round(t * fps) / fps
        if total - t < cfg["min_shot_s"]:
            break
        cuts.append(round(t, 3))
        last = t
    edges = [0.0] + cuts + [total]
    shots = [round(edges[i + 1] - edges[i], 3) for i in range(len(edges) - 1)]
    inside = sum(1 for c in cuts if any(w["s"] + 0.12 < c < w["e"] - 0.12 for w in words))
    rep = dict(profile=profile, cuts=len(cuts), cuts_per_min=round(len(cuts) / (total / 60), 1), shot_median=sorted(shots)[len(shots) // 2],
               shot_max=max(shots), shot_min=min(shots), cuts_inside_a_word=inside)
    return cuts, shots, rep


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("words")
    ap.add_argument("--profile", required=True, choices=["short", "short_flow", "long"])
    ap.add_argument("--total", type=float)
    ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--out")
    ap.add_argument("--dna", default=os.path.join(HERE, "..", "dna.json"))
    a = ap.parse_args()
    words = load_words(a.words)
    total = a.total or round(words[-1]["e"] + 0.8, 2)
    cuts, shots, rep = plan(words, a.profile, total, a.fps, json.load(open(a.dna)))
    res = dict(cuts=cuts, shots=shots, report=rep)
    if a.out:
        json.dump(res, open(a.out, "w"), indent=1)
    print(json.dumps(rep))
    print("cuts:", " ".join(f"{c:.2f}" for c in cuts))
