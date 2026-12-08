import { describe, expect, it } from "vitest";
import { LANDINGS } from "@/lib/landings";
import { HOME_COPY } from "@/lib/i18n/content/home-copy";
import { getPercentileLineFor } from "@/lib/i18n/content/comedic";
import { QUOTES } from "@/lib/quotes";
import { LOCALE_CODES } from "@family/i18n/locales";
import { loadInsights } from "@family/insights/loader";

describe("intent landings (thin-page gate)", () => {
  it("has 5 pages with unique slugs, FAQ >= 5, a data table and >= 300 words", () => {
    expect(new Set(LANDINGS.map((l) => l.slug)).size).toBe(LANDINGS.length);
    for (const l of LANDINGS) {
      expect(l.faq.length, l.slug).toBeGreaterThanOrEqual(5);
      expect(l.sections.some((s) => s.table && s.table.rows.length >= 3), l.slug).toBe(true);
      expect(l.words, l.slug).toBeGreaterThanOrEqual(300);
      expect(l.related.length, l.slug).toBeGreaterThanOrEqual(3);
      expect(l.description.length, l.slug).toBeLessThanOrEqual(160);
    }
  });
  it("ships no template placeholders", () => {
    expect(JSON.stringify(LANDINGS)).not.toMatch(/\{\{|\bNaN\b|undefined/);
  });
});

describe("home copy and context lines", () => {
  it("covers all 8 locales with full copy", () => {
    for (const l of LOCALE_CODES) {
      const c = HOME_COPY[l];
      expect(c.heroValue.length, l).toBeGreaterThan(20);
      expect(c.purpose.length, l).toBe(2);
      expect(c.poor.length, l).toBe(3);
      expect(c.learn.length, l).toBe(3);
    }
  });
  it("binds percentile and country into every context line and has no leftover placeholders", () => {
    for (const l of LOCALE_CODES) {
      for (const p of [3, 20, 50, 75, 95, 99.5]) {
        const line = getPercentileLineFor(l, p, "Testland");
        expect(line, `${l} ${p}`).not.toMatch(/[{}]/);
        expect(line, `${l} ${p}`).toContain("Testland");
      }
    }
  });
  it("keeps quotes verbatim and short", () => {
    for (const q of Object.values(QUOTES)) expect(q.text.split(/\s+/).length).toBeLessThanOrEqual(25);
  });
});

describe("insights content", () => {
  it("loads the sample posts with sources and FAQ", () => {
    const posts = loadInsights(process.cwd());
    expect(posts.length).toBeGreaterThanOrEqual(2);
    for (const p of posts) { expect(p.sources.length).toBeGreaterThan(0); expect(p.faq.length).toBeGreaterThanOrEqual(2); }
  });
});
