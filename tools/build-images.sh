#!/usr/bin/env bash
# assets/photos/*.jpg (oryginały, poza repo) -> public/img/<nazwa>-<szer>.webp
# Na stronie używamy wyłącznie WebP (zdjęcia) i WebM (wideo).
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/img
for src in assets/photos/*.jpg; do
  name=$(basename "$src" .jpg)
  for w in 640 1200 2000; do
    out="public/img/$name-$w.webp"
    [ "$out" -nt "$src" ] && continue
    cwebp -quiet -q 74 -resize "$w" 0 -metadata none "$src" -o "$out"
  done
done
echo "images: $(ls public/img/*.webp | wc -l | tr -d ' ') plików, $(du -sh public/img | cut -f1)"
