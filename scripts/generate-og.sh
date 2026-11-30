#!/bin/sh
# Regenerates public/og-image.jpg (1200x630) from scripts/og-image.html.
# Needs Google Chrome installed (macOS path below) and an internet connection for the fonts.
# Run from the project folder:  sh scripts/generate-og.sh
set -e
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TMP="$(mktemp -d)"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --allow-file-access-from-files --virtual-time-budget=8000 \
  --window-size=1200,630 --screenshot="$TMP/og.png" "file://$PWD/scripts/og-image.html" >/dev/null 2>&1
sips -s format jpeg -s formatOptions 86 "$TMP/og.png" --out public/og-image.jpg >/dev/null
rm -rf "$TMP"
echo "Wrote public/og-image.jpg ($(du -k public/og-image.jpg | cut -f1) KB)"
