#!/usr/bin/env bash
# Rebuilds the OG-only CJK font subsets (src/family/og/fonts/NotoSans{JP,SC}-Medium.subset.ttf).
# Usage: scripts/og/build-cjk-fonts.sh <dir with NotoSansJP[wght].ttf and NotoSansSC[wght].ttf>
# Needs fontTools (pyftsubset, fonttools varLib.instancer). The subsets hold only the CJK
# characters that occur in the repo sources and are never shipped to browsers.
set -euo pipefail
SRC="${1:?font dir}"; OUT="$(dirname "$0")/../../src/family/og/fonts"
CHARS="$(mktemp)"
python3 -c "import sys,re,pathlib
r=re.compile(r'[\u2e80-\u9fff\uff00-\uffef\u3000-\u303f]')
s=set()
for d in ('src','content'):
    for p in pathlib.Path(d).rglob('*'):
        if p.is_file() and p.suffix in ('.ts','.tsx','.json','.md','.mdx'):
            s.update(r.findall(p.read_text(errors='ignore')))
sys.stdout.write(''.join(sorted(s)))" > "$CHARS"
for L in JP SC; do
  python3 -m fontTools.varLib.instancer "$SRC/NotoSans$L[wght].ttf" wght=500 -o "$SRC/$L-500.ttf"
  pyftsubset "$SRC/$L-500.ttf" --text-file="$CHARS" --layout-features= --no-hinting --desubroutinize --output-file="$OUT/NotoSans$L-Medium.subset.ttf"
done
