#!/usr/bin/env python3
"""Storyboard system: one JSON file -> validated storyboard, shot list, animation spec, transition spec, SFX cue sheet,
Remotion props, After Effects markers and an executable spec.js skeleton for the clean engine.

usage:
  python3 -I storyboard.py validate storyboard.json
  python3 -I storyboard.py build    storyboard.json --out-dir DIR

storyboard.json (see ../templates/storyboard.example.json for a complete example):
{ "meta": {"title","profile":"short|long","fps":30,"total_s":12.6,"aspect":"9:16","language":"en","vo":"words.json"},
  "shots": [ {"id":1,"t0":0,"t1":2.2,"beat":"VO line","visual":"what is on screen","hero":"the one big thing",
              "camera":{"move":"push|static|follow","from":1.0,"to":1.08,"ease":"inOut3"},
              "transition_in":{"type":"cut|buildcut|mosaic|flash|gradwipe|slide|matchcut","frames":0},
              "animations":[{"type":"pullout|iconhead|...","t":0.1,"dur":0.5,"ease":"out4","params":{...},"note":""}],
              "sfx":[{"t":0.1,"kind":"whoosh"}], "assets":[{"id":"clip-12","source":"pexels:1192118|url|own","start":0,"dur":3}],
              "hold": false} ] }
Rules checked against dna.json + catalog.json. Errors stop the build; warnings are listed in storyboard.md.
"""
import argparse, csv, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import plan_sfx  # noqa: E402

ROOT = os.path.join(HERE, "..")
DNA = json.load(open(os.path.join(ROOT, "dna.json")))
CAT = json.load(open(os.path.join(ROOT, "catalog.json")))
FX = {"mosaic", "flash", "gradwipe"}  # become SPEC.fx in the clean engine


def validate(sb):
    err, warn = [], []
    m, shots = sb.get("meta", {}), sb.get("shots", [])
    prof = m.get("profile")
    if prof not in ("short", "short_flow", "long"):
        err.append("meta.profile must be short, short_flow or long")
        return err, warn
    fps, total = m.get("fps", 30), m.get("total_s")
    if not total:
        err.append("meta.total_s missing")
        return err, warn
    if (prof in ("short", "short_flow") and total > DNA["profiles"]["short"]["max_duration_s"]) or (prof == "long" and total < DNA["profiles"]["long"]["min_duration_s"]):
        warn.append(f"duration {total}s does not fit profile {prof}")
    if not shots:
        err.append("no shots")
        return err, warn
    cp = DNA["cut_planner"][prof]
    prev = 0.0
    for s in shots:
        i = s.get("id")
        if abs(s["t0"] - prev) > 1.5 / fps:
            err.append(f"shot {i}: starts at {s['t0']} but the previous shot ended at {prev} (gap/overlap)")
        prev = s["t1"]
        L = s["t1"] - s["t0"]
        if L < cp["min_shot_s"] and not s.get("flash"):
            warn.append(f"shot {i}: {L:.2f}s shorter than min {cp['min_shot_s']}s")
        if L > cp["max_shot_s"] and not s.get("hold"):
            warn.append(f"shot {i}: {L:.2f}s longer than max {cp['max_shot_s']}s (set hold:true for a CTA/end hold)")
        if not s.get("beat"):
            warn.append(f"shot {i}: no VO beat text")
        if not s.get("hero"):
            warn.append(f"shot {i}: no hero element named (one hero at a time)")
        tr = s.get("transition_in", {"type": "cut"})["type"]
        t = CAT["transitions"].get(tr)
        if not t:
            err.append(f"shot {i}: unknown transition '{tr}'")
        elif t["name"].startswith("NOT USED"):
            err.append(f"shot {i}: transition '{tr}' is not part of this language ({t['ref']})")
        elif t.get("lang") == "flow" and prof != "short_flow":
            err.append(f"shot {i}: transition '{tr}' belongs to the flow language (profile short_flow), do not mix")
        for a in s.get("animations", []):
            if a["type"] not in CAT["animations"] and a["type"] not in ("head", "tag", "num", "checks", "chat", "picker", "video", "burst", "mascot", "btn", "cursor"):
                err.append(f"shot {i}: unknown animation '{a['type']}'")
            if a.get("ease") and a["ease"] not in CAT["easings"]:
                err.append(f"shot {i}: unknown ease '{a['ease']}'")
            if not (s["t0"] - 1e-6 <= a["t"] <= s["t1"] + 1e-6):
                err.append(f"shot {i}: animation {a['type']} at {a['t']} is outside the shot")
        cam = s.get("camera", {})
        moves = [a for a in s.get("animations", [])]
        if L > 1.0 and not s.get("hold") and not moves and cam.get("move", "static") == "static":
            warn.append(f"shot {i}: {L:.1f}s with no animation and a static camera (references: motion about every 1 s; UI shots get a push-in)")
        if cam.get("move") == "push" and not (1.05 <= cam.get("to", 1) / max(cam.get("from", 1), 1e-6) <= 1.3):
            warn.append(f"shot {i}: push ratio outside the observed 1.08-1.25 range")
        for c in s.get("sfx", []):
            if c["kind"] not in DNA["sfx_planner"]["kinds"]:
                err.append(f"shot {i}: unknown sfx kind '{c['kind']}'")
    if abs(prev - total) > 2 / fps:
        warn.append(f"last shot ends at {prev} but total_s is {total}")
    fx_n = sum(1 for s in shots if s.get("transition_in", {}).get("type") not in (None, "cut", "matchcut"))
    if prof != "short_flow" and fx_n > total / 10 + 1:
        warn.append(f"{fx_n} special transitions in {total}s: standard allows at most one per ~10 s")
    if total > DNA["rules"]["footage_reuse_min_duration_s"]:
        seen = {}
        for s in shots:
            for a in s.get("assets", []):
                key = a.get("source")
                if key in seen:
                    err.append(f"shot {s['id']}: source '{key}' already used in shot {seen[key]} (no reused footage in videos > 5 min)")
                seen[key] = s["id"]
    return err, warn


