#!/bin/bash
# Runs at the start of every Claude Code session. Ensures claude-mem (persistent session memory) is installed.
# Idempotent and fail-open: never blocks the session. Memory data lives in ~/.claude-mem (local only, cloud sync OFF).
export PATH="$HOME/.local/bin:$PATH"
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

if command -v npx >/dev/null 2>&1; then
  if ! command -v claude-mem >/dev/null 2>&1 || [ ! -d "$HOME/.claude/plugins/marketplaces/thedotmack" ]; then
    echo "[claude-mem-setup] installing claude-mem..." >&2
    CLAUDE_MEM_ONLINE_OPTIN=false npx --yes claude-mem install --ide claude-code --provider claude >&2 || true
    # Privacy: anonymous telemetry is on by default upstream; keep it off unless the owner enables it.
    npx --yes claude-mem telemetry disable >&2 || true
    echo "[claude-mem-setup] installed; plugin hooks load from the next session start." >&2
  fi
else
  echo "[claude-mem-setup] npx not found; skipping claude-mem." >&2
fi
exit 0
