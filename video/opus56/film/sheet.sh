#!/bin/bash
# bash sheet.sh "t1,t2,.." name : stills in 3 parallel browsers -> contact sheet in scratchpad
export PATH=$HOME/.local/ffmpeg:$HOME/.local/ffmpeg/bin:$PATH; cd "$(dirname "$0")"; O=/tmp/claude-0/s/705235530685/scratchpad/st/$2; mkdir -p $O; find $O -name '*.jpg' -delete
IFS=, read -ra T <<< "$1"; for k in 0 1 2; do L=""; for i in "${!T[@]}"; do [ $((i%3)) = $k ] && L="$L,${T[$i]}"; done; [ -n "$L" ] && node render.js stills "${L#,}" $O & done; wait
python3 -I - $O <<'P'
import sys,glob,os
from PIL import Image,ImageDraw
O=sys.argv[1];F=sorted(glob.glob(O+'/*.jpg'));c=4;W,H=600,338
im=Image.new('RGB',(c*W,-(-len(F)//c)*H))
for i,f in enumerate(F):
    m=Image.open(f).resize((W-4,H-4));ImageDraw.Draw(m).text((6,4),os.path.basename(f)[:-4],fill='red');im.paste(m,(i%c*W,i//c*H))
im.save(O+'.png');print(O+'.png',len(F))
P
