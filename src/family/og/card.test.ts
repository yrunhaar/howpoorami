import { describe, expect, it } from "vitest";
import { OG_SIZE, fontStack, numberFontSize, ogCard, titleFontSize } from "./card";

const base = { locale: "en", brand: "How poor am I?", domain: "howpoorami.org", title: "Germany", sentence: "Median income per adult", source: "WID.world - 2024", accent: "#A13C4A" };

describe("ogCard", () => {
  it("is 1200x630 and carries brand, title, source and domain", () => {
    const c = ogCard(base);
    expect(c.props.style).toMatchObject(OG_SIZE);
    const json = JSON.stringify(c);
    for (const s of ["How poor am I?", "howpoorami.org", "Germany", "WID.world - 2024"]) expect(json).toContain(s);
  });
  it("renders the big number and strip only when given", () => {
    expect(JSON.stringify(ogCard(base))).not.toContain("letterSpacing\":-4");
    const withNumber = JSON.stringify(ogCard({ ...base, number: "$30,000", strip: 70 }));
    expect(withNumber).toContain("$30,000");
    expect(withNumber).toContain("borderRadius\":14");
  });
  it("shrinks long titles and numbers", () => {
    expect(titleFontSize("a".repeat(100))).toBeLessThan(titleFontSize("Germany"));
    expect(numberFontSize("$123,456")).toBeLessThan(numberFontSize("73%"));
  });
  it("falls back to the CJK subset for ja and zh-cn only", () => {
    expect(fontStack("ja").text).toContain("NotoJP");
    expect(fontStack("zh-cn").text).toContain("NotoSC");
    expect(fontStack("fr").text).toBe("InstrumentSans");
  });
});
