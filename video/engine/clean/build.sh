#!/usr/bin/env bash
# bash video/engine/clean/build.sh video/<slug> : sfx cues (user pack) -> mix -> frames -> encode -> master -14 LUFS / TP <= -1
set -euo pipefail
D=$(cd "$1" && pwd); SLUG=$(basename "$D"); E=$(cd "$(dirname "$0")" && pwd); ROOT=$(cd "$E/../../.." && pwd); O="$ROOT/out/$SLUG"; mkdir -p "$O"
FF=~/.local/ffmpeg/ffmpeg; [ -x "$FF" ] || FF=ffmpeg
T=$(node -e "console.log(require('$E/../shorts/load.js')('$D').S.total)")
node "$E/render.js" "$D" sfx; SFX_LIB=user python3 "$E/../shorts/mix.py" "$D" "$T"
# optional music bed (reference keeps a quiet bed under the voice; floor ~ -40 dBFS in pauses): engine/ed/music.py + sidechain ducking
if [ -f "$D/music.json" ]; then cp "$D/assets/vo/mix.wav" "$O/vo_master.wav"; python3 -I "$E/../ed/music.py" "$D" 112
 $FF -v error -y -i "$D/assets/vo/mix.wav" -i "$O/music.wav" -filter_complex "[1:a]aformat=channel_layouts=mono,volume=${MUSIC_DB:--19}dB[m];[m][0:a]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=350[d];[0:a][d]amix=inputs=2:normalize=0:duration=first" -c:a pcm_s24le "$D/assets/vo/mix_m.wav" && mv "$D/assets/vo/mix_m.wav" "$D/assets/vo/mix.wav"; rm -f "$O/vo_master.wav"; fi
node "$E/render.js" "$D" 4
$FF -v error -y -framerate 30 -i "$O/frames/f_%05d.jpg" -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -r 30 -t "$T" "$O/_v.mp4"
G=6.0; for i in 1 2 3; do
 $FF -v error -y -i "$O/_v.mp4" -i "$D/assets/vo/mix.wav" -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=50:level=false,aresample=48000,apad=whole_dur=$T" -c:a aac -b:a 192k -t "$T" -movflags +faststart "$O/$SLUG.mp4"
 I=$($FF -hide_banner -i "$O/$SLUG.mp4" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
 python3 -c "import sys;sys.exit(0 if abs($I+14)<0.3 else 1)" && break; G=$(python3 -c "print(round($G+(-14-($I)),2))"); done
$FF -hide_banner -i "$O/$SLUG.mp4" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2; rm -f "$O/_v.mp4"; echo "-> $O/$SLUG.mp4"
