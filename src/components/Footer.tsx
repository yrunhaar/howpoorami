"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { CHROME } from "@family/i18n/chrome";
import { localePath } from "@family/i18n/urls";
import { SiteFooter, type FooterColumn, type FooterLink } from "@family/layout/SiteFooter";
import { LOCALES } from "@family/i18n/locales";
import { INSIGHT_LABELS } from "@family/insights/labels";
import { GUIDE_LABELS } from "@family/guides/labels";
import { DATA_PAGES } from "@family/i18n/data-pages";
import { LocaleMenu } from "@family/layout/LocaleMenu";

/** Build date stamped at module evaluation time (static export). */
const BUILD_DATE = new Date();

const KOFI_URL = "https://ko-fi.com/yrunhaar";

const SOURCES: readonly FooterLink[] = [
  { label: "WID.world", href: "https://wid.world", external: true },
  { label: "World Bank", href: "https://data.worldbank.org", external: true },
  { label: "OECD", href: "https://data.oecd.org", external: true },
  { label: "FRED / BIS", href: "https://fred.stlouisfed.org", external: true },
];

/** howpoorami's footer: the family SiteFooter fed with this site's links. */
export default function Footer() {
  const { locale, t, setLocale } = useLanguage();
  const chrome = CHROME[locale];
  const p = (path: string) => localePath(locale, path);

  // Plain links only (no keyword-chip blocks). Landing pages stay reachable via the sitemap and contextual links.
  const columns: readonly FooterColumn[] = [
    {
      title: chrome.dataMethod,
      links: [
        { href: p("/methodology"), label: t.footer.methodology },
        { href: p("/data"), label: DATA_PAGES[locale].data.h1 },
        { href: p("/compare-countries"), label: t.nav.compareCountries },
        { href: p("/map"), label: t.nav.map },
        { href: p("/guides"), label: GUIDE_LABELS[locale].guides },
        { href: p("/insights"), label: INSIGHT_LABELS[locale].insights },
      ],
    },
    {
      title: chrome.about,
      links: [
        { href: p("/about"), label: t.footer.about },
        { href: p("/faq"), label: t.footer.faq },
        { href: "https://github.com/yrunhaar/howpoorami", label: t.footer.github, external: true },
        { href: KOFI_URL, label: t.footer.support, external: true },
      ],
    },
  ];


  const formatted = new Intl.DateTimeFormat(LOCALES[locale].bcp47, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(BUILD_DATE);

  return (
    <SiteFooter
      siteId="howpoorami"
      locale={locale}
      siblingPath={p("/")}
      columns={columns}
      sources={SOURCES}
      language={<LocaleMenu locale={locale} label={chrome.language} onSelect={setLocale} up />}
      dataUpdated={
        <>
          {chrome.dataUpdated}{" "}
          <time dateTime={BUILD_DATE.toISOString().slice(0, 10)}>{formatted}</time>
        </>
      }
    />
  );
}
