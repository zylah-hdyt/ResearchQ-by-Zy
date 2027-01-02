#!/bin/bash
# bash sheet.sh out.jpg t1 t2 ... : contact sheet (4 across), stills taken by 4 browsers in parallel
export PATH=$HOME/.local/ffmpeg:$PATH; cd "$(dirname "$0")"; O=$1; shift; D=$(mktemp -d); T=("$@"); N=${#T[@]}
for k in 0 1 2 3; do L=""; for((i=k;i<N;i+=4)); do L="$L,${T[$i]}"; done; [ -n "$L" ] && node render.js stills "${L:1}" $D & done; wait
ffmpeg -v error -y -pattern_type glob -i "$D/*.jpg" -vf "scale=640:-1,drawtext=text='':x=0:y=0,tile=3x$(((N+2)/3)):padding=6" -frames:v 1 -q:v 3 $O
