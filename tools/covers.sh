#!/bin/sh
# Draw blog illustrations and convert them to webp (pages) and jpg (social sharing).
set -e
cd "$(dirname "$0")/.."
python3 tools/covers.py
for f in assets/blog/*.svg; do
  b="${f%.svg}"
  rsvg-convert -w 1200 "$f" -o "$b.png"
  convert "$b.png" -quality 86 "$b.webp"
  convert "$b.png" -background "#F5F3EE" -flatten -quality 84 "$b.jpg"
  rm "$b.png"
done
