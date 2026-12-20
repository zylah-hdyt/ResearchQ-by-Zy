#!/usr/bin/env python3
"""SFX planner: visual events -> cue sheet that follows the reference sound language (dna.json "sfx_planner").

usage: python3 -I plan_sfx.py events.json --duration 31 [--out-dir DIR] [--lead-ms 40]
events.json = [{"t": 3.2, "kind": "ui_click"|"type_tick"|"reveal"|"whoosh"|"thud"|"pop"|"cut", "label": "...", "big": false, "change": 0}, ...]

Rules applied (all from the 3 references, see sound-design/audio-language.md):
  * hard cuts are SILENT unless flagged big or change >= 100; then they get a low thud
  * each cue is placed `lead` (25-125 ms, default 40) BEFORE its visual event
  * density cap 0.4 cues/s over the whole video, minimum gap 0.5 s between cues; when over the cap the lowest-priority cues are dropped
Outputs (in --out-dir): cue_sheet.json (all details), sfx_events.json (engine format {t,n,g}), cue_sheet.csv, cue_sheet.md
"""
import argparse, csv, json, os

HERE = os.path.dirname(os.path.abspath(__file__))
ENGINE = {"ui_click": "click", "type_tick": "keys", "reveal": "shimmer", "whoosh": "whoosh", "thud": "thump", "pop": "pop"}


def plan(events, duration, dna, lead=None):
    cfg = dna["sfx_planner"]
    lead_s = (lead if lead is not None else cfg["lead_s"])
    lo, hi = cfg["lead_range_ms"]
    lead_s = min(max(lead_s, lo / 1000), hi / 1000)
    cand, silent = [], []
    for e in events:
        k = e["kind"]
        if k == "cut" or k == "hard_cut":
            if e.get("big") or float(e.get("change", 0)) >= cfg["big_change_threshold"]:
                k = "thud"
            else:
                silent.append(e)
                continue
        if k not in cfg["kinds"] or cfg["kinds"][k]["gain_db"] is None:
            silent.append(e)
            continue
        info = cfg["kinds"][k]
        cand.append(dict(src_t=e["t"], kind=k, label=e.get("label", ""), priority=info["priority"], gain=e.get("gain", info["gain_db"]), band=info["band"]))
    cap = max(1, int(cfg["max_cues_per_s"] * duration))
    chosen, dropped = [], []
    for c in sorted(cand, key=lambda c: (-c["priority"], c["src_t"])):
        if len(chosen) >= cap or any(abs(c["src_t"] - o["src_t"]) < cfg["min_gap_s"] for o in chosen):
            dropped.append(c)
        else:
            chosen.append(c)
    chosen.sort(key=lambda c: c["src_t"])
    cues = [dict(t=round(max(0.0, c["src_t"] - lead_s), 3), n=ENGINE[c["kind"]], g=c["gain"], kind=c["kind"], band=c["band"], label=c["label"],
                 visual_t=c["src_t"], lead_ms=int(round(lead_s * 1000))) for c in chosen]
    return cues, dropped, silent, cap


def write(out, cues, dropped, silent, cap, duration):
    os.makedirs(out, exist_ok=True)
    json.dump(dict(cues=cues, dropped=[dict(t=d["src_t"], kind=d["kind"], label=d["label"]) for d in dropped], silent_events=len(silent),
                   density=round(len(cues) / duration, 2), cap=cap), open(os.path.join(out, "cue_sheet.json"), "w"), indent=1)
    json.dump([dict(t=c["t"], n=c["n"], g=c["g"]) for c in cues], open(os.path.join(out, "sfx_events.json"), "w"))
    with open(os.path.join(out, "cue_sheet.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["time_s", "visual_s", "lead_ms", "kind", "engine_name", "band", "gain_db", "label"])
        for c in cues:
            w.writerow([c["t"], c["visual_t"], c["lead_ms"], c["kind"], c["n"], c["band"], c["g"], c["label"]])
    md = ["# SFX cue sheet", "", f"{len(cues)} cues in {duration:.1f} s = {len(cues)/duration:.2f}/s (cap {cap}); {len(silent)} events left silent (hard cuts, unknown kinds); {len(dropped)} dropped by the density cap.", "",
          "| cue at | visual at | lead | kind | band | gain | label |", "|---|---|---|---|---|---|---|"]
    md += [f"| {c['t']:.3f} | {c['visual_t']:.3f} | {c['lead_ms']} ms | {c['kind']} ({c['n']}) | {c['band']} | {c['g']} dB | {c['label']} |" for c in cues]
    if dropped:
        md += ["", "Dropped: " + ", ".join(f"{d['kind']}@{d['src_t']}" for d in dropped)]
    open(os.path.join(out, "cue_sheet.md"), "w").write("\n".join(md) + "\n")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("events")
    ap.add_argument("--duration", type=float, required=True)
    ap.add_argument("--out-dir", default=".")
    ap.add_argument("--lead-ms", type=float)
    ap.add_argument("--dna", default=os.path.join(HERE, "..", "dna.json"))
    a = ap.parse_args()
    dna = json.load(open(a.dna))
    cues, dropped, silent, cap = plan(json.load(open(a.events)), a.duration, dna, a.lead_ms / 1000 if a.lead_ms else None)
    write(a.out_dir, cues, dropped, silent, cap, a.duration)
    print(f"{len(cues)} cues ({len(cues)/a.duration:.2f}/s, cap {cap}), {len(silent)} silent, {len(dropped)} dropped -> {a.out_dir}")
