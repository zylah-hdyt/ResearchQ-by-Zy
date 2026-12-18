#!/usr/bin/env bash
# bash video/engine/shorts/build.sh video/<slug> [--no-sfx]  : prep -> sfx cues -> mix -> render -> encode -> loudness check
set -euo pipefail
D=$(cd "$1" && pwd); SLUG=$(basename "$D"); E=$(cd "$(dirname "$0")" && pwd); ROOT=$(cd "$E/../../.." && pwd)
T=$(node -e "console.log(require('$E/load.js')('$D').S.total)")
node "$E/prep.js" "$D"; node "$E/sfx.js" "$D"; python3 "$E/mix.py" "$D" "$T" ${2:-}
node "$E/render.js" "$D" 4
O="$ROOT/out/$SLUG"; mkdir -p "$O"
ffmpeg -v error -y -framerate 30 -i "$O/frames/f_%05d.jpg" -i "$D/assets/vo/mix.wav" \
  -filter_complex "[1:a]alimiter=limit=0.84:attack=2:release=40:level=false,apad=whole_dur=$T[a]" -map 0:v -map "[a]" \
  -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -r 30 -c:a aac -b:a 160k -ar 48000 -movflags +faststart -t "$T" "$O/$SLUG.mp4"
ffprobe -v error -show_entries stream=nb_frames -show_entries format=duration -of default=nw=1 "$O/$SLUG.mp4"
ffmpeg -hide_banner -nostats -i "$O/$SLUG.mp4" -vn -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary/,$p' | grep -E "I:|Peak:"
echo "-> $O/$SLUG.mp4"
