import { describe, expect, it } from "vitest";
import { parseInsight } from "./loader";
import { buildInsightsRss } from "./rss";
import { sentenceFontSize, titleFontSize, visualLength } from "../og/card";

const RAW = `---
slug: demo-post
title: "A demo post about wealth shares"
description: "A description that is comfortably longer than thirty characters."
type: BlogPosting
links: [/how-rich-am-i, howgreenami.org/insights/x]
---

# A demo post about wealth shares

**In short:** the top holds more than the bottom half, in every country.

## First section
Text with a [link](/top-1-percent).

## FAQ
**Why negative?** Because wealth is net of debt and some owe more.

**Per adult?** Yes, per adult, split equally within households.

## Sources
1. World Inequality Database, 2024 release, https://wid.world/data/ (accessed 8 Dec 2026).
`;

describe("insights", () => {
  const p = parseInsight(RAW);
  it("splits in-short, FAQ and sources out of the body", () => {
    expect(p.inShort).toContain("top holds more");
    expect(p.faq).toHaveLength(2);
    expect(p.sources[0].url).toBe("https://wid.world/data/");
    expect(p.body).not.toContain("## FAQ");
    expect(p.body).toContain("## First section");
  });
  it("requires a source", () => {
    expect(() => parseInsight(RAW.replace(/## Sources[\s\S]*/, ""))).toThrow(/Sources/);
  });
  it("builds RSS with escaped titles and absolute links", () => {
    const xml = buildInsightsRss({ siteUrl: "https://x.org", title: "A & B", description: "d", language: "en", posts: [p] });
    expect(xml).toContain("A &amp; B");
    expect(xml).toContain("https://x.org/insights/demo-post");
  });
});

describe("og text sizing", () => {
  it("counts CJK glyphs as double width", () => {
    expect(visualLength("abc")).toBe(3);
    expect(visualLength("日本語")).toBe(6);
  });
  it("steps CJK titles and sentences down", () => {
    const ja = "あなたの所得は世界のどこに位置するのか、その分布を見てみましょう";
    expect(titleFontSize(ja)).toBeLessThan(titleFontSize("a".repeat(ja.length)));
    expect(sentenceFontSize(ja.repeat(2), false)).toBeLessThan(34);
  });
});
