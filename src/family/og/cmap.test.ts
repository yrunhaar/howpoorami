import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { cmapCodepoints, missingGlyphs } from "./cmap";
import { assertCjkCoverage } from "./render";

const dir = join(dirname(fileURLToPath(import.meta.url)), "fonts");
const sc = cmapCodepoints(readFileSync(join(dir, "NotoSansSC-Medium.subset.ttf")));
const jp = cmapCodepoints(readFileSync(join(dir, "NotoSansJP-Medium.subset.ttf")));

describe("CJK OG subsets", () => {
  it("cover the brand and country strings that were missing glyphs (绿 etc.)", () => {
    expect(missingGlyphs("你有多绿？你负担得起吗？你有多穷？德国 中国 日本 巴西", sc)).toEqual([]);
    expect(missingGlyphs("あなたはどれくらい貧しい？ドイツ 日本 中国", jp)).toEqual([]);
  });
  it("reports glyphs a face lacks, and ignores Latin", () => {
    expect(missingGlyphs("abc 123", sc)).toEqual([]);
    expect(missingGlyphs("龠", new Set())).toEqual(["龠"]);
  });
  it("assertCjkCoverage passes covered cards and throws on a missing glyph", () => {
    const card = { locale: "zh-cn", brand: "你有多绿？", domain: "x.org", title: "德国", sentence: "中位数", source: "WID", accent: "#000" };
    expect(() => assertCjkCoverage(card)).not.toThrow();
    expect(() => assertCjkCoverage({ ...card, title: "\u{2A6A5}" })).toThrow(/lacks glyphs/);
    expect(() => assertCjkCoverage({ ...card, locale: "en", title: "\u{2A6A5}" })).not.toThrow();
  });
});
