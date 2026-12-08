"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { localePath, stripLocale } from "@family/i18n/urls";
import { SiteHeader, type NavItem } from "@family/layout/SiteHeader";
import { isAllCountryCode } from "@/data/countries-extended";

/**
 * Home is "active" when the user is on the root or on a single-segment
 * country page (e.g. `/us`, `/de`, `/fr`). Not active for any other named
 * top-level page.
 */
function isHomePath(path: string): boolean {
  if (path === "/" || path === "") return true;
  const segments = path.split("/").filter(Boolean);
  if (segments.length !== 1) return false;
  return isAllCountryCode(segments[0].toUpperCase());
}

/** howpoorami's header: the family SiteHeader fed with this site's links. */
export default function Navigation() {
  const pathname = usePathname();
  const { locale, t, setLocale } = useLanguage();

  const stripped = stripLocale(pathname || "/").path;
  const isActive = (defaultPath: string) =>
    defaultPath === "/" ? isHomePath(stripped) : stripped.startsWith(defaultPath);

  // Four links (Broadsheet masthead); home is the wordmark.
  const items = [
    { defaultPath: "/compare-countries", label: t.nav.compareCountries },
    { defaultPath: "/map", label: t.nav.map },
    { defaultPath: "/report", label: t.nav.report },
    { defaultPath: "/methodology", label: t.footer.methodology },
  ];
  const nav: readonly NavItem[] = items.map((item) => ({
    href: localePath(locale, item.defaultPath),
    label: item.label,
    active: isActive(item.defaultPath),
  }));

  return (
    <SiteHeader
      siteId="howpoorami"
      locale={locale}
      homeHref={localePath(locale, "/")}
      siblingPath={localePath(locale, "/")}
      nav={nav}
      onLocaleChange={setLocale}
    />
  );
}
