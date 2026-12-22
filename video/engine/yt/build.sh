#!/usr/bin/env bash
# YT build: render frames -> master VO to -14 LUFS / TP -1 -> mux MP4.
# usage: video/engine/yt/build.sh video/<slug> [workers]
set -euo pipefail
DIR=${1:?video/<slug>}; SLUG=$(basename "$DIR"); W=${2:-4}; ROOT=$(cd "$(dirname "$0")/../../.." && pwd); OUT="$ROOT/out/$SLUG"
cd "$ROOT"; rm -rf "$OUT/frames"; mkdir -p "$OUT"
node video/engine/yt/render.js "$DIR" "$W"
VO="$DIR/assets/vo/vo.wav"
# master: gentle compression, gain, true-peak limiter (192k oversampled); gain corrected once from measurement
LU(){ ffmpeg -hide_banner -i "$1" -af ebur128 -f null - 2>&1 | grep -E "^ +I:" | tail -1 | awk '{print $2}'; }
CH(){ echo "acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120,volume=${1}dB,aresample=192000,alimiter=limit=0.83:attack=3:release=60:level=false,aresample=48000"; }
G=$(python3 -c "print(round(-14-($(LU "$VO"))+5.5,2))")
ffmpeg -y -hide_banner -loglevel error -i "$VO" -af "$(CH $G)" -c:a pcm_s16le "$OUT/vo_master.wav"
G=$(python3 -c "print(round($G+(-14-($(LU "$OUT/vo_master.wav")))*1.4,2))")
ffmpeg -y -hide_banner -loglevel error -i "$VO" -af "$(CH $G)" -c:a pcm_s16le "$OUT/vo_master.wav"
ffmpeg -y -hide_banner -loglevel error -framerate 30 -i "$OUT/frames/f_%05d.jpg" -i "$OUT/vo_master.wav" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 192k -shortest "$OUT/${SLUG}_final.mp4"
ffmpeg -hide_banner -i "$OUT/${SLUG}_final.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
echo "-> $OUT/${SLUG}_final.mp4"
