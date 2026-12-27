#!/bin/bash
# gambar + suara -> ../../out/claude-limit-instruksi/
set -e; cd "$(dirname "$0")"; O=../../out/claude-limit-instruksi; mkdir -p $O; F=~/.local/ffmpeg/ffmpeg
bash img.sh && python3 -I build.py && python3 -I mix.py && node render.js 4
$F -y -v error -framerate 30 -i frames/f%05d.jpg -i audio.wav -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $O/claude_limit_instruksi.mp4
$F -y -v error -i $O/claude_limit_instruksi.mp4 -frames:v 1 $O/claude_limit_instruksi_cover.png
python3 -I srt.py $O/claude_limit_instruksi_id.srt
