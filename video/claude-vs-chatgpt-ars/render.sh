#!/bin/bash
# gambar + suara -> ../../out/claude-vs-chatgpt-ars/
set -e; cd "$(dirname "$0")"; O=../../out/claude-vs-chatgpt-ars; mkdir -p $O; F=~/.local/ffmpeg/ffmpeg
bash img.sh && python3 -I build.py && python3 -I mix.py && node render.js 4
$F -y -v error -framerate 30 -i frames/f%05d.jpg -i audio.wav -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $O/claude_vs_chatgpt_ars.mp4
cp ../../out/claude-vs-chatgpt/claude_vs_chatgpt_tiktok_id.srt $O/claude_vs_chatgpt_ars_id.srt
