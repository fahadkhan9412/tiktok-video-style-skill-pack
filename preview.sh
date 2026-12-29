#!/usr/bin/env bash
# ./preview.sh examples/<brand> [times,..]  -> examples/<brand>/preview.jpg : every scene on one picture, before any voice is made
set -euo pipefail
cd "$(dirname "$0")"; E="${1%/}"; PY="${PYTHON:-python3}"; T="$(mktemp -d)"
"$PY" scripts/check.py "$E"; "$PY" scripts/draft_timing.py "$E/story.json" "$T/t.json"
node scripts/render.mjs "$E" "$T/t.json" "sheet:$E/preview.jpg" ${2:-}
rm -r "$T"; echo "Look at: $E/preview.jpg"
