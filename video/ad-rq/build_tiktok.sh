#!/usr/bin/env bash
# bash video/ad-rq/build_tiktok.sh : TikTok 9:16 version. Same audio as the 16:9 ad (run build.sh first for out/ad-rq/mix_full.wav).
set -euo pipefail
cd "$(dirname "$0")/../.."; O=out/ad-rq-tiktok; FF=~/.local/ffmpeg/ffmpeg; T=39.52; mkdir -p "$O"
[ -f out/ad-rq/mix_full.wav ] || SKIP_FRAMES=1 bash video/ad-rq/build.sh
[ "${SKIP_FRAMES:-0}" = 1 ] || VERT=1 node video/ad-rq/render.js frames 4
$FF -v error -y -framerate 30 -i "$O/frames/f_%05d.jpg" -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -r 30 -t $T "$O/_v.mp4"
G=3.0; for i in 1 2 3 4; do
 $FF -v error -y -i "$O/_v.mp4" -i out/ad-rq/mix_full.wav -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=50:level=false,aresample=48000" -c:a aac -b:a 192k -t $T -movflags +faststart "$O/ad-rq-tiktok.mp4"
 I=$($FF -hide_banner -i "$O/ad-rq-tiktok.mp4" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
 python3 -c "import sys;sys.exit(0 if abs($I+14)<0.3 else 1)" && break; G=$(python3 -c "print(round($G+(-14-($I)),2))"); done
$FF -hide_banner -i "$O/ad-rq-tiktok.mp4" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2; rm -f "$O/_v.mp4"; echo "-> $O/ad-rq-tiktok.mp4"
