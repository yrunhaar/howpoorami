#!/usr/bin/env python3
"""Regenerate the ja / zh-cn OG subset faces from the full Noto Sans SC / JP variable fonts.

Usage: build-cjk-subset.py <NotoSansSC[wght].ttf> <NotoSansJP[wght].ttf> [site-root ...]
Needs fonttools + brotli. The glyph set is every CJK / kana / fullwidth character found in src/ and
content/ of the given site roots (default: howpoorami, howgreenami, howaffordable worktrees under ~/dev),
so any string a site can render on a card is covered. render.ts fails the build if one is still missing.
"""
import os, re, subprocess, sys, tempfile

OUT = os.path.dirname(os.path.abspath(__file__))
RX = re.compile(r"[ -⁯　-ヿ㐀-䶿一-鿿＀-￯]")
roots = sys.argv[3:] or [os.path.expanduser(f"~/dev/{r}/.worktrees/family-v2") for r in ("howpoorami", "howgreenami", "howaffordable")]
chars = set()
for root in roots:
    for sub in ("src", "content"):
        for dp, _, fns in os.walk(os.path.join(root, sub)):
            for f in fns:
                if f.endswith((".ts", ".tsx", ".json", ".md", ".mdx", ".mjs", ".csv")):
                    chars.update(RX.findall(open(os.path.join(dp, f), encoding="utf8", errors="ignore").read()))
with tempfile.TemporaryDirectory() as tmp:
    txt = os.path.join(tmp, "chars.txt")
    open(txt, "w", encoding="utf8").write("".join(sorted(chars)))
    for src, name in ((sys.argv[1], "NotoSansSC-Medium.subset.ttf"), (sys.argv[2], "NotoSansJP-Medium.subset.ttf")):
        inst = os.path.join(tmp, name)
        subprocess.run(["fonttools", "varLib.instancer", src, "wght=500", "-o", inst, "-q"], check=True)
        subprocess.run(["pyftsubset", inst, f"--text-file={txt}", "--unicodes=U+0020-007E,U+00B7,U+2014,U+2018-201D,U+2026",
                        "--layout-features=*", "--no-hinting", f"--output-file={os.path.join(OUT, name)}"], check=True)
print(len(chars), "characters")
