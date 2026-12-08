import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { COUNTRIES, getCountryByIso2, getCountryBySlug } from "@family/i18n/countries";
import { LOCALE_CODES } from "@family/i18n/locales";
import { buildRedirects, legacyToNew, renderRedirectsFile, toPathname } from "@family/seo/redirects";
import { ALL_COUNTRY_MAP } from "@/data/countries-extended";
import { legacyIso2ToSlug } from "@/lib/legacy-countries";
import { getIncomePage } from "@/lib/income-page";
import { countrySlug, resolveCountryCode } from "@/lib/seo";
import { countryMetadata, homeMetadata, sectionMetadata } from "@/lib/page-meta";
import { REMOVED_SECTIONS, createSiteRouter, router } from "@/site.config";

const root = resolve(__dirname, "../..");
const legacy = readFileSync(resolve(root, "data/legacy-urls.txt"), "utf8").split("\n").filter(Boolean);
const iso2ToSlug = legacyIso2ToSlug(legacy);
const ctx = { router, iso2ToSlug, removedSections: REMOVED_SECTIONS };
const existing = new Set(router.routes().map((r) => r.url));

describe("slug <-> ISO mapping", () => {
  it("round-trips every published country", () => {
    const published = new Set(router.config.countrySlugs);
    const countries = COUNTRIES.filter((c) => published.has(c.slug));
    expect(countries.length).toBe(router.config.countrySlugs.length);
    for (const c of countries) {
      expect(countrySlug(c.iso2)).toBe(c.slug);
      expect(resolveCountryCode(c.slug)).toBe(c.iso2);
      expect(getCountryBySlug(c.slug)?.iso2).toBe(c.iso2);
    }
  });

  it("maps the colliding ISO codes to names, not locale codes", () => {
    expect(countrySlug("DE")).toBe("germany");
    expect(countrySlug("ES")).toBe("spain");
    expect(countrySlug("US")).toBe("united-states");
    expect(resolveCountryCode("us")).toBeNull();
    expect(resolveCountryCode("global")).toBeNull();
  });

  it("serves English and every localized variant of every country", () => {
    for (const slug of router.config.countrySlugs) {
      for (const loc of LOCALE_CODES) {
        const url = loc === "en" ? `/${slug}` : `/${loc}/${slug}`;
        expect(existing.has(url), url).toBe(true);
      }
    }
    expect(existing.has("/de/de")).toBe(false);
    expect(existing.has("/de")).toBe(true);
  });

  it("is pluggable: a smaller source shrinks the route list", () => {
    const small = createSiteRouter(() => COUNTRIES.filter((c) => c.iso2 === "DE"));
    expect(small.config.countrySlugs).toEqual(["germany"]);
    expect(small.resolve(["us"])).toBeNull();
    expect(small.resolve(["united-states"])).toBeNull();
  });
});

describe("legacy redirect map", () => {
  it("sends every legacy URL to an existing page, or leaves it 404 on purpose", () => {
    const outcomes = legacy.map((u) => ({ u, out: legacyToNew(toPathname(u), ctx) }));
    for (const { u, out } of outcomes) {
      if (out.kind === "redirect") expect(existing.has(out.to), `${u} -> ${out.to}`).toBe(true);
      else if (out.kind === "same") expect(existing.has(toPathname(u)), `${u} unchanged`).toBe(true);
      else {
        // intentional 404: only for a country that is no longer published
        const segs = toPathname(u).split("/").filter(Boolean);
        const code = segs[segs.length - 1];
        expect(iso2ToSlug[code] && !router.config.countrySlugs.includes(iso2ToSlug[code]), u).toBe(true);
      }
    }
  });

  it("covers the required examples", () => {
    const lines = buildRedirects(legacy, ctx).lines;
    expect(lines).toContain("/en/de /germany 301");
    expect(lines).toContain("/us /united-states 301");
    expect(lines).toContain("/fr/us /fr/united-states 301");
    expect(lines).toContain("/how-long/us /compare-countries 301");
    expect(lines).toContain("/de/how-long /de/compare-countries 301");
    expect(lines).toContain("/de/de /de/germany 301");
  });

  it("never redirects a locale home or an existing page", () => {
    const sources = buildRedirects(legacy, ctx).lines.map((l) => l.split(" ")[0]);
    for (const loc of LOCALE_CODES.filter((l) => l !== "en")) expect(sources).not.toContain(`/${loc}`);
    for (const s of sources) expect(existing.has(s), s).toBe(false);
  });

  it("stays within the Workers limits and has no dynamic rules", () => {
    const lines = buildRedirects(legacy, ctx).lines;
    expect(lines.length).toBeLessThanOrEqual(2000);
    expect(lines.filter((l) => /[:*]/.test(l))).toHaveLength(0);
  });

  it("does not redirect a removed country", () => {
    const fewer = { router: createSiteRouter(() => COUNTRIES.filter((c) => c.iso2 !== "AT" && router.config.countrySlugs.includes(c.slug))), iso2ToSlug, removedSections: REMOVED_SECTIONS };
    const build = buildRedirects(legacy, fewer);
    expect(build.lines.some((l) => l.includes("austria"))).toBe(false);
    expect(build.gone).toEqual(expect.arrayContaining(["/at", "/de/at"]));
    expect(legacyToNew("/at", fewer)).toEqual({ kind: "gone" });
  });

  it("matches the committed public/_redirects", () => {
    const committed = readFileSync(resolve(root, "public/_redirects"), "utf8");
    expect(committed).toBe(renderRedirectsFile(buildRedirects(legacy, ctx)));
  });
});

