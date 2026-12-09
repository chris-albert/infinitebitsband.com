#!/bin/sh
# Renders stage-plot.html to the PDF and preview JPEG served from /press.
# Edit stage-plot.html, run this, commit the three files.
set -e
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT="../../public/press/infinite-bits-stage-plot"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="$OUT.pdf" "file://$PWD/stage-plot.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1056,816 --force-device-scale-factor=2 --screenshot=/tmp/stage-plot.png "file://$PWD/stage-plot.html" 2>/dev/null
sips -s format jpeg -s formatOptions 85 /tmp/stage-plot.png --out "$OUT.jpg" >/dev/null
rm -f /tmp/stage-plot.png
ls -la "$OUT.pdf" "$OUT.jpg"
