#!/bin/bash
# Runs at the start of every Claude Code session (new chat / fresh cloud container).
# 1. Makes sure the Graphify CLI exists  2. Makes sure the knowledge graph is current.
# Never blocks or fails the session: errors are swallowed and the script exits 0.
export PATH="$HOME/.local/bin:$PATH"
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

if ! command -v graphify >/dev/null 2>&1; then
  echo "[graphify-setup] installing graphifyy (official PyPI package)..." >&2
  if command -v uv >/dev/null 2>&1; then
    uv tool install "graphifyy[sql,pdf]" >&2 || true
  elif command -v pipx >/dev/null 2>&1; then
    pipx install "graphifyy[sql,pdf]" >&2 || true
  else
    pip install --user "graphifyy[sql,pdf]" >&2 || true
  fi
fi

if command -v graphify >/dev/null 2>&1; then
  # AST-only rebuild: local, no LLM, a few seconds. Keeps the graph in sync with the checkout.
  graphify update . >&2 || true
  # Make `graphify` reachable from the Bash tool as well.
  [ -n "$CLAUDE_ENV_FILE" ] && echo 'export PATH="$HOME/.local/bin:$PATH"' >> "$CLAUDE_ENV_FILE"
  echo "[graphify-setup] graph ready: graphify-out/graph.json" >&2
else
  echo "[graphify-setup] graphify not available; continuing without it." >&2
fi
exit 0
