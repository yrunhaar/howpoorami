/** Minimal TrueType cmap reader (formats 4 and 12) used to check glyph coverage of the bundled CJK subsets. */
export function cmapCodepoints(buf: Uint8Array): ReadonlySet<number> {
  const v = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const numTables = v.getUint16(4);
  let cmapOff = -1;
  for (let i = 0; i < numTables; i++) {
    const o = 12 + i * 16;
    if (String.fromCharCode(buf[o], buf[o + 1], buf[o + 2], buf[o + 3]) === "cmap") cmapOff = v.getUint32(o + 8);
  }
  if (cmapOff < 0) throw new Error("font has no cmap table");
  const out = new Set<number>();
  const n = v.getUint16(cmapOff + 2);
  for (let i = 0; i < n; i++) {
    const t = cmapOff + v.getUint32(cmapOff + 4 + i * 8 + 4);
    const fmt = v.getUint16(t);
    if (fmt === 12) {
      const groups = v.getUint32(t + 12);
      for (let g = 0; g < groups; g++) {
        const o = t + 16 + g * 12;
        for (let c = v.getUint32(o); c <= v.getUint32(o + 4); c++) out.add(c);
      }
    } else if (fmt === 4) {
      const segX2 = v.getUint16(t + 6);
      const ends = t + 14, starts = ends + segX2 + 2, deltas = starts + segX2, ranges = deltas + segX2;
      for (let s = 0; s < segX2; s += 2) {
        const end = v.getUint16(ends + s), start = v.getUint16(starts + s);
        for (let c = start; c <= end && c !== 0xffff; c++) {
          const ro = v.getUint16(ranges + s);
          if (ro === 0) { out.add(c); continue; }
          const gi = v.getUint16(ranges + s + ro + (c - start) * 2);
          if (gi !== 0) out.add(c);
        }
      }
    }
  }
  return out;
}

const NEEDS_CJK = /[⺀-鿿豈-﫿＀-￯　-〿\u{20000}-\u{2ffff}]/u;

/** Characters of `text` that need a CJK face but are absent from `covered`. */
export function missingGlyphs(text: string, covered: ReadonlySet<number>): string[] {
  return [...new Set([...text])].filter((ch) => NEEDS_CJK.test(ch) && !covered.has(ch.codePointAt(0) ?? 0));
}
