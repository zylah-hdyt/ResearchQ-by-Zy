#!/bin/bash
# official Anthropic demo clips (assets.claude.com) -> 30 fps jpg frames. name src start srcdur speed vf
cd "$(dirname "$0")/footage"
C="scale=1920:1080:flags=lanczos,unsharp=5:5:0.5"; Q="scale=1080:1080:flags=lanczos,unsharp=5:5:0.4"
x(){ mkdir -p f/$1; f=$(ls src/$2*.mp4); ffmpeg -v error -y -ss $3 -t $4 -i $f -vf "setpts=PTS/$5,fps=30,$6" -q:v 3 f/$1/%04d.jpg; echo "$1 $(ls f/$1 | wc -l)"; }
export -f x; export C Q
cat <<L | xargs -P 4 -L 1 bash -c 'x "$0" "$1" "$2" "$3" "$4" "${5}"'
title e7298ac2 0 8 1 scale=2058:1080:flags=lanczos,crop=1920:1080
red1 41839f58 0 6 1 $C
red2 41839f58 12 66 8 $C
syr1 fd81d5a3 0 5 1 $C
syr2 fd81d5a3 5.2 6 1 $C
syr3 fd81d5a3 13 6 1 $C
bal 56f152ed 0.4 5 1.2 $C
milk 56f152ed 10 4.5 1 $C
mat 56f152ed 17.8 6 1.2 $C
pop 56f152ed 28 6 1.2 $C
bak b0e57d4b 15 10 1.6 $C
gar bdd92826 7 12 2 $C
twl 813913c8 6 14 2 $C
wb 0bc22744 2 14 2 $C
pcb1 de9bb588 6.6 6 1 $Q
pcb2 de9bb588 19.6 7 1 $Q
pcb3 de9bb588 13 3.6 1 $Q
pcb55 ea883d16 20.4 8 1.5 $Q
jig1 8da90e93 13 31 6.5 $Q
jig2 8da90e93 5 7.5 1.5 $Q
jig3 8da90e93 44 9 1.6 $Q
jig55 8bc8352d 26 32 7 $Q
gbl 886fae76 3.5 9 3.2 $Q
gdawn 886fae76 13.8 10 1.4 $Q
gday 886fae76 25.4 9 1.4 $Q
gsun 886fae76 35.2 7 1.2 $Q
gnight 886fae76 44 10 1.3 $Q
bug1 638ef4ec 3.4 7 1.4 $C
bug2 638ef4ec 20 6 1.4 $C
bug3 638ef4ec 39.5 4.4 1 $C
b3a 1c470a6a 0 5.6 1 $C
b3b 1c470a6a 5.6 6.4 1 $C
b3c 1c470a6a 13 9.5 2 $C
b3d 1c470a6a 23.4 4.2 1 $C
L
