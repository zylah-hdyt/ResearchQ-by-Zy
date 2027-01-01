#!/bin/bash
# gambar + suara -> ../../out/smartpls-sampel-kecil/   (butuh src/ dan img/ lokal: python3 -I prep.py)
set -e; cd "$(dirname "$0")"; O=../../out/smartpls-sampel-kecil; N=${1:-smartpls_sampel_kecil}; mkdir -p $O; F=~/.local/ffmpeg/ffmpeg
python3 -I build.py && python3 -I mix.py && node render.js ${2:-4}
$F -y -v error -framerate 30 -i frames/f%05d.jpg -i audio.wav -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $O/$N.mp4
$F -y -v error -i $O/$N.mp4 -frames:v 1 $O/${N}_cover.png
