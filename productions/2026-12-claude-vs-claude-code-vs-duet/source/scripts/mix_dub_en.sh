#!/bin/bash
# English dub: loudness-match the Kokoro VO to the Indonesian VO, then mix with the same music + SFX chain as mix_v2.sh.
# usage: mix_dub_en.sh <audio dir with vo_norm.wav, music.wav, sfx_v2.wav> <vo_en.wav> <out.wav>
A=$1; IN=$2; OUT=$3
REF=$(ffmpeg -hide_banner -nostats -i $A/vo_norm.wav -af ebur128 -f null - 2>&1 | grep -A3 Summary | grep "I:" | awk '{print $2}')
ffmpeg -hide_banner -loglevel error -y -i $IN -af "aresample=48000,loudnorm=I=$REF:TP=-2:LRA=11" -ar 48000 /tmp/vo_en_norm.wav
ffmpeg -hide_banner -loglevel error -y -i /tmp/vo_en_norm.wav -i $A/music.wav -i $A/sfx_v2.wav -filter_complex \
 "[0:a]volume=1.9dB,aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:354.4[v];[1:a]volume=-17.7dB,atrim=0:354.4,afade=t=out:st=351.4:d=3,aresample=48000,aformat=channel_layouts=stereo[m];[2:a]aformat=channel_layouts=stereo[s];[v][m][s]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.84:level=false[o]" \
 -map "[o]" -ar 48000 $OUT
