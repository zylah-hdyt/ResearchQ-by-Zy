#!/usr/bin/env bash
# Build the installable zip. usage: bash scripts/package.sh [out.zip]   (default: <repo>/out/skill/ResearchQ-Video-Intelligence.zip)
# Syncs the full analysis doc and the demo project into the skill, runs the selftest, then zips with the folder name `researchq-video-intelligence/`.
set -euo pipefail
H=$(cd "$(dirname "$0")/.." && pwd); REPO=$(cd "$H/../../.." && pwd); OUT=${1:-$REPO/out/skill/ResearchQ-Video-Intelligence.zip}
if [ -f "$REPO/video/references/reverse-engineering-3-refs.md" ]; then
  { echo '<!-- Snapshot of video/references/reverse-engineering-3-refs.md (synced by scripts/package.sh). Edit the original, not this copy. -->'; cat "$REPO/video/references/reverse-engineering-3-refs.md"; } > "$H/reference-analysis/protocol-A-K.md"; fi
if [ -d "$REPO/video/dna-demo" ]; then mkdir -p "$H/examples/dna-demo"; cp "$REPO/video/dna-demo/spec.js" "$REPO/video/dna-demo/vo_phr.js" "$H/examples/dna-demo/"; fi
python3 -I "$H/scripts/lint_skill.py"
bash "$H/scripts/selftest.sh"
mkdir -p "$(dirname "$OUT")"; rm -f "$OUT"; cd "$(dirname "$H")"
find "$(basename "$H")" -name '__pycache__' -prune -o -type f -print | zip -q "$OUT" -@
echo "zip: $OUT ($(du -h "$OUT" | cut -f1)); install: claude.ai > Customize > Skills > upload, or unzip into <project>/.claude/skills/"
