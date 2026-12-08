import { describe, expect, it } from "vitest";
import { OG_SIZE, ogCard, titleFontSize } from "./card";

describe("ogCard", () => {
  it("is 1200x630 and carries brand, title and domain", () => {
    const c = ogCard({ brand: "How poor am I?", domain: "howpoorami.org", title: "Germany", subtitle: "Income and wealth", accent: "#A13C4A" });
    expect(c.props.style).toMatchObject(OG_SIZE);
    const json = JSON.stringify(c);
    for (const s of ["How poor am I?", "howpoorami.org", "Germany", "Income and wealth"]) expect(json).toContain(s);
  });
  it("shrinks long titles", () => {
    expect(titleFontSize("a".repeat(100))).toBeLessThan(titleFontSize("Germany"));
  });
});
