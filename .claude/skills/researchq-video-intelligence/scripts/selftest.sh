#!/usr/bin/env bash
# Self-test of the skill tooling: validates the example storyboard, builds the document set, plans cuts and SFX, and runs the
# analyzer + checker on a synthetic video. Exit 0 = ready to use. usage: bash scripts/selftest.sh
set -euo pipefail
H=$(cd "$(dirname "$0")/.." && pwd); T=$(mktemp -d); P="python3 -I"; FF=~/.local/ffmpeg/ffmpeg; [ -x "$FF" ] || FF=ffmpeg
ok(){ echo "  ok   $1"; }; bad(){ echo "  FAIL $1"; exit 1; }
echo "selftest in $T"
$P "$H/scripts/storyboard.py" validate "$H/templates/storyboard.example.json" >/dev/null && ok "storyboard validate" || bad "storyboard validate"
$P "$H/scripts/storyboard.py" build "$H/templates/storyboard.example.json" --out-dir "$T/plan" >/dev/null
for f in storyboard.md shotlist.csv animation_spec.md transition_spec.md cue_sheet.md cue_sheet.csv sfx_events.json remotion_props.json ae_markers.csv spec_skeleton.js; do [ -s "$T/plan/$f" ] || bad "missing $f"; done; ok "storyboard build (10 files)"
node -e "global.window=global;require('$T/plan/spec_skeleton.js');if(!window.SPEC.scenes.length)process.exit(1)" && ok "spec_skeleton.js parses" || bad "spec_skeleton.js"
$P "$H/scripts/cuts_from_vo.py" "$H/templates/words.example.json" --profile short --total 12.6 --out "$T/cuts.json" >/dev/null && ok "cuts_from_vo" || bad "cuts_from_vo"
echo '[{"t":1,"kind":"ui_click"},{"t":3,"kind":"cut"},{"t":5,"kind":"whoosh"}]' > "$T/ev.json"
$P "$H/scripts/plan_sfx.py" "$T/ev.json" --duration 10 --out-dir "$T/sfx" >/dev/null && ok "plan_sfx" || bad "plan_sfx"
$FF -v error -y -f lavfi -i "testsrc2=size=540x960:rate=30:duration=6" -f lavfi -i "sine=frequency=300:duration=6" -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest "$T/t.mp4"
$P "$H/scripts/analyze_media.py" "$T/t.mp4" --no-palette --out "$T/r.json" >/dev/null && ok "analyze_media" || bad "analyze_media"
set +e; $P "$H/scripts/check_standard.py" "$T/t.mp4" --profile short --report "$T/r.json" >/dev/null; rc=$?; set -e
[ $rc -le 1 ] && ok "check_standard runs (exit $rc; a synthetic clip is allowed to fail the bands)" || bad "check_standard crashed"
$P -c "import json;[json.load(open('$H/'+f)) for f in ('dna.json','catalog.json','templates/storyboard.example.json','templates/words.example.json')]" && ok "json files parse" || bad "json"
node --check "$H/templates/primitives.js" && ok "primitives.js syntax" || bad "primitives.js"
echo "selftest passed"
