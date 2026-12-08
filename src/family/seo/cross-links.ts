/** Same-country links between the how* sites, read from each sister's /family.json. */
import { SITES, type SiteId } from "../sites";
import { LOCALE_CODES, type LocaleCode } from "../i18n/locales";
import { localePath } from "../i18n/urls";

export interface FamilyHeadline {
  readonly label: string;
  readonly value: number | string;
  readonly unit: string;
  readonly year: number;
}

export interface FamilyCountry {
  readonly iso2: string;
  readonly slug: string;
  readonly locales: readonly LocaleCode[];
  readonly headline: FamilyHeadline;
}

export interface FamilyIndex {
  readonly site: SiteId;
  readonly domain: string;
  readonly countries: readonly FamilyCountry[];
}

export interface CrossLink {
  readonly site: SiteId;
  readonly brand: string;
  readonly url: string;
  readonly headline: FamilyHeadline;
}

/**
 * One link per sister that publishes `slug`. The localized URL is used only
 * when the sister lists that locale; otherwise English. Sisters that do not
 * publish the country are skipped, so no link can point at a missing page.
 */
export function crossLinksFor(
  self: SiteId,
  slug: string,
  locale: LocaleCode,
  sisters: readonly FamilyIndex[],
): readonly CrossLink[] {
  return sisters
    .filter((s) => s.site !== self && s.site in SITES)
    .flatMap((s) => {
      const c = s.countries.find((x) => x.slug === slug);
      if (!c) return [];
      const loc: LocaleCode = c.locales.includes(locale) ? locale : "en";
      const info = SITES[s.site];
      return [{ site: s.site, brand: info.brand, url: `${info.url}${localePath(loc, `/${slug}`)}`, headline: c.headline }];
    });
}

export function isFamilyLocale(x: string): x is LocaleCode {
  return (LOCALE_CODES as readonly string[]).includes(x);
}

/** Parse a sister /family.json defensively; invalid input yields null. */
export function parseFamilyIndex(raw: unknown): FamilyIndex | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as { site?: unknown; domain?: unknown; countries?: unknown };
  if (typeof r.site !== "string" || !(r.site in SITES) || typeof r.domain !== "string" || !Array.isArray(r.countries)) return null;
  const countries = r.countries.flatMap((c: unknown): FamilyCountry[] => {
    const x = c as Partial<FamilyCountry>;
    if (typeof x?.slug !== "string" || typeof x.iso2 !== "string" || !Array.isArray(x.locales) || !x.headline) return [];
    return [{ iso2: x.iso2, slug: x.slug, locales: x.locales.filter(isFamilyLocale), headline: x.headline }];
  });
  return { site: r.site as SiteId, domain: r.domain, countries };
}
