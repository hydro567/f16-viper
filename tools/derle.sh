#!/bin/bash
# Site ve oyunu derler: bash tools/derle.sh
cd "$(dirname "$0")/.."; E=${ESBUILD:-npx esbuild}
for p in "js/main.js app.js" "js/oyun/oyun.js oyun/oyun.js"; do set -- $p
$E $1 --bundle --minify --format=esm --target=es2022 --alias:three=./vendor/build/three.module.js --outfile=$2 --log-level=warning; done
