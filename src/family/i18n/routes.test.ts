import { describe, expect, it } from "vitest";
import { LOCALE_CODES } from "./locales";
import { createRouter } from "./routes";

const router = createRouter({
  sections: ["about", "how-long"],
  nestedCountrySections: ["how-long"],
  countrySlugs: ["germany", "united-states"],
});

describe("createRouter", () => {
  it("rejects a country slug equal to a locale code or section", () => {
    const make = (slug: string) =>
      createRouter({ sections: ["about"], nestedCountrySections: [], countrySlugs: [slug] });
    expect(() => make("de")).toThrow(/collide/);
    expect(() => make("zh-cn")).toThrow(/collide/);
    expect(() => make("about")).toThrow(/collide/);
  });

  it("resolves English and localized routes", () => {
    expect(router.resolve([])).toMatchObject({ locale: "en", kind: "home", url: "/" });
    expect(router.resolve(["de"])).toMatchObject({ locale: "de", kind: "home", url: "/de" });
    expect(router.resolve(["germany"])).toMatchObject({ locale: "en", kind: "country", url: "/germany" });
    expect(router.resolve(["de", "germany"])).toMatchObject({ locale: "de", kind: "country", url: "/de/germany" });
    expect(router.resolve(["fr", "how-long", "united-states"])).toMatchObject({
      kind: "nested-country",
      url: "/fr/how-long/united-states",
      countrySlug: "united-states",
    });
  });

  it("returns null for unknown, locale-as-country and /en-prefixed paths", () => {
    expect(router.resolve(["de", "de"])).toBeNull();
    expect(router.resolve(["en"])).toBeNull();
    expect(router.resolve(["en", "germany"])).toBeNull();
    expect(router.resolve(["narnia"])).toBeNull();
    expect(router.resolve(["how-long", "narnia"])).toBeNull();
  });

  it("enumerates every route once, for all 8 locales", () => {
    const routes = router.routes();
    const urls = routes.map((r) => r.url);
    expect(new Set(urls).size).toBe(urls.length);
    // home + 2 sections + 2 countries + 2 nested = 7 per locale
    expect(routes).toHaveLength(7 * LOCALE_CODES.length);
    expect(urls).toContain("/germany");
    expect(urls).toContain("/de/germany");
    expect(urls).not.toContain("/de/de");
    for (const r of routes) {
      const back = router.resolve(r.url.split("/").filter(Boolean));
      expect(back?.url).toBe(r.url);
    }
  });

  it("builds static params for the dispatcher routes", () => {
    expect(router.rootSlugParams()).toEqual(
      expect.arrayContaining([{ slug: "germany" }, { slug: "de" }, { slug: "zh-cn" }]),
    );
    expect(router.rootSlugParams()).not.toContainEqual({ slug: "en" });
    expect(router.localeCountryParams()).toContainEqual({ slug: "de", child: "germany" });
    expect(router.localeNestedParams()).toContainEqual({ slug: "ja", country: "united-states" });
    expect(router.englishNestedParams()).toEqual([{ country: "germany" }, { country: "united-states" }]);
  });
});
