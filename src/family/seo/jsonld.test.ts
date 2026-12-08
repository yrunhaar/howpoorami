import { describe, expect, it } from "vitest";
import {
  article, assertOnePerType, breadcrumbList, dataCatalog, dataset, faqPage, licenceUrl, renderBlocks, validateBlock, type DatasetInput,
} from "./jsonld";

const ds: DatasetInput = {
  name: "WID wealth", description: "Wealth distribution", url: "https://x.org/data#wid", sourceUrl: "https://wid.world/data/",
  publisher: "World Inequality Lab", licence: "CC BY 4.0", citation: "WID.world (2026)", dateModified: "2026-12-08",
};

describe("jsonld", () => {
  it("dataset carries license, citation, isBasedOn and dateModified", () => {
    const d = validateBlock(dataset(ds));
    expect(d.license).toBe("https://creativecommons.org/licenses/by/4.0/");
    expect(d.citation).toBe("WID.world (2026)");
    expect(d.isBasedOn).toBe("https://wid.world/data/");
    expect(d.dateModified).toBe("2026-12-08");
    expect(d.distribution).toBeUndefined();
  });
  it("adds distribution only when given", () => {
    const d = dataset({ ...ds, distribution: [{ url: "https://x.org/a.csv", format: "text/csv" }] });
    expect(JSON.stringify(d)).toContain("DataDownload");
  });
  it("rejects a dataset without citation and any HowTo", () => {
    expect(() => validateBlock({ ...dataset(ds), citation: "" })).toThrow();
    expect(() => validateBlock({ "@context": "https://schema.org", "@type": "HowTo" })).toThrow(/HowTo/);
  });
  it("keeps unknown licences as text", () => {
    expect(licenceUrl("OECD Terms")).toBe("OECD Terms");
  });
  it("article requires citations", () => {
    const base = {
      headline: "H", description: "D", url: "https://x.org/guides/a", image: "https://x.org/og.png", datePublished: "2026-12-08",
      dateModified: "2026-12-08", authorName: "A", publisherName: "P", publisherLogo: "https://x.org/l.png", inLanguage: "en",
    };
    expect(() => validateBlock(article({ ...base, citations: [] }))).toThrow();
    expect(validateBlock(article({ ...base, citations: [{ title: "t", url: "https://a.org" }] }))["@type"]).toBe("Article");
  });
  it("allows at most one block per type", () => {
    const b = breadcrumbList([{ name: "Home", url: "https://x.org" }]);
    expect(() => assertOnePerType([b, b])).toThrow(/Duplicate/);
    expect(renderBlocks([b, faqPage([{ q: "q", a: "a" }]), dataCatalog({ name: "n", url: "https://x.org/data", description: "d", datasets: [ds] })])).toHaveLength(3);
  });
  it("escapes < in rendered output", () => {
    const [s] = renderBlocks([faqPage([{ q: "a</script>", a: "b" }])]);
    expect(s).not.toContain("</script>");
  });
});
