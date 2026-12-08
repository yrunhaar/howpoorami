/**
 * URL builders that respect locale.
 *
 * URL convention:
 *   - English (default) lives at the URL root: `/`, `/us`, `/about`.
 *   - Other locales live directly under their code: `/es`, `/de/us`, `/zh-cn/about`.
 *
 * Country slugs are English kebab names (`/germany`, `/de/germany`), so they
 * can never collide with a locale code (`/de` is always the German home).
 * `i18n/routes.ts` asserts that at build time.
 *
 * `localePath()` is the single source of truth — call it everywhere a URL
 * is constructed.
 */

import { DEFAULT_LOCALE, LOCALE_CODES, type LocaleCode } from "./locales";

/**
 * Build a path for `locale` from a default-locale path like `/us` or `/`.
 *
 * Examples:
 *   localePath("en", "/")      -> "/"
 *   localePath("en", "/us")    -> "/us"
 *   localePath("es", "/")      -> "/es"
 *   localePath("es", "/us")    -> "/es/us"
 *   localePath("zh-cn", "/")   -> "/zh-cn"
 */
export function localePath(locale: LocaleCode, defaultPath: string): string {
  const path = defaultPath.startsWith("/") ? defaultPath : `/${defaultPath}`;
  if (locale === DEFAULT_LOCALE) {
    return path === "/" ? "/" : path;
  }
  if (path === "/") return `/${locale}`;
  return `/${locale}${path}`;
}

/**
 * Strip the `/{locale}` prefix from a path, returning the
 * default-locale equivalent and the detected locale.
 *
 *   stripLocale("/es/us")    -> { locale: "es", path: "/us" }
 *   stripLocale("/us")       -> { locale: "en", path: "/us" }
 *   stripLocale("/zh-cn")    -> { locale: "zh-cn", path: "/" }
 *   stripLocale("/de/about") -> { locale: "de", path: "/about" }
 *
 * Note: A bare segment like `/de` is interpreted as locale (German home),
 * because the dispatcher gives locale precedence over country for the
 * five conflicting codes.
 */
export function stripLocale(pathname: string): {
  readonly locale: LocaleCode;
  readonly path: string;
} {
  const trimmed = pathname.startsWith("/") ? pathname.slice(1) : pathname;
  if (trimmed.length === 0) {
    return { locale: DEFAULT_LOCALE, path: "/" };
  }
  const [first, ...rest] = trimmed.split("/");
  if ((LOCALE_CODES as readonly string[]).includes(first) && first !== DEFAULT_LOCALE) {
    const path = rest.length === 0 ? "/" : "/" + rest.join("/");
    return {
      locale: first as LocaleCode,
      path,
    };
  }
  return { locale: DEFAULT_LOCALE, path: pathname || "/" };
}

/** BCP-47 tag used in hreflang and `<html lang>`. */
export function hreflangTag(locale: LocaleCode): string {
  return locale === "zh-cn" ? "zh-CN" : locale;
}

/**
 * Build the `alternates.languages` block for Next.js metadata. Each entry
 * maps a BCP-47 language tag to the absolute URL of that language version
 * for the same logical page, plus `x-default` (the English page).
 *
 *   buildHreflangAlternates("https://howpoorami.org", "/")
 *     -> { en: "https://howpoorami.org/", es: "https://howpoorami.org/es", ..., "x-default": ... }
 */
export function buildHreflangAlternates(
  siteUrl: string,
  defaultPath: string,
  locales: readonly LocaleCode[] = LOCALE_CODES,
): Record<string, string> {
  const result: Record<string, string> = {};
  for (const locale of locales) {
    result[hreflangTag(locale)] = `${siteUrl}${localePath(locale, defaultPath)}`;
  }
  if (locales.includes(DEFAULT_LOCALE)) {
    result["x-default"] = `${siteUrl}${localePath(DEFAULT_LOCALE, defaultPath)}`;
  }
  return result;
}
