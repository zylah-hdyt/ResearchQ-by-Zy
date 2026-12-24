#!/bin/bash
# bash sheet.sh "t1,t2,.." name : stills in 3 parallel browsers -> contact sheet in $TMPDIR/rqfilm/st
export PATH=$HOME/.local/ffmpeg:$PATH; cd "$(dirname "$0")"; O=${TMPDIR:-/tmp}/rqfilm/st/$2; mkdir -p $O; find $O -name '*.jpg' -delete
IFS=, read -ra A <<< "$1"; for i in 0 1 2; do l=$(for j in "${!A[@]}"; do [ $((j%3)) = $i ] && printf '%s,' "${A[$j]}"; done); [ -n "$l" ] && node render.js stills ${l%,} $O & done; wait
n=0; for f in $(ls $O/*.jpg); do mv $f $O/$(printf 'n%02d' $n).jpg; n=$((n+1)); done
ffmpeg -v error -y -i $O/n%02d.jpg -vf "scale=270:480,tile=6x$(( (n+5)/6 )):padding=6:color=0x888888" -frames:v 1 $O/sheet.png; echo $O/sheet.png
