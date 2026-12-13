#!/bin/bash
# Chunked Remotion render (retries per chunk), then lossless concat.
# usage: render_chunks.sh <production dir>
P=$1; cd "$P/source/remotion"; OUT="$P/final/render"; mkdir -p $OUT/chunks
RANGES=("0-4935" "4936-9871" "9872-14807" "14808-19741")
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
