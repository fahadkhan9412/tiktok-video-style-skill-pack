#!/usr/bin/env bash
# ./new.sh short|long <brand>  -> examples/<brand>/ from the matching template
set -euo pipefail
cd "$(dirname "$0")"; [ -d "templates/$1" ] || { echo "Use: ./new.sh short|long <brand>"; exit 1; }
[ ! -e "examples/$2" ] || { echo "examples/$2 already exists"; exit 1; }
cp -r "templates/$1" "examples/$2"; mkdir -p "examples/$2/assets"
echo "Made examples/$2. Edit story.json, scenes.js, thumbnail.json, SOURCES.md. Then: ./preview.sh examples/$2"
