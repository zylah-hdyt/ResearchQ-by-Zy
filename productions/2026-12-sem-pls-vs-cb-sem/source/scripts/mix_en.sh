#!/bin/bash
# English dub audio track: English VO (from build_dub.py) loudness-matched to the Indonesian VO,
# with the same music bed and SFX as mix.sh. Output: final/audio/mix_en.wav and final/sem-pls-vs-cb-sem_EN_dub.m4a
# usage: mix_en.sh <production dir>
set -e
P=$1; A=$P/final/audio; D=577.0
TARGET=$(ffmpeg -hide_banner -nostats -i $A/vo_norm.wav -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
ffmpeg -hide_banner -loglevel error -y -i $A/vo_en_24k.wav -af "aresample=48000,loudnorm=I=$TARGET:TP=-1.5:LRA=7" -ar 48000 -ac 1 $A/vo_en.wav
ffmpeg -hide_banner -loglevel error -y -i $A/vo_en.wav -i $A/music.wav -i $A/sfx.wav -filter_complex \
 "[0:a]volume=2.8dB,apad,atrim=0:$D,aresample=48000,aformat=channel_layouts=stereo[v];[1:a]volume=-17dB,atrim=0:$D,afade=t=in:st=0:d=1.5,afade=t=out:st=$(echo "$D-3.5" | bc):d=3.5,aresample=48000,aformat=channel_layouts=stereo[m];[2:a]aformat=channel_layouts=stereo[s];[v][m][s]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.84:level=false[o]" \
 -map "[o]" -ar 48000 $A/mix_en.wav
ffmpeg -hide_banner -loglevel error -y -i $A/mix_en.wav -c:a aac -b:a 192k -ar 48000 $P/final/sem-pls-vs-cb-sem_EN_dub.m4a
echo "VO target $TARGET LUFS"
ffmpeg -hide_banner -nostats -i "$A/mix_en.wav" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|LRA|Peak):" | tail -3
