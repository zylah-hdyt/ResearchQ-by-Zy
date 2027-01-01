#!/usr/bin/env python3
"""Check a render against the ResearchQ production standard (dna.json). Exit code 1 if any FAIL.

usage:
  python3 -I check_standard.py <video.mp4> --profile short|short_flow|short_node|short_rq|long|auto [--words words.json] [--footage footage.json]
                               [--report report.json] [--md out.md] [--dna ../dna.json]

--profile auto: short if duration <= 90 s, else long.
--footage: the project's footage.json ([{name, pexels|url, start, dur}, ...]); enforces the "no repeated footage in
           videos over 5 minutes" rule (duration is taken from the video).
--words:   output of whisper_words.py --format objects (enables the non-voice cue checks; without it they are SKIPPED, not passed).
The report is analyze_media.py's JSON (reuse a saved one with --report to skip measuring).
"""
import argparse, json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))


def get(d, path):
    for k in path.split("."):
        if not isinstance(d, dict) or k not in d:
            return None
        d = d[k]
    return d


def outside(v, rng):
    lo, hi = rng
    return (lo is not None and v < lo) or (hi is not None and v > hi)


def footage_reuse(path, duration, limit):
    if duration <= limit:
        return None
    items = json.load(open(path))
    seen, issues = {}, []
    for it in items:
        key = str(it.get("pexels") or it.get("url") or it.get("src") or it.get("name"))
        a, b = float(it.get("start", 0)), float(it.get("start", 0)) + float(it.get("dur", 0))
        for (pa, pb, pn) in seen.get(key, []):
            issues.append(f"source {key}: '{it.get('name')}' [{a:g}-{b:g}s] repeats '{pn}' [{pa:g}-{pb:g}s]")
        seen.setdefault(key, []).append((a, b, it.get("name")))
    return issues


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--profile", default="auto", choices=["short", "short_flow", "short_node", "short_rq", "long", "auto"])
    ap.add_argument("--words")
    ap.add_argument("--footage")
    ap.add_argument("--report")
    ap.add_argument("--md")
    ap.add_argument("--silent-ok", action="store_true", help="the render is deliberately video-only (preview): a missing audio track is not a failure")
    ap.add_argument("--reference", action="store_true", help="the file is a third-party/Instagram re-encode: do not judge true peak")
    ap.add_argument("--dna", default=os.path.join(HERE, "..", "dna.json"))
    a = ap.parse_args()
    dna = json.load(open(a.dna))
    if a.report:
        rep = json.load(open(a.report))
    else:
        out = "/tmp/_rq_check_report.json"
        cmd = [sys.executable, "-I", os.path.join(HERE, "analyze_media.py"), a.video, "--no-palette", "--out", out]
        if a.words:
            cmd += ["--words", a.words]
        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode:
            sys.exit(r.stderr)
        rep = json.load(open(out))
    dur = rep["probe"]["duration"]
    prof = a.profile if a.profile != "auto" else ("short" if dur <= dna["profiles"]["short"]["max_duration_s"] else "long")
    rows, fails, warns = [], 0, 0
    for c in dna["profiles"][prof]["checks"]:
        v = get(rep, c["path"])
        if a.reference and c["id"] == "audio.true_peak":
            v = None
        if v is None:
            rows.append((c["id"], "SKIP", "n/a", c.get("needs") and f"needs --{c['needs']}" or "not measured", c["why"]))
            continue
        st = "PASS"
        if outside(v, c["fail"]):
            st = "FAIL"
            fails += 1
        elif outside(v, c["warn"]):
            st = "WARN"
            warns += 1
        band = f"{'-' if c['warn'][0] is None else c['warn'][0]}..{'-' if c['warn'][1] is None else c['warn'][1]}"
        rows.append((c["id"], st, f"{v}{c['unit'] and ' ' + c['unit']}", f"ok {band}", c["why"]))
    if not rep["probe"]["has_audio"] and not a.silent_ok:
        fails += 1
        rows.append(("audio.present", "FAIL", "no audio track", "", "final renders carry the mastered mix; use --silent-ok for previews"))
    if a.footage:
        iss = footage_reuse(a.footage, dur, dna["rules"]["footage_reuse_min_duration_s"])
        if iss is None:
            rows.append(("footage.no_reuse", "PASS", f"{dur:.0f} s <= 300 s", "rule applies above 300 s", dna["rules"]["footage_reuse_text"]))
        elif iss:
            fails += len(iss)
            for i in iss:
                rows.append(("footage.no_reuse", "FAIL", i, "", "same source twice in a video > 5 min"))
        else:
            rows.append(("footage.no_reuse", "PASS", "no repeated source", "", dna["rules"]["footage_reuse_text"]))
    w = max(len(r[0]) for r in rows)
    lines = [f"# Standard check: {rep['file']}  (profile {prof}, {dur:.1f} s)", ""]
    lines += ["| check | status | measured | band | why |", "|---|---|---|---|---|"]
    for r in rows:
        lines.append(f"| {r[0]} | {r[1]} | {r[2]} | {r[3]} | {r[4]} |")
    lines += ["", f"**{fails} FAIL, {warns} WARN**, {sum(1 for r in rows if r[1]=='PASS')} pass, {sum(1 for r in rows if r[1]=='SKIP')} skipped.",
              "Cut detector accuracy: recall ~93 %, precision ~84 % on the references; cuts/min is +-15 %.",
              "Audio was measured, not listened to. Visual items in production/quality-control.md still need a human look."]
    txt = "\n".join(lines)
    print(f"{'check':<{w}}  status  measured -> band")
    for r in rows:
        print(f"{r[0]:<{w}}  {r[1]:<6}  {r[2]}  ({r[3]})")
    print(f"\n{fails} FAIL, {warns} WARN  [profile {prof}]")
    if a.md:
        open(a.md, "w").write(txt + "\n")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
