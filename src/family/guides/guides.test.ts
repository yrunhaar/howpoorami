import { describe, expect, it } from "vitest";
import { checkReferences, splitCites } from "./references";
import { parseGuide, relatedGuides, tocOf, type Guide } from "./loader";

const src = (n: number) => ({ title: `Source ${n}`, publisher: "Pub", url: `https://example.org/${n}`, accessed: "2026-12-08" });

const fm = (body: string, extra = "") => `---
title: "How is wealth inequality measured in practice?"
seoTitle: "How is wealth inequality measured?"
description: "A plain-language guide to the Gini coefficient, top shares and the data behind wealth inequality figures."
short: "Measuring inequality"
topic: "Methods"
inShort: "Wealth inequality is measured with shares of the total held by top groups and with the Gini coefficient."
date: "2026-12-08"
reviewed: "2026-12-08"
faq:
  - { q: "What is a Gini coefficient?", a: "A number from 0 to 1 summarising how unequal a distribution is." }
  - { q: "Why do sources differ?", a: "They use different data, concepts and years of coverage." }
sources:
  - { title: "Source 1", publisher: "Pub", url: "https://example.org/1", accessed: "2026-12-08" }
  - { title: "Source 2", publisher: "Pub", url: "https://example.org/2", accessed: "2026-12-08" }
cta: { label: "Try the calculator", href: "/" }
${extra}---
${body}`;

describe("references", () => {
  it("accepts matching cites and links", () => {
    expect(checkReferences("A [[1]] and [x](https://example.org/2) [[2]]", [src(1), src(2)])).toEqual([]);
  });
  it("flags unknown cites, uncited sources and undeclared inline links", () => {
    const e = checkReferences("A [[3]] and [x](https://other.org/a)", [src(1)]);
    expect(e).toHaveLength(3);
    expect(e.join("|")).toMatch(/no source/);
    expect(e.join("|")).toMatch(/never cited/);
    expect(e.join("|")).toMatch(/not in sources/);
  });
  it("splits cites for rendering", () => {
    expect(splitCites("a [[1]] b")).toEqual([{ kind: "text", value: "a " }, { kind: "cite", n: 1 }, { kind: "text", value: " b" }]);
  });
});

describe("guide parsing", () => {
  const body = "## One\ntext [[1]]\n## Two\nmore [[2]]\n";
  it("parses a valid guide with toc and reading time", () => {
    const g = parseGuide("demo", fm(body));
    expect(g.toc.map((t) => t.id)).toEqual(["one", "two"]);
    expect(g.minutes).toBeGreaterThanOrEqual(1);
    expect(g.draft).toBe(false);
  });
  it("throws on bad front matter, bad references and a missing toc", () => {
    expect(() => parseGuide("x", fm(body).replace("reviewed: \"2026-12-08\"", "reviewed: yesterday"))).toThrow(/reviewed/);
    expect(() => parseGuide("x", fm("## One\n[[1]]\n## Two\n"))).toThrow(/never cited/);
    expect(() => parseGuide("x", fm("## Only\n[[1]] [[2]]\n"))).toThrow(/table of contents/);
  });
  it("ignores headings inside code fences", () => {
    expect(tocOf("```\n## no\n```\n## yes")).toEqual([{ id: "yes", text: "yes" }]);
  });
  it("related guides prefer explicit then fill", () => {
    const mk = (slug: string, related: string[] = []) => ({ ...parseGuide(slug, fm(body)), slug, related }) as Guide;
    const all = [mk("a", ["c"]), mk("b"), mk("c")];
    expect(relatedGuides(all, all[0], 2).map((g) => g.slug)).toEqual(["c", "b"]);
  });
});

describe("shipped content", () => {
  it("every guide in every locale validates, has at least 6 sources and matches the English sections", async () => {
    const { loadGuides } = await import("./loader");
    const { LOCALE_CODES } = await import("../i18n/locales");
    const english = loadGuides(process.cwd(), true);
    expect(english.length).toBeGreaterThanOrEqual(1);
    for (const g of english) expect(g.sources.length).toBeGreaterThanOrEqual(6);
    for (const locale of LOCALE_CODES.filter((l) => l !== "en")) {
      const translated = loadGuides(process.cwd(), true, locale);
      for (const g of translated) {
        expect(g.sources.map((s) => s.url)).toEqual(english.find((e) => e.slug === g.slug)?.sources.map((s) => s.url));
        expect(g.locale).toBe(locale);
      }
    }
  });

  it("guide JSON-LD uses the BCP47 tag from the locale table", async () => {
    const { guideJsonLd, GUIDE_LABELS_EN } = await import("./GuideArticle");
    const { loadGuides } = await import("./loader");
    const { LOCALES, LOCALE_CODES } = await import("../i18n/locales");
    const guide = loadGuides(process.cwd(), true)[0]!;
    const chrome = { siteUrl: "https://example.org", brand: "X", ogImage: "/og.png", logo: "/logo.png", labels: GUIDE_LABELS_EN };
    for (const locale of LOCALE_CODES) {
      expect(guideJsonLd(guide, chrome, locale)[0]).toMatchObject({ inLanguage: LOCALES[locale].bcp47 });
    }
    expect(guideJsonLd(guide, chrome, "zh-cn")[0]).toMatchObject({ inLanguage: "zh-CN" });
  });
});
