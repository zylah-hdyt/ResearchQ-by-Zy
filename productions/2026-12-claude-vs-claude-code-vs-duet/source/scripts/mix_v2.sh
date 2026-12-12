#!/bin/bash
# Revision 2 (Claude-style look) audio: VO + original music + SFX track (whoosh per transition, subscribe clicks + bell).
# usage: mix_v2.sh <audio dir> <words.json>
A=$1
python3 "$(dirname "$0")/sfx_v2.py" $A "$2" $A/sfx_v2.wav
ffmpeg -hide_banner -loglevel error -y -i $A/vo_norm.wav -i $A/music.wav -i $A/sfx_v2.wav -filter_complex \
 "[0:a]volume=1.9dB,aresample=48000,aformat=channel_layouts=stereo[v];[1:a]volume=-17.7dB,atrim=0:354.4,afade=t=out:st=351.4:d=3,aresample=48000,aformat=channel_layouts=stereo[m];[2:a]aformat=channel_layouts=stereo[s];[v][m][s]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.84:level=false[o]" \
 -map "[o]" -ar 48000 $A/mix_v2.wav
