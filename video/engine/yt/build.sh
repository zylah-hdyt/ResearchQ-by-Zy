#!/usr/bin/env bash
# YT build: render frames -> master VO to -14 LUFS / TP -1 -> mux MP4.
# usage: video/engine/yt/build.sh video/<slug> [workers]
set -euo pipefail
DIR=${1:?video/<slug>}; SLUG=$(basename "$DIR"); W=${2:-4}; ROOT=$(cd "$(dirname "$0")/../../.." && pwd); OUT="$ROOT/out/$SLUG"
cd "$ROOT"; rm -rf "$OUT/frames"; mkdir -p "$OUT"
node video/engine/yt/render.js "$DIR" "$W"
VO="$DIR/assets/vo/vo.wav"
J=$(ffmpeg -hide_banner -i "$VO" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -y -hide_banner -loglevel error -i "$VO" -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" -c:a pcm_s16le "$OUT/vo_master.wav"
ffmpeg -y -hide_banner -loglevel error -framerate 30 -i "$OUT/frames/f_%05d.jpg" -i "$OUT/vo_master.wav" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 192k -shortest "$OUT/${SLUG}_final.mp4"
ffmpeg -hide_banner -i "$OUT/${SLUG}_final.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
echo "-> $OUT/${SLUG}_final.mp4"
