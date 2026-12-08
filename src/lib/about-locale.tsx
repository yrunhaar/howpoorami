/** Localized About page for the non-English locales, rendered with the same family AboutPage template as English. */
import type { Metadata } from "next";
import { AboutPage, type AboutSection } from "@family/ui/AboutPage";
import { PullQuote } from "@family/ui/PullQuote";
import { buildMetadata } from "@family/seo/metadata";
import type { LocaleCode } from "@family/i18n/locales";
import { HOME_COPY } from "@/lib/i18n/content/home-copy";
import { ABOUT_COPY } from "@/lib/about-locale-copy";
import { getDictionary } from "@/lib/i18n";
import { fill } from "@/lib/landings-i18n/income-calc";
import { QUOTES } from "@/lib/quotes";
import { REPO_URL, SITE_OG_IMAGE, SITE_URL, publisher } from "@/site.config";

type NonEn = Exclude<LocaleCode, "en">;
const DEFAULT_PUBLISHER = "an independent, non-commercial project";

export function aboutMetadata(locale: NonEn): Metadata {
  const c = ABOUT_COPY[locale];
  return buildMetadata({ siteUrl: SITE_URL, brand: getDictionary(locale).meta.siteName, locale, defaultPath: "/about", title: c.title, description: c.description, ogImage: `/og/${locale}/about.png` });
}

export default function AboutLocale({ locale }: { readonly locale: NonEn }) {
  const c = ABOUT_COPY[locale];
  const poor = HOME_COPY[locale];
  const who = publisher === DEFAULT_PUBLISHER ? c.publisher : publisher;
  const v = { publisher: who, repo: REPO_URL, url: `${SITE_URL}/${locale}/about` };
  const sections: readonly AboutSection[] = [
    { id: "mission", heading: c.h.mission, paragraphs: [c.mission] },
    { id: "what-we-mean-by-poor", heading: poor.poorHeading, paragraphs: poor.poor },
    { id: "what-we-believe", heading: c.h.believe, paragraphs: [c.believe], extra: <PullQuote {...QUOTES.mandela} sourceLabel={c.source} /> },
    { id: "who", heading: c.h.who, paragraphs: [fill(c.who, v)] },
    { id: "editorial-standards", heading: c.h.standards, bullets: c.standards },
    { id: "sources", heading: c.h.sources, bullets: c.sourcesList, paragraphs: [c.sourcesNote] },
    { id: "corrections", heading: c.h.corrections, paragraphs: [fill(c.corrections, v)] },
    { id: "independence", heading: c.h.independence, paragraphs: [c.independence] },
    { id: "privacy", heading: c.h.privacy, paragraphs: [c.privacy] },
    { id: "cite", heading: c.h.cite, paragraphs: [fill(c.cite, v)] },
  ];
  return (
    <AboutPage
      locale={locale} siteUrl={SITE_URL} brand={getDictionary(locale).meta.siteName} homeLabel={c.home} title={c.title} description={c.description} inShort={c.description}
      sections={sections} logo={`${SITE_URL}${SITE_OG_IMAGE}`} sameAs={[REPO_URL, "https://howgreenami.org", "https://howaffordable.org"]}
    />
  );
}
