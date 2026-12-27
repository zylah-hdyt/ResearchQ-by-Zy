#!/bin/bash
# Runs at the start of every Claude Code session (each chat = fresh cloud container, so installs do not persist).
# Idempotent: installs yt-dlp, Remotion and HyperFrames only when missing. Never blocks the session (always exits 0).
# FFmpeg (static build in ~/.local/ffmpeg) and faster-whisper (model "small") come with the container image.
export PATH="$HOME/.local/bin:$PATH"
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

if ! command -v yt-dlp >/dev/null 2>&1; then
  echo "[video-tools] installing yt-dlp (PyPI)..." >&2
  python3 -m pip install -q yt-dlp >&2 || pip install --user -q yt-dlp >&2 || true
fi

T=video/tools
if [ -f "$T/package.json" ] && [ ! -x "$T/node_modules/.bin/remotion" -o ! -x "$T/node_modules/.bin/hyperframes" -o ! -d "$T/node_modules/gsap" ]; then
  echo "[video-tools] installing Remotion + HyperFrames (npm, video/tools)..." >&2
  (cd "$T" && npm install --no-audit --no-fund --loglevel=error >&2) || true
fi

# reference teardown (scripts/teardown.py): cut detection and on-screen text reading
if ! python3 -c 'import scenedetect, rapidocr, onnxruntime' >/dev/null 2>&1; then
  python3 -m pip install -q scenedetect rapidocr onnxruntime >&2 || true
fi

# earshot (sound effects, MIT): pinned commit; listening models (torch) are not installed.
if ! command -v earshot >/dev/null 2>&1; then
  echo "[video-tools] installing earshot..." >&2
  python3 -m pip install -q "earshot[measure] @ git+https://github.com/Leonxlnx/earshot@613c86743cc912c1dbbbf7a8c54ac472184b5b05" >&2 || true
fi

# Remotion/HyperFrames use the Chromium that ships with the container instead of downloading their own.
CH=$(ls -d /opt/pw-browsers/chromium-*/real/chrome-linux64/chrome 2>/dev/null | head -1)
if [ -n "$CH" ] && [ -n "$CLAUDE_ENV_FILE" ]; then
  { echo "export PUPPETEER_EXECUTABLE_PATH=\"$CH\""; echo "export CHROME_PATH=\"$CH\""; } >> "$CLAUDE_ENV_FILE"
fi
echo "[video-tools] ready: yt-dlp $(yt-dlp --version 2>/dev/null || echo missing), remotion $([ -x $T/node_modules/.bin/remotion ] && echo ok || echo missing), hyperframes $([ -x $T/node_modules/.bin/hyperframes ] && echo ok || echo missing)" >&2
exit 0
