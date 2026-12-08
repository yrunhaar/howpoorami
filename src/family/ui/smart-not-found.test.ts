import { describe, expect, it } from "vitest";
import { LOCALE_CODES } from "../i18n/locales";
import { crossLinksFor, type FamilyIndex } from "../seo/cross-links";
import { fill, removedCountryCopy, slugFromPath } from "./SmartNotFound";

describe("smart 404 helpers", () => {
  it("extracts the country slug after the locale prefix", () => {
    expect(slugFromPath("/brazil")).toBe("brazil");
    expect(slugFromPath("/de/brazil/")).toBe("brazil");
    expect(slugFromPath("/zh-cn/japan")).toBe("japan");
    expect(slugFromPath("/")).toBe("");
  });

  it("fills placeholders and leaves unknown ones", () => {
    expect(fill("a {x} b {y}", { x: "1" })).toBe("a 1 b {y}");
  });

  it("explains a removed country in every locale and site, with no placeholder left", () => {
    for (const site of ["howpoorami", "howgreenami", "howaffordable"] as const) {
      for (const locale of LOCALE_CODES) {
        const c = removedCountryCopy(site, locale, "Brazil");
        expect(c.title).toContain("Brazil");
        expect(c.body).toContain("Brazil");
        expect(`${c.title}${c.body}`).not.toMatch(/\{\w+\}/);
      }
    }
    expect(removedCountryCopy("howpoorami", "en", "Brazil").body).toBe(
      "We don't publish Brazil because no official, citable source for income and wealth exists yet.",
    );
  });

  it("links only to sisters that publish the country", () => {
    const green: FamilyIndex = {
      site: "howgreenami",
      domain: "howgreenami.org",
      countries: [{ iso2: "BR", slug: "brazil", locales: ["en", "de"], headline: { label: "CO2", value: 2.3, unit: "t", year: 2024 } }],
    };
    expect(crossLinksFor("howpoorami", "brazil", "de", [green])[0]?.url).toBe("https://howgreenami.org/de/brazil");
    expect(crossLinksFor("howpoorami", "japan", "en", [green])).toHaveLength(0);
  });
});
