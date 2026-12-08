/**
 * The single route table for a how* site.
 *
 * URL scheme (P = English path; a localized page = `/{locale}` + P):
 *   /                      English home          /de            German home
 *   /germany               English country       /de/germany    German country
 *   /about                 English section       /de/about      German section
 *   /how-long/germany      English nested        /de/how-long/germany
 *
 * Next.js allows only one dynamic name at the root, so `app/[slug]` is a
 * dispatcher. `resolve()` is the typed decision it makes; `routes()` is the
 * only enumeration of URLs (static params, sitemap and redirects read it).
 */
import { DEFAULT_LOCALE, LOCALE_CODES, NON_DEFAULT_LOCALES, type LocaleCode } from "./locales";
import { localePath } from "./urls";

export type RouteKind = "home" | "section" | "country" | "nested-country";

export interface Route {
  readonly locale: LocaleCode;
  readonly kind: RouteKind;
  /** Default-locale (English) path, e.g. "/how-long/germany". */
  readonly path: string;
  /** Localized path, e.g. "/de/how-long/germany". */
  readonly url: string;
  readonly section?: string;
  readonly countrySlug?: string;
}

export interface RouterConfig {
  /** Top-level static page segments, e.g. "about", "how-long". */
  readonly sections: readonly string[];
  /** Sections that also have a `/{section}/{country}` page. */
  readonly nestedCountrySections: readonly string[];
  /** Slugs of every country that has published data. */
  readonly countrySlugs: readonly string[];
}

export interface Router {
  readonly config: RouterConfig;
  resolve(segments: readonly string[]): Route | null;
  routes(): readonly Route[];
  /** Params for `app/[slug]/page.tsx`: non-default locale homes + English country pages. */
  rootSlugParams(): { slug: string }[];
  /** Params for `app/[slug]/[child]/page.tsx`: locale + country. */
  localeCountryParams(): { slug: string; child: string }[];
  /** Params for `app/[slug]/<section>/page.tsx`: every non-default locale. */
  localeParams(): { slug: string }[];
  /** Params for `app/[slug]/<section>/[country]/page.tsx`. */
  localeNestedParams(): { slug: string; country: string }[];
  /** Params for `app/<section>/[country]/page.tsx` (English). */
  englishNestedParams(): { country: string }[];
}

export const RESERVED_SEGMENTS: readonly string[] = [
  "_next", "api", "data", "sitemap.xml", "robots.txt", "llms.txt", "404", "_not-found",
];

export function createRouter(config: RouterConfig): Router {
  const sections = new Set(config.sections);
  const nested = new Set(config.nestedCountrySections);
  const countries = new Set(config.countrySlugs);

  const blocked = new Set<string>([...LOCALE_CODES, ...config.sections, ...RESERVED_SEGMENTS]);
  const clashes = config.countrySlugs.filter((s) => blocked.has(s));
  if (clashes.length > 0) {
    throw new Error(`Country slugs collide with locale codes or reserved segments: ${clashes.join(", ")}`);
  }
  if (countries.size !== config.countrySlugs.length) {
    throw new Error("Duplicate country slug");
  }

  const make = (
    locale: LocaleCode,
    kind: RouteKind,
    path: string,
    extra: { section?: string; countrySlug?: string } = {},
  ): Route => ({ locale, kind, path, url: localePath(locale, path), ...extra });

  const routeList: readonly Route[] = LOCALE_CODES.flatMap((locale) => [
    make(locale, "home", "/"),
    ...config.sections.map((s) => make(locale, "section", `/${s}`, { section: s })),
    ...config.countrySlugs.map((c) => make(locale, "country", `/${c}`, { countrySlug: c })),
    ...config.nestedCountrySections.flatMap((s) =>
      config.countrySlugs.map((c) =>
        make(locale, "nested-country", `/${s}/${c}`, { section: s, countrySlug: c }),
      ),
    ),
  ]);

  function resolve(segments: readonly string[]): Route | null {
    const [first, ...tail] = segments;
    let locale: LocaleCode = DEFAULT_LOCALE;
    let rest: readonly string[] = segments;
    if (first !== undefined && (LOCALE_CODES as readonly string[]).includes(first)) {
      // English has no prefix: `/en/...` is not a route (it is redirected).
      if (first === DEFAULT_LOCALE) return null;
      locale = first as LocaleCode;
      rest = tail;
    }
    if (rest.length === 0) return make(locale, "home", "/");
    if (rest.length === 1) {
      const [seg] = rest;
      if (sections.has(seg)) return make(locale, "section", `/${seg}`, { section: seg });
      if (countries.has(seg)) return make(locale, "country", `/${seg}`, { countrySlug: seg });
      return null;
    }
    if (rest.length === 2 && nested.has(rest[0]) && countries.has(rest[1])) {
      return make(locale, "nested-country", `/${rest[0]}/${rest[1]}`, {
        section: rest[0],
        countrySlug: rest[1],
      });
    }
    return null;
  }

  return {
    config,
    resolve,
    routes: () => routeList,
    rootSlugParams: () => [
      ...config.countrySlugs.map((slug) => ({ slug })),
      ...NON_DEFAULT_LOCALES.map((slug) => ({ slug })),
    ],
    localeCountryParams: () =>
      NON_DEFAULT_LOCALES.flatMap((slug) => config.countrySlugs.map((child) => ({ slug, child }))),
    localeParams: () => NON_DEFAULT_LOCALES.map((slug) => ({ slug })),
    localeNestedParams: () =>
      NON_DEFAULT_LOCALES.flatMap((slug) => config.countrySlugs.map((country) => ({ slug, country }))),
    englishNestedParams: () => config.countrySlugs.map((country) => ({ country })),
  };
}
