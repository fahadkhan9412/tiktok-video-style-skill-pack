#!/usr/bin/env bash
# ./make.sh examples/<brand> [voice.mp3]        -> examples/<brand>/final.mp4  (short 9:16, or long 16:9 when story.json has "format":"long")
# FREE_VOICE=path/to/ur_PK-fasih-medium.onnx ./make.sh examples/<brand>       -> also makes the narration, free and offline
set -euo pipefail
cd "$(dirname "$0")"; E="${1%/}"; V="${2:-$E/voice.mp3}"; PY="${PYTHON:-python3}"; "$PY" scripts/check.py "$E"; T="$(mktemp -d)"
if [ -n "${FREE_VOICE:-}" ]; then "$PY" scripts/free_voice.py "$E/story.json" "$FREE_VOICE" "$V" "$E/timing.json"
elif [ -z "${2:-}" ] && grep -q '"exact": true' "$E/timing.json" 2>/dev/null; then echo "Using the exact timing saved with the free voice"
else "$PY" scripts/align.py "$E/story.json" "$V" "$E/timing.json"; fi
"$PY" scripts/sound.py "$E/story.json" "$E/timing.json" "$V" "$T/mix.wav" &
SOUND=$!
node scripts/render.mjs "$E" "$E/timing.json" "$T/video.mp4"
wait "$SOUND"
ffmpeg -v error -y -i "$T/video.mp4" -i "$T/mix.wav" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$E/final.mp4"
if grep -q '"chapters"' "$E/story.json"; then "$PY" scripts/youtube_text.py "$E/story.json" "$E/timing.json" "$E/chapters.txt"; fi
if [ -f "$E/thumbnail.json" ]; then node scripts/thumbnail.mjs "$E/thumbnail.json" "$E/thumbnail"
elif grep -q 'function THUMB' "$E/scenes.js"; then node scripts/render.mjs "$E" "$E/timing.json" "thumb:$E/thumbnail.jpg"; fi
rm -r "$T"; echo "Done: $E/final.mp4"
