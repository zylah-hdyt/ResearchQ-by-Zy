#!/usr/bin/env bash
# Install the latest static FFmpeg (BtbN/FFmpeg-Builds GitHub release, GPL) into ~/.local/ffmpeg.
set -euo pipefail
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
curl -fsSL -o "$T/ff.tar.xz" https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-linux64-gpl.tar.xz
tar -xJf "$T/ff.tar.xz" -C "$T"; mkdir -p "$HOME/.local/ffmpeg"
cp "$T"/ffmpeg-master-latest-linux64-gpl/bin/{ffmpeg,ffprobe} "$HOME/.local/ffmpeg/"
"$HOME/.local/ffmpeg/ffmpeg" -version | head -1
