import { describe, expect, it } from "vitest";
import { LANDINGS } from "@/lib/landings";
import { HOME_COPY } from "@/lib/i18n/content/home-copy";
import { getPercentileLineFor } from "@/lib/i18n/content/comedic";
import { QUOTES } from "@/lib/quotes";
import { LOCALE_CODES } from "@family/i18n/locales";
import { loadInsights } from "@family/insights/loader";

describe("intent landings (thin-page gate)", () => {
  it("has at least 12 pages with unique slugs, FAQ >= 5, a data table and >= 300 words", () => {
    expect(new Set(LANDINGS.map((l) => l.slug)).size).toBe(LANDINGS.length);
    expect(LANDINGS.length).toBeGreaterThanOrEqual(12);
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

describe("localized landings and About", () => {
  it("covers every landing in the 7 non-English locales with complete copy", async () => {
    const { landingCopy, NON_EN_LOCALES, LANDING_SLUGS } = await import("@/lib/landing-locale");
    const { ABOUT_COPY } = await import("@/lib/about-locale-copy");
    expect(NON_EN_LOCALES).toHaveLength(7);
    expect(new Set(LANDING_SLUGS)).toEqual(new Set(LANDINGS.map((l) => l.slug)));
    for (const loc of NON_EN_LOCALES) {
      for (const slug of LANDING_SLUGS) {
        const c = landingCopy(loc, slug);
        expect(c.every((s) => s.trim().length > 5), `${loc}/${slug}`).toBe(true);
        expect(c[1].length, `${loc}/${slug} description`).toBeLessThanOrEqual(200);
      }
      const a = ABOUT_COPY[loc];
      expect(a.standards).toHaveLength(5);
      expect(JSON.stringify(a)).not.toMatch(/\{\{|undefined/);
    }
  });
});
