#!/bin/bash
# gambar + suara -> ../../out/smartpls-data-merah/   (butuh src/vo.wav dan img/ lokal)
set -e; cd "$(dirname "$0")"; O=../../out/smartpls-data-merah; N=${1:-smartpls_data_merah}; mkdir -p $O; F=~/.local/ffmpeg/ffmpeg
python3 -I prep.py >/dev/null && python3 -I build.py && python3 -I mix.py && node render.js ${2:-4}
$F -y -v error -framerate 30 -i frames/f%05d.jpg -i audio.wav -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $O/$N.mp4
$F -y -v error -i $O/$N.mp4 -frames:v 1 $O/${N}_cover.png
