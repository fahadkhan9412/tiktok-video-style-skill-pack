#!/usr/bin/env bash
# One command: ./make.sh examples/<brand> [voice.mp3]   -> examples/<brand>/final.mp4
set -euo pipefail
cd "$(dirname "$0")"; E="$1"; V="${2:-$E/voice.mp3}"; PY="${PYTHON:-python3}"; T="$(mktemp -d)"
"$PY" scripts/align.py "$E/story.json" "$V" "$E/timing.json"
"$PY" scripts/sound.py "$E/story.json" "$E/timing.json" "$V" "$T/mix.wav" &
SOUND=$!
node scripts/render.mjs "$E" "$E/timing.json" "$T/video.mp4"
wait "$SOUND"
ffmpeg -v error -y -i "$T/video.mp4" -i "$T/mix.wav" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$E/final.mp4"
rm -r "$T"; echo "Done: $E/final.mp4"
