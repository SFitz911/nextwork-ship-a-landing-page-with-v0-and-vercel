#!/bin/sh
set -e; cd "$(dirname "$0")/.."; PORT=${PORT:-5196}
python3 -m http.server $PORT >/dev/null 2>&1 & S=$!; trap 'kill $S' EXIT; sleep 1
node tests/page_check.mjs "http://127.0.0.1:$PORT/index.html"