def sfx_events(sb):
    ev = []
    for s in sb["shots"]:
        tr = s.get("transition_in", {"type": "cut"})
        if tr["type"] in ("mosaic", "gradwipe", "slide"):
            ev.append(dict(t=tr.get("at", s["t0"]), kind="reveal" if tr["type"] == "mosaic" else "whoosh", label=f"shot {s['id']} in ({tr['type']})"))
        elif s["t0"] > 0:
            ev.append(dict(t=s["t0"], kind="cut", change=tr.get("change", 0), big=tr.get("big", False), label=f"shot {s['id']} in ({tr['type']})"))
        for c in s.get("sfx", []):
            ev.append(dict(t=c["t"], kind=c["kind"], label=c.get("label", f"shot {s['id']}")))
    return ev


def build(sb, out):
    os.makedirs(out, exist_ok=True)
    m, shots = sb["meta"], sb["shots"]
    err, warn = validate(sb)
    fps = m.get("fps", 30)
    # storyboard.md
    md = [f"# Storyboard: {m.get('title','')}", "", f"Profile **{m['profile']}**, {m['total_s']} s, {fps} fps, {m.get('aspect','')}. {len(shots)} shots.", ""]
    if warn:
        md += ["## Warnings", ""] + [f"- {w}" for w in warn] + [""]
    md += ["## Shots", "", "| # | time | len | VO beat | hero | camera | transition in | animations |", "|---|---|---|---|---|---|---|---|"]
    for s in shots:
        c = s.get("camera", {})
        cam = f"{c.get('move','static')} {c.get('from','')}->{c.get('to','')}" if c.get("move", "static") != "static" else "static"
        an = ", ".join(f"{a['type']}@{a['t']}" for a in s.get("animations", []))
        md.append(f"| {s['id']} | {s['t0']:.2f}-{s['t1']:.2f} | {s['t1']-s['t0']:.2f} | {s.get('beat','')} | {s.get('hero','')} | {cam} | {s.get('transition_in',{}).get('type','cut')} | {an} |")
    for s in shots:
        md += ["", f"### Shot {s['id']}  ({s['t0']:.2f}-{s['t1']:.2f} s)", f"- VO: {s.get('beat','')}", f"- On screen: {s.get('visual','')}", f"- Hero: {s.get('hero','')}",
               f"- Assets: {', '.join(a['id'] + ' (' + a['source'] + ')' for a in s.get('assets', [])) or 'none'}"]
        if s.get("notes"):
            md.append(f"- Notes: {s['notes']}")
    open(os.path.join(out, "storyboard.md"), "w").write("\n".join(md) + "\n")
    # shotlist.csv
    with open(os.path.join(out, "shotlist.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["id", "t0", "t1", "frames", "beat", "hero", "camera", "transition_in", "assets"])
        for s in shots:
            c = s.get("camera", {})
            w.writerow([s["id"], s["t0"], s["t1"], round((s["t1"] - s["t0"]) * fps), s.get("beat", ""), s.get("hero", ""),
                        f"{c.get('move','static')} {c.get('from','')}->{c.get('to','')}", s.get("transition_in", {}).get("type", "cut"), ";".join(a["id"] for a in s.get("assets", []))])
    # animation_spec.md
    am = ["# Animation specification", "", "Durations/eases are the catalog defaults unless the shot overrides them. Evidence tags: catalog.json.", "",
          "| shot | at (s) | frame | type | dur | ease | params | After Effects recipe | Remotion | engine element |", "|---|---|---|---|---|---|---|---|---|---|"]
    for s in shots:
        for a in s.get("animations", []):
            d = CAT["animations"].get(a["type"], {})
            dur = a.get("dur", (d.get("dur_s") or [None])[0])
            am.append(f"| {s['id']} | {a['t']} | {round(a['t']*fps)} | {a['type']} | {dur if dur is not None else '-'} | {a.get('ease', d.get('ease','out3'))} | {json.dumps(a.get('params',{}))} | {d.get('ae','-')} | {d.get('remotion','-')} | {d.get('engine', a['type'])} |")
    used = sorted({a.get("ease", CAT["animations"].get(a["type"], {}).get("ease", "out3")) for s in shots for a in s.get("animations", [])} | {"out3"})
    am += ["", "## Easings used", ""] + [f"- **{e}**: `{CAT['easings'][e]['css']}`  ({CAT['easings'][e]['fn']}). {CAT['easings'][e]['use']}" for e in used if e in CAT["easings"]]
    open(os.path.join(out, "animation_spec.md"), "w").write("\n".join(am) + "\n")
    # transition_spec.md
    tm = ["# Transition specification", "", "| into shot | at (s) | frame | type | frames | how | evidence |", "|---|---|---|---|---|---|---|"]
    for s in shots:
        tr = s.get("transition_in", {"type": "cut"})
        c = CAT["transitions"].get(tr["type"], {})
        tm.append(f"| {s['id']} | {s['t0']} | {round(s['t0']*fps)} | {tr['type']} | {tr.get('frames', c.get('frames',0))} | {c.get('how', c.get('name',''))} | {c.get('ref','')} [{c.get('tag','')}] |")
    open(os.path.join(out, "transition_spec.md"), "w").write("\n".join(tm) + "\n")
    # SFX cue sheet
    ev = sfx_events(sb)
    cues, dropped, silent, cap = plan_sfx.plan(ev, m["total_s"], DNA)
    plan_sfx.write(out, cues, dropped, silent, cap, m["total_s"])
    # remotion props + AE markers
    json.dump(dict(fps=fps, durationInFrames=round(m["total_s"] * fps), shots=[dict(id=s["id"], from_=round(s["t0"] * fps), durationInFrames=round((s["t1"] - s["t0"]) * fps),
              camera=s.get("camera", {}), transition=s.get("transition_in", {"type": "cut"}), animations=s.get("animations", []), hero=s.get("hero", "")) for s in shots],
              sfx=[dict(frame=round(c["t"] * fps), kind=c["kind"], gain=c["g"]) for c in cues]), open(os.path.join(out, "remotion_props.json"), "w"), indent=1)
    with open(os.path.join(out, "ae_markers.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["time_s", "frame", "marker", "comment"])
        for s in shots:
            w.writerow([s["t0"], round(s["t0"] * fps), f"shot {s['id']}", f"{s.get('hero','')} / {s.get('transition_in',{}).get('type','cut')}"])
            for a in s.get("animations", []):
                w.writerow([a["t"], round(a["t"] * fps), f"{a['type']}", a.get("note", "")])
        for c in cues:
            w.writerow([c["t"], round(c["t"] * fps), f"sfx {c['kind']}", c["label"]])
    # spec.js skeleton for video/engine/clean
    sc = []
    for s in shots:
        els = []
        if s.get("text"):
            els.append(dict(type="head", text=s["text"], at=round(s["t0"] + 0.1, 2), y=s.get("text_y", 330), size=s.get("text_size", 120)))
        for a in s.get("animations", []):
            if a["type"] in FX:
                continue
            el = dict(type=a["type"], at=a["t"])
            if a.get("dur") is not None:
                el["dur"] = a["dur"]
            el.update(a.get("params", {}))
            els.append(el)
        c = s.get("camera", {})
        scene = dict(start=s["t0"], end=s["t1"], tr="cut", els=els)
        if c.get("move") in ("push", "follow"):
            scene["cam"] = [[s["t0"], c.get("from", 1), 0], [s["t1"], c.get("to", 1.08), c.get("dy", 0)]]
        sc.append(scene)
    fx = [dict(type=s["transition_in"]["type"], **{"at": s["t0"], **{k: v for k, v in s["transition_in"].items() if k not in ("type", "change", "big")}})
          for s in shots if s.get("transition_in", {}).get("type") in FX]
    for s in shots:
        for a in s.get("animations", []):
            if a["type"] in FX:
                fx.append(dict(type=a["type"], at=a["t"], **a.get("params", {})))
    js = ("// GENERATED by storyboard.py from storyboard.json: edit the storyboard, not this file. Copy next to vo_phr.js and fill the TODO texts.\n"
          "(function(){\nconst S=" + json.dumps(sc, indent=1) + ";\nwindow.SPEC={fps:" + str(fps) + ",total:" + str(m["total_s"]) +
          ",watermark:" + json.dumps(m.get("watermark", "@researchq.id")) + ",scenes:S,en:[],fx:" + json.dumps(fx) + "};\n})();\n")
    open(os.path.join(out, "spec_skeleton.js"), "w").write(js)
    return err, warn


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["validate", "build"])
    ap.add_argument("storyboard")
    ap.add_argument("--out-dir", default=".")
    a = ap.parse_args()
    sb = json.load(open(a.storyboard))
    if a.cmd == "validate":
        err, warn = validate(sb)
    else:
        err, warn = build(sb, a.out_dir)
    for e in err:
        print("ERROR  ", e)
    for w in warn:
        print("WARN   ", w)
    print(f"{len(err)} errors, {len(warn)} warnings" + (f"; wrote {a.out_dir}" if a.cmd == "build" and not err else ""))
    sys.exit(1 if err else 0)
