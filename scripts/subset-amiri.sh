#!/usr/bin/env bash
# Regenerates src/app/fonts/amiri-arabic-subset.woff2.
#
# Amiri is served by Google with every glyph in the Arabic block (~108 KB).
# The site only renders Arabic letters, marks, digits and a little punctuation,
# so the font is subset once here and self-hosted (~55 KB) — it is the first
# thing the page needs, and halving it halves the wait for the opening title.
#
# Amiri is licensed under the SIL Open Font License 1.1, which permits this.
# Requires: fonttools + brotli  ->  pip install fonttools brotli
set -euo pipefail

SRC_URL="$(curl -s -H 'User-Agent: Mozilla/4.0' \
  'https://fonts.googleapis.com/css2?family=Amiri:wght@400&display=swap' \
  | grep -o 'https://[^)]*\.ttf')"

TMP="$(mktemp -d)"
curl -sL "$SRC_URL" -o "$TMP/amiri.ttf"

python3 -m fontTools.subset "$TMP/amiri.ttf" \
  --unicodes="U+0020-007E,U+00A0,U+00AB,U+00BB,U+060C,U+061B,U+061F,U+0621-064A,U+064B-0652,U+0653-0655,U+0660-0669,U+0640,U+0670,U+06D4,U+2013,U+2014,U+2018-201D,U+2026" \
  --layout-features='*' \
  --flavor=woff2 \
  --output-file="$(dirname "$0")/../src/app/fonts/amiri-arabic-subset.woff2"

rm -rf "$TMP"
echo "done: src/app/fonts/amiri-arabic-subset.woff2"
