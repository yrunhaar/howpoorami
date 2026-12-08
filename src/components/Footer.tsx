"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { CHROME } from "@family/i18n/chrome";
import { localePath } from "@family/i18n/urls";
import { SiteFooter, type FooterColumn, type FooterLink } from "@family/layout/SiteFooter";
import { LOCALES } from "@family/i18n/locales";
import { INSIGHT_LABELS } from "@family/insights/labels";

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
  const { locale, t } = useLanguage();
  const chrome = CHROME[locale];
  const p = (path: string) => localePath(locale, path);

  const columns: readonly FooterColumn[] = [
    {
      title: chrome.explore,
      links: [
        { href: p("/"), label: t.nav.home },
        { href: p("/compare-countries"), label: t.nav.compareCountries },
        { href: p("/map"), label: t.nav.map },
        { href: p("/report"), label: t.nav.report },
        { href: p("/insights"), label: INSIGHT_LABELS[locale].insights },
      ],
    },
    {
      title: chrome.dataMethod,
      links: [
        { href: p("/methodology"), label: t.footer.methodology },
        { href: p("/faq"), label: t.footer.faq },
      ],
    },
    {
      title: chrome.about,
      links: [
        { href: p("/about"), label: t.footer.about },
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
      dataUpdated={
        <>
          {chrome.dataUpdated}{" "}
          <time dateTime={BUILD_DATE.toISOString().slice(0, 10)}>{formatted}</time>
        </>
      }
    />
  );
}
