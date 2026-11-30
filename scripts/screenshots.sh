#!/usr/bin/env bash
# Screenshot key pages of a locally served build in light/dark at desktop/phone width.
# Usage: scripts/screenshots.sh <base url, e.g. http://127.0.0.1:8790> <out dir>
set -euo pipefail
BASE=$1; OUT=$2; mkdir -p "$OUT"
PROFILE=$(mktemp -d); trap 'rm -rf "$PROFILE"' EXIT
for page in "/" "/papers/deepwalk/" "/papers/multi-robot-pick-and-place/"; do
  name=$(echo "$page" | tr '/' '_' | sed 's/^_$/home/;s/^_//;s/_$//')
  for w in 1280 375; do
    for scheme in light dark; do
      flag=$([ $scheme = dark ] && echo 0 || echo 1)
      h=$([ "$page" = "/" ] && echo 6000 || echo 2600)
      google-chrome --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$PROFILE" \
        --blink-settings=preferredColorScheme=$flag --force-device-scale-factor=1 \
        --window-size=$w,$h --virtual-time-budget=4000 \
        --screenshot="$OUT/${name}_${w}_${scheme}.png" "$BASE$page" 2>/dev/null
    done
  done
done
ls "$OUT"
