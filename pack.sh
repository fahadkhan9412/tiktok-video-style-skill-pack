#!/usr/bin/env bash
# ./pack.sh [out.zip] -> the pack as one zip with a single SKILL.md, for uploading as a Claude skill
set -euo pipefail
cd "$(dirname "$0")"; O="$(realpath -m "${1:-brand-kahani.zip}")"; T="$(mktemp -d)"; mkdir "$T/brand-kahani"
git ls-files | grep -v -e '^skills/' -e '^\.claude-plugin/' -e '^\.gitignore$' | tar cf - -T - | tar xf - -C "$T/brand-kahani"
rm -f "$O"; (cd "$T" && zip -qr -X "$O" brand-kahani); rm -r "$T"; ls -lh "$O"
