#!/usr/bin/env bash
# bash video/gh-repos/build.sh : VO+SFX mix -> music (ducked by the VO) -> frames -> encode -> master -14 LUFS / TP <= -1 dB
set -euo pipefail
cd "$(dirname "$0")/../.."; O=out/gh-repos; FF=~/.local/ffmpeg/ffmpeg; T=89.64; mkdir -p "$O"
python3 -I video/gh-repos/mix.py; cp "$O/mix_vo_sfx.wav" "$O/vo_master.wav"; python3 -I video/engine/ed/music.py video/gh-repos 112
$FF -v error -y -i "$O/mix_vo_sfx.wav" -i "$O/music.wav" -i video/gh-repos/assets/vo/vo.wav -filter_complex \
 "[1:a]aformat=channel_layouts=mono,aresample=48000,volume=${MUSIC_DB:--13}dB[m];[2:a]aresample=48000,aformat=channel_layouts=mono[k];[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=400[d];[0:a][d]amix=inputs=2:normalize=0:duration=first,afade=t=out:st=89.0:d=0.64" \
 -c:a pcm_s24le "$O/mix_full.wav"
[ "${SKIP_FRAMES:-0}" = 1 ] || node video/gh-repos/render.js frames 4
$FF -v error -y -framerate 30 -i "$O/frames/f_%05d.jpg" -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -r 30 -t $T "$O/_v.mp4"
G=3.0; for i in 1 2 3 4; do
 $FF -v error -y -i "$O/_v.mp4" -i "$O/mix_full.wav" -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=50:level=false,aresample=48000" -c:a aac -b:a 192k -t $T -movflags +faststart "$O/gh-repos.mp4"
 I=$($FF -hide_banner -i "$O/gh-repos.mp4" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
 python3 -c "import sys;sys.exit(0 if abs($I+14)<0.3 else 1)" && break; G=$(python3 -c "print(round($G+(-14-($I)),2))"); done
$FF -hide_banner -i "$O/gh-repos.mp4" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2; rm -f "$O/_v.mp4"; echo "-> $O/gh-repos.mp4"
