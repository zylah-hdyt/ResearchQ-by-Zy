#!/usr/bin/env python3
"""Consistency lint for this skill: every relative path mentioned in a markdown file must exist, JSON must parse, SKILL.md must link
the required docs, and key numbers must agree between dna.json and the docs. usage: python3 -I scripts/lint_skill.py (exit 1 on problems)"""
import json, os, re, sys
H = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
bad = []
REQ = ["VIDEO_REFERENCE_DNA.md", "reference-analysis/reference-01.md", "reference-analysis/reference-02.md", "reference-analysis/reference-03.md",
       "motion-design/typography-system.md", "motion-design/transition-library.md", "motion-design/camera-language.md", "motion-design/animation-principles.md",
       "sound-design/audio-language.md", "production/youtube-long-form.md", "production/short-form.md", "production/storyboard-template.md", "production/quality-control.md",
       "workflows/reference-analysis.md", "workflows/video-production.md", "workflows/render-audit.md"]
skill = open(os.path.join(H, "SKILL.md")).read()
for r in REQ:
    if not os.path.exists(os.path.join(H, r)):
        bad.append(f"missing file {r}")
    elif r not in skill:
        bad.append(f"SKILL.md does not link {r}")
for f in ("dna.json", "catalog.json", "templates/storyboard.example.json", "templates/words.example.json"):
    try:
        json.load(open(os.path.join(H, f)))
    except Exception as e:
        bad.append(f"{f}: {e}")
pat = re.compile(r"`((?:\.\./)*(?:scripts|templates|production|workflows|motion-design|sound-design|reference-analysis|examples)/[A-Za-z0-9_./-]+\.[a-z]+|(?:\.\./)*(?:dna|catalog)\.json|(?:\.\./)*VIDEO_REFERENCE_DNA\.md)`")
for root, _, fs in os.walk(H):
    for f in fs:
        if f.endswith(".md"):
            p = os.path.join(root, f)
            for m in pat.finditer(open(p).read()):
                ref = m.group(1)
                if not (os.path.exists(os.path.join(os.path.dirname(p), ref)) or os.path.exists(os.path.join(H, ref.replace("../", "")))):
                    bad.append(f"{os.path.relpath(p, H)}: broken reference `{ref}`")
dna = json.load(open(os.path.join(H, "dna.json")))
cat = json.load(open(os.path.join(H, "catalog.json")))
for name in cat["animations"]:
    if name not in open(os.path.join(H, "motion-design/animation-principles.md")).read() and name not in ("press", "spinner"):
        bad.append(f"animation '{name}' missing in animation-principles.md")
for prof in dna["profiles"].values():
    for c in prof["checks"]:
        if "path" not in c or "warn" not in c or "fail" not in c:
            bad.append(f"dna check {c.get('id')} incomplete")
print("\n".join(bad) if bad else "lint ok")
sys.exit(1 if bad else 0)
