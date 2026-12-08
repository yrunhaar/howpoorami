import { describe, expect, it } from "vitest";
import type { ManifestEntry } from "./manifest";
import { buildSitemapIndex, buildSitemaps, lastmodOf } from "./sitemap";
import { buildRobots } from "./robots";
import { buildLlmsTxt } from "./llms";
import { buildPayloads, changedUrls, isValidKey } from "./indexnow";
import { crossLinksFor, parseFamilyIndex, type FamilyIndex } from "./cross-links";

const entry = (over: Partial<ManifestEntry>): ManifestEntry => ({
  key: "germany", kind: "country", path: "/germany", locales: ["en", "de"], indexable: true, lastmod: "2026-12-08", og: "own",
  title: "Germany", description: "d", datasets: [], facts: 5, words: 300, links: 4, ...over,
});

describe("sitemaps", () => {
  const files = buildSitemaps("https://howpoorami.org", [entry({}), entry({ key: "x", path: "/x", indexable: false })]);
  it("skips non-indexable and emits per-locale files with alternates", () => {
    expect(files.map((f) => f.name)).toEqual(["country-en.xml", "country-de.xml"]);
    expect(files[1].xml).toContain("https://howpoorami.org/de/germany");
    expect(files[1].xml).toContain('hreflang="x-default"');
    expect(files[0].xml).not.toContain("/x<");
  });
  it("index lists files with lastmod", () => {
    const idx = buildSitemapIndex("https://howpoorami.org", files);
    expect(idx).toContain("<sitemapindex");
    expect(idx).toContain("/sitemaps/country-en.xml</loc><lastmod>2026-12-08");
  });
  it("lastmod is the max provenance date, never now", () => {
    expect(lastmodOf(["2026-11-01", "2026-12-02"], "2026-10-01")).toBe("2026-12-02");
    expect(lastmodOf([], "2026-10-01", "2026-11-20")).toBe("2026-11-20");
  });
});

describe("robots, llms, indexnow", () => {
  it("robots allows search and lists the index", () => {
    const r = buildRobots("https://howpoorami.org");
    expect(r).toContain("Allow: /");
    expect(r).toContain("Sitemap: https://howpoorami.org/sitemap.xml");
  });
  it("llms.txt groups by section and omits non-indexable", () => {
    const t = buildLlmsTxt({
      name: "How poor am I?", siteUrl: "https://howpoorami.org", summary: "s",
      entries: [entry({}), entry({ key: "g", path: "/g", indexable: false })],
    });
    expect(t).toContain("## Countries");
    expect(t).toContain("(https://howpoorami.org/germany)");
    expect(t).not.toContain("/g)");
  });
  it("indexnow batches and diffs", () => {
    expect(changedUrls({ a: "1", b: "1" }, { a: "1", b: "2", c: "1" })).toEqual(["b", "c"]);
    const urls = Array.from({ length: 10_001 }, (_, i) => `https://h/${i}`);
    expect(buildPayloads("h", "k".repeat(10), urls)).toHaveLength(2);
    expect(isValidKey("short")).toBe(false);
  });
});

describe("cross-links", () => {
  const green: FamilyIndex = {
    site: "howgreenami", domain: "howgreenami.org",
    countries: [{ iso2: "DE", slug: "germany", locales: ["en", "de"], headline: { label: "CO2", value: 7.9, unit: "t", year: 2023 } }],
  };
  it("links only to countries the sister publishes, localised when listed", () => {
    expect(crossLinksFor("howpoorami", "germany", "de", [green])[0].url).toBe("https://howgreenami.org/de/germany");
    expect(crossLinksFor("howpoorami", "germany", "ja", [green])[0].url).toBe("https://howgreenami.org/germany");
    expect(crossLinksFor("howpoorami", "narnia", "en", [green])).toEqual([]);
    expect(crossLinksFor("howgreenami", "germany", "en", [green])).toEqual([]);
  });
  it("parses family.json defensively", () => {
    expect(parseFamilyIndex(null)).toBeNull();
    expect(parseFamilyIndex({ site: "nope", domain: "x", countries: [] })).toBeNull();
    expect(parseFamilyIndex({ ...green })?.countries).toHaveLength(1);
  });
});
