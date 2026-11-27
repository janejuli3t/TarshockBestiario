#!/usr/bin/env bash
# Standardize the raw creature art in imgs/ into uniform "grimoire plates":
# one square size, one lit-niche dark background, one warm-sepia grade + vignette.
# Output: src/assets/creatures/<id>.webp  (consumed by the React app via import.meta.glob)
#
# Requires ImageMagick 6 (`convert`). Re-run after changing any source art.
set -euo pipefail
cd "$(dirname "$0")/.."

SIZE=700
SRC=imgs
OUT=src/assets/creatures
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"

# --- shared building blocks -------------------------------------------------
# Lit niche: warm centre fading to near-black at the edge (matches the SVG plate).
convert -size ${SIZE}x${SIZE} radial-gradient:'#473726'-'#0a0806' "$TMP/niche.png"
# Soft vignette for a consistent edge falloff (multiply).
convert -size ${SIZE}x${SIZE} radial-gradient:'white'-'#6f665b' "$TMP/vig.png"

# Unifying grade: gentle desaturate -> 44% warm sepia duotone wash -> shadow lift.
GRADE=( -modulate 103,52
  '(' -clone 0 -level-colors '#20140a,#f3e1bc' ')' -compose blend -define compose:args=52 -composite
  -level 2%,100%,1.16 -brightness-contrast 3x6 )
VIG=( '(' "$TMP/vig.png" ')' -compose multiply -composite )
ENC=( -strip -quality 88 -define webp:method=6 )

# place_cover SRC GRAVITY  -> fills the square from the subject (opaque art)
plate_cover () { # $1=src $2=gravity $3=out
  convert "$TMP/niche.png" \
    '(' "$1" -resize ${SIZE}x${SIZE}^ -gravity "$2" -extent ${SIZE}x${SIZE} ')' -composite \
    "${GRADE[@]}" "${VIG[@]}" "${ENC[@]}" "$3"
}
# place_contain SRC BOX -> fits the whole (transparent) figure inside, centred on the niche
plate_contain () { # $1=src $2=box $3=out
  convert "$TMP/niche.png" \
    '(' "$1" -trim +repage -resize ${2}x${2} -background none -gravity center -extent ${SIZE}x${SIZE} ')' \
    -compose over -composite \
    "${GRADE[@]}" "${VIG[@]}" "${ENC[@]}" "$3"
}

# --- per-creature framing ---------------------------------------------------
# Crocman — painterly, already dark: cover, keep the warrior centred.
plate_cover "$SRC/crocman.jpg" center "$OUT/crocman.webp"

# Escavador — opaque cave shot: cover, bias to the head (north).
plate_cover "$SRC/escavador.png" north "$OUT/escavador.webp"

# Afogado — transparent cut-out, low-res: contain. Larger box to fill the plate,
# with a light unsharp to counter the upscale from the small (250px) source.
plate_contain "$SRC/afogado.png" 560 "$OUT/afogado.webp"

# Darko — transparent full-body portrait: contain, generous box (the hero pose).
plate_contain "$SRC/darko.png" 600 "$OUT/darko.webp"

# Mortalia — a labelled model sheet. Take the clean eyeless front head, knock out
# the white background (corner floodfill keeps the enclosed fangs), then contain.
convert "$SRC/mortalia.jpeg" -crop 188x208+8+334 +repage \
  -alpha set -bordercolor white -border 1 \
  -fuzz 30% -fill none -draw 'matte 0,0 floodfill' \
  -shave 1x1 +repage -trim +repage "$TMP/mortalia_head.png"
plate_contain "$TMP/mortalia_head.png" 565 "$OUT/mortalia.webp"

ls -l "$OUT"
