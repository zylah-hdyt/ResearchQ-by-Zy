#!/usr/bin/env bash
# YT finishing pass (FFmpeg): frames + mastered VO -> final MP4 with motion blur, grade, grain,
# soft vignette, fade in/out, embedded chapters (from publish.md) and a 1280x720 thumbnail frame.
# usage: video/engine/yt/post.sh video/<slug> [out_name] [thumb_time_s]
set -euo pipefail
DIR=${1:?video/<slug>}; SLUG=$(basename "$DIR"); ROOT=$(cd "$(dirname "$0")/../../.." && pwd); OUT="$ROOT/out/$SLUG"
NAME=${2:-${SLUG}_final}; TT=${3:-8}
FF=$(command -v "$HOME/.local/ffmpeg/ffmpeg" || command -v ffmpeg)   # prefer the static GitHub build
cd "$ROOT"
N=$(ls "$OUT/frames" | wc -l); DUR=$(python3 -c "print($N/30)")
# chapters: lines "MM:SS Title" in publish.md -> ffmetadata
python3 - "$DIR/publish.md" "$DUR" > "$OUT/chapters.txt" <<'PY'
import re,sys
L=[(int(m[1])*60+int(m[2]),m[3].strip()) for m in re.finditer(r'^(\d\d):(\d\d) (.+)$',open(sys.argv[1]).read(),re.M)]
print(';FFMETADATA1')
for i,(s,t) in enumerate(L):
    e=L[i+1][0] if i+1<len(L) else float(sys.argv[2])
    print(f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={s*1000}\nEND={int(e*1000)}\ntitle={t}')
PY
AUD="$OUT/vo_master.wav"; [ -f "$OUT/mix_master.wav" ] && AUD="$OUT/mix_master.wav"   # VO + SFX mix (engine/yt/mix.py) when present
FO=$(python3 -c "print(round($DUR-1.2,3))")
VF="tmix=frames=3:weights='1 2 1',eq=saturation=1.08,vignette=angle=PI/11,noise=alls=2:allf=t+u,fade=t=in:d=0.4,fade=t=out:st=$FO:d=1.2,format=yuv420p"
"$FF" -y -hide_banner -loglevel error -stats -framerate 30 -i "$OUT/frames/f_%05d.jpg" -i "$AUD" -i "$OUT/chapters.txt" \
  -map 0:v -map 1:a -map_metadata 2 -map_chapters 2 -vf "$VF" -af "afade=t=out:st=$FO:d=1.2" \
  -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -movflags +faststart -shortest "$OUT/$NAME.mp4"
"$FF" -y -hide_banner -loglevel error -ss "$TT" -i "$OUT/$NAME.mp4" -frames:v 1 -vf scale=1280:720 -q:v 2 "$OUT/${NAME}_thumb.jpg"
"$FF" -hide_banner -i "$OUT/$NAME.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
echo "-> $OUT/$NAME.mp4"
