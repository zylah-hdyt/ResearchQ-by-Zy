#!/bin/bash
# Final audio: loudness-normalised VO (master timeline) + original music bed + SFX, limited to -1.5 dBFS.
# usage: mix.sh <production dir>
P=$1; A=$P/final/audio; D=577.0
ffmpeg -hide_banner -loglevel error -y -i $A/vo_norm.wav -af apad=whole_dur=$D $A/vo_pad.wav
python3 "$(dirname "$0")/sfx.py" $A $P/source/remotion/src/Main.tsx $P/source/remotion/src/words.json $A/sfx.wav
ffmpeg -hide_banner -loglevel error -y -i $A/vo_pad.wav -i $A/music.wav -i $A/sfx.wav -filter_complex \
 "[0:a]volume=1.6dB,aresample=48000,aformat=channel_layouts=stereo[v];[1:a]volume=-17dB,atrim=0:$D,afade=t=in:st=0:d=1.5,afade=t=out:st=$(echo "$D-3.5" | bc):d=3.5,aresample=48000,aformat=channel_layouts=stereo[m];[2:a]aformat=channel_layouts=stereo[s];[v][m][s]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.84:level=false[o]" \
 -map "[o]" -ar 48000 $A/mix.wav
ffmpeg -hide_banner -nostats -i $A/mix.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|LRA|Peak):" | tail -3
