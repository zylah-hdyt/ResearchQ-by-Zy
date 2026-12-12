#!/bin/bash
cd "$1/remotion"; OUT="$1/out"; mkdir -p $OUT/chunks
RANGES=("0-2657" "2658-5315" "5316-7973" "7974-10631")
for i in 0 1 2 3; do
  f=$OUT/chunks/part$i.mp4
  [ -s $f ] && { echo "chunk $i exists"; continue; }
  for try in 1 2 3; do
    echo "chunk $i try $try start $(date +%T)"
    npx remotion render src/index.ts Main $f --frames=${RANGES[$i]} --muted --codec=h264 --crf=18 --pixel-format=yuv420p --concurrency=3 --timeout=90000 --log=info > $OUT/chunks/part$i.log 2>&1 && [ -s $f ] && { echo "chunk $i OK $(date +%T)"; break; }
    echo "chunk $i FAILED try $try: $(grep -m1 -E 'Error' $OUT/chunks/part$i.log)"; rm -f $f
  done
  [ -s $f ] || { echo "ABORT chunk $i"; exit 1; }
done
printf "file 'part0.mp4'\nfile 'part1.mp4'\nfile 'part2.mp4'\nfile 'part3.mp4'\n" > $OUT/chunks/list.txt
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i $OUT/chunks/list.txt -c copy $OUT/video_silent.mp4 && echo "CONCAT OK"
