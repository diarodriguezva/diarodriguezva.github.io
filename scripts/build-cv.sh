#!/usr/bin/env bash
# Build the public CV from Diego's LaTeX CV source without the phone number, with a
# region-level location and a link to the website. The source folder is never modified;
# work happens in a temp copy.
# Usage: scripts/build-cv.sh <cv source dir containing cv.tex>
set -euo pipefail
SRC=$(cd "$1" && pwd)
OUT=$(cd "$(dirname "$0")/.." && pwd)/public/cv.pdf
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
cp -r "$SRC"/. "$TMP"/
cd "$TMP"
rm -f cv.pdf cv.aux cv.bbl cv.bcf cv.run.xml
# Drop the phone line; replace whatever the location line says with the region.
sed -i '/\\faPhone/d' cv.tex
sed -i -E 's/(\\faMapMarker\} & \\small )[^(\\]*(\(|\\\\)/\1San Francisco Bay Area, California, USA \2/' cv.tex
# Add the website after the Google Scholar line.
grep -q "diarodriguezva.github.io" cv.tex || sed -i -E 's|^(\s*)(\{\\small\\textcolor\{symbolcolor\}\\faGraduationCap\}.*)$|\1\2\n\1{\\small\\textcolor{symbolcolor}\\faGlobe} \& \\small \\href{https://diarodriguezva.github.io}{\\color{linkcolor}diarodriguezva.github.io}\\\\|' cv.tex
grep -q 'diarodriguezva.github.io' cv.tex || { echo "website line not added" >&2; exit 1; }
grep -q 'San Francisco Bay Area' cv.tex || { echo "location line not rewritten" >&2; exit 1; }
grep -q '\\faPhone' cv.tex && { echo "phone line still present" >&2; exit 1; }
lualatex -interaction=nonstopmode -halt-on-error cv.tex > build.log
biber cv >> build.log
lualatex -interaction=nonstopmode -halt-on-error cv.tex >> build.log
lualatex -interaction=nonstopmode -halt-on-error cv.tex >> build.log
cp cv.pdf "$OUT"
echo "wrote $OUT ($(pdfinfo "$OUT" | awk '/^Pages/{print $2}') pages)"
