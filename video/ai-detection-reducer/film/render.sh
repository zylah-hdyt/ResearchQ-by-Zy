#!/bin/sh
# node render.js chunk <start s> <end s> out.mp4, four in parallel, then join
set -e
cd "$(dirname "$0")"; O=../../../out/ai-detection-reducer; mkdir -p $O/parts
export PATH=$HOME/.local/ffmpeg:$PATH
FILM=edit.html node render.js chunk 0 161.6 $O/parts/p0.mp4 & a=$!
FILM=edit.html node render.js chunk 161.6 323.2 $O/parts/p1.mp4 & b=$!
FILM=edit.html node render.js chunk 323.2 484.8 $O/parts/p2.mp4 & c=$!
FILM=edit.html node render.js chunk 484.8 646.5 $O/parts/p3.mp4 & d=$!
wait $a; wait $b; wait $c; wait $d
printf "file p0.mp4\nfile p1.mp4\nfile p2.mp4\nfile p3.mp4\n" > $O/parts/list.txt
ffmpeg -y -v error -f concat -safe 0 -i $O/parts/list.txt -c copy $O/silent_edit.mp4
echo RENDERED
