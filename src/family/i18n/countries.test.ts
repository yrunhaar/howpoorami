import { describe, expect, it } from "vitest";
import { COUNTRIES } from "./countries";
import { LOCALE_CODES } from "./locales";

/** Top-level path segments the sites own; a country slug may not equal one. */
const RESERVED = [
  "about", "faq", "methodology", "map", "report", "how-long", "compare-countries",
  "sources", "api", "data", "_next", "sitemap.xml", "robots.txt", "llms.txt",
];

describe("COUNTRIES", () => {
  it("has no slug that collides with a locale code or reserved segment", () => {
    const blocked = new Set<string>([...LOCALE_CODES, ...RESERVED]);
    const clashes = COUNTRIES.filter((c) => blocked.has(c.slug));
    expect(clashes).toEqual([]);
  });

  it("has unique iso2, iso3 and slug", () => {
    expect(new Set(COUNTRIES.map((c) => c.iso2)).size).toBe(COUNTRIES.length);
    expect(new Set(COUNTRIES.map((c) => c.iso3)).size).toBe(COUNTRIES.length);
    expect(new Set(COUNTRIES.map((c) => c.slug)).size).toBe(COUNTRIES.length);
  });

  it("uses lowercase kebab-case ASCII slugs", () => {
    for (const c of COUNTRIES) expect(c.slug).toMatch(/^[a-z]+(-[a-z]+)*$/);
  });

  it("has name, in and of in all 8 locales for every country", () => {
    expect(COUNTRIES.length).toBeGreaterThanOrEqual(190);
    for (const c of COUNTRIES) {
      for (const loc of LOCALE_CODES) {
        const f = c.forms[loc];
        expect(f.name.length, `${c.iso2} ${loc} name`).toBeGreaterThan(0);
        expect(f.in.length, `${c.iso2} ${loc} in`).toBeGreaterThan(0);
        expect(f.of.length, `${c.iso2} ${loc} of`).toBeGreaterThan(0);
      }
    }
  });

  it("covers the union of the three sites, including LU", () => {
    const codes = new Set(COUNTRIES.map((c) => c.iso2));
    for (const code of ["LU", "DE", "US", "XK", "TW", "AU", "BR", "JP", "SG"]) expect(codes.has(code), code).toBe(true);
  });

  it("never renders undefined or an empty string in a name or phrase", () => {
    for (const c of COUNTRIES) {
      for (const loc of LOCALE_CODES) {
        for (const text of Object.values(c.forms[loc])) expect(text, `${c.iso2} ${loc}`).not.toMatch(/undefined|null|NaN/);
      }
    }
  });

  it("keeps the English slug derived from the English name for neutral countries", () => {
    for (const c of COUNTRIES.filter((x) => x.grammar === "neutral")) {
      expect(c.slug.replace(/-/g, ""), c.iso2).toBe(
        c.forms.en.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, ""),
      );
      expect(c.forms.en.in).toBe(c.forms.en.name);
    }
  });
});
