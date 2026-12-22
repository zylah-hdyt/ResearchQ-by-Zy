#!/bin/bash
# bash build.sh ["0 3 7"] : render 12 chunks (4 at a time), concat to scratch silent.mp4
export PATH=$HOME/.local/ffmpeg:$HOME/.local/ffmpeg/bin:$PATH; cd "$(dirname "$0")"; O=/tmp/claude-0/s/705235530685/scratchpad/ch; mkdir -p $O
C=${1:-0 1 2 3 4 5 6 7 8 9 10 11}
printf '%s\n' $C | xargs -P 4 -I{} bash -c "node render.js chunk {} 12 $O/{}.mp4 > $O/{}.log 2>&1 || echo FAIL {}"
for i in $(seq 0 11); do echo "file '$O/$i.mp4'"; done > $O/l.txt
ffmpeg -y -v error -f concat -safe 0 -i $O/l.txt -c copy $O/silent.mp4 && ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets:format=duration -of csv=p=0 $O/silent.mp4
grep -hE "PAGE|MISSING|Error" $O/*.log | sort | uniq -c | head
