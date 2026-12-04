#!/usr/bin/env bash
# ps5dbg needs Python >= 3.10, which macOS's /usr/bin/python3 is not.
set -e
cd "$(dirname "$0")"

pick_python() {
  for cand in python3 python3.14 python3.13 python3.12 python3.11 python3.10; do
    command -v "$cand" >/dev/null 2>&1 || continue
    if "$cand" -c 'import sys; raise SystemExit(0 if sys.version_info >= (3, 10) else 1)' 2>/dev/null; then
      echo "$cand"
      return 0
    fi
  done
  return 1
}

if [ -d ".venv" ] && ! .venv/bin/python -c 'import sys; raise SystemExit(0 if sys.version_info >= (3, 10) else 1)' 2>/dev/null; then
  echo "[!] Existing .venv uses Python < 3.10 — recreating it."
  rm -rf .venv
fi

if [ ! -d ".venv" ]; then
  PY="$(pick_python)" || {
    echo "[!] No Python >= 3.10 found. Install one (brew install python@3.12) and retry." >&2
    exit 1
  }
  echo "[*] Creating Python virtual environment with $PY..."
  "$PY" -m venv .venv
  .venv/bin/pip install --upgrade pip
  .venv/bin/pip install -r requirements.txt
fi
exec .venv/bin/python trainer.py "$@"
