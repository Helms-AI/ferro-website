#!/bin/sh
# Build the website, or the theme gallery alone, and pack it for a release.
# Usage: sh ci/site.sh site|gallery OUTPUT
set -eu
cd "$(dirname "$0")/.."
out=${2:?Give the output file}
case "$1" in
    site) script=build folder=dist ;;
    gallery) script=build:gallery folder=dist-gallery ;;
    *) echo "Choose site or gallery" >&2; exit 2 ;;
esac
[ -d node_modules ] || npm ci --no-audit --no-fund
npm run "$script"
COPYFILE_DISABLE=1 tar -czf "$out" -C "$folder" .