describe("page metadata", () => {
  const title = (m: ReturnType<typeof homeMetadata>) => (m.title as { absolute: string }).absolute;

  it("localizes the country title with the in-country phrase", () => {
    expect(title(countryMetadata("fr", "united-states"))).toContain("aux États-Unis");
    expect(title(countryMetadata("de", "germany"))).toContain("in Deutschland");
    expect(title(countryMetadata("en", "united-states"))).toContain("in the United States");
    expect(title(countryMetadata("ja", "germany"))).toContain("ドイツで");
  });

  it("carries the brand exactly once on every page", () => {
    for (const loc of LOCALE_CODES) {
      const brand = (homeMetadata(loc).openGraph as { siteName: string }).siteName;
      const stem = brand.replace(/[\s?？]+$/u, "").toLowerCase();
      const titles = [
        title(homeMetadata(loc)),
        title(countryMetadata(loc, "germany")),
        ...router.config.sections.map((s) => title(sectionMetadata(loc, s))),
      ];
      for (const t of titles) expect(t.toLowerCase().split(stem).length - 1, `${loc}: ${t}`).toBe(1);
    }
  });

  it("emits 8 hreflang entries plus x-default on country pages", () => {
    const langs = countryMetadata("es", "germany").alternates?.languages as Record<string, string>;
    expect(Object.keys(langs)).toHaveLength(9);
    expect(langs["x-default"]).toBe("https://howpoorami.org/germany");
    expect(langs.de).toBe("https://howpoorami.org/de/germany");
    expect(countryMetadata("es", "germany").alternates?.canonical).toBe("https://howpoorami.org/es/germany");
  });
});

describe("coverage and grammar-free metadata", () => {
  const title = (m: ReturnType<typeof homeMetadata>) => (m.title as { absolute: string }).absolute;

  it("publishes every income country and every wealth country", () => {
    const slugs = new Set(router.config.countrySlugs);
    expect(slugs.size).toBeGreaterThanOrEqual(160);
    for (const c of ["AU", "BR", "CL", "CZ", "JP", "MX", "NZ", "SG", "LU"]) {
      expect(slugs.has(getCountryByIso2(c)?.slug ?? ""), c).toBe(true);
    }
    for (const code of Object.keys(ALL_COUNTRY_MAP).filter((c) => c !== "GLOBAL")) {
      expect(slugs.has(countrySlug(code)), code).toBe(true);
    }
  });

  it("page model parity: a wealth country has both, an income-only country has only income", () => {
    expect(ALL_COUNTRY_MAP.DE).toBeDefined();
    expect(getIncomePage("DE")?.wealth).toBe(true);
    expect(ALL_COUNTRY_MAP.AU).toBeUndefined();
    expect(getIncomePage("AU")?.wealth).toBe(false);
    expect(Object.keys(ALL_COUNTRY_MAP).filter((c) => c !== "GLOBAL").every((c) => getIncomePage(c)?.wealth)).toBe(true);
  });

  it("uses grammar-free titles for countries without curated phrases, in every locale", () => {
    for (const loc of LOCALE_CODES) {
      for (const slug of ["australia", "luxembourg", "brazil"]) {
        const m = countryMetadata(loc, slug);
        const t = title(m);
        const name = getCountryBySlug(slug)?.forms[loc].name ?? "";
        expect(t, `${loc} ${slug}`).toContain(name);
        expect(t).not.toMatch(/undefined|\{|\}/);
        expect(String(m.description)).not.toMatch(/undefined|\{|\}/);
      }
    }
    expect(title(countryMetadata("fr", "australia"))).toContain("Australie");
    expect(title(countryMetadata("en", "australia"))).not.toMatch(/wealth/i);
    expect(title(countryMetadata("en", "germany"))).toContain("in Germany");
  });
});
