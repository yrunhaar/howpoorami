"use client";

import { useState, type ReactNode } from "react";
import Link from "@family/ui/Link";
import { useGeoCountry } from "@/hooks/useGeoCountry";
import { useDictionary, useLanguage } from "@/components/LanguageProvider";
import { getCountryByIso2 } from "@family/i18n/countries";
import { localePath } from "@family/i18n/urls";
import { Faq } from "@family/ui/Faq";
import { PullQuote } from "@family/ui/PullQuote";
import { Reveal } from "@family/ui/motion/Reveal";
import { UI_COPY } from "@family/i18n/ui-copy";
import { fmtCurrency } from "@family/lib/format";
import { getIncomePage } from "@/lib/income-page";
import { getFaqContent } from "@/lib/i18n/content/faq";
import { HOME_COPY } from "@/lib/i18n/content/home-copy";
import { HOME_BROADSHEET } from "@/lib/i18n/content/home-broadsheet";
import { INCOME_CALC } from "@/lib/landings-i18n/income-calc";
import { QUOTES } from "@/lib/quotes";
import { HomeHero, type HeroState } from "@/components/home/HomeHero";
import { BillionaireSection } from "@/features/billionaires";
import { Chapter } from "@/components/home/Chapter";

const EXPLORE = ["US", "DE", "FR", "GB", "JP", "CN", "IN", "BR", "ZA", "NG", "MX", "ES"] as const;

interface HomeClientProps {
  /** Forwarded by locale routes; the active locale is derived from the URL inside `LanguageProvider`. */
  readonly initialLocale?: string;
  /** Server-rendered "explore by topic" links (guides and insights). */
  readonly topics?: ReactNode;
}

/** Broadsheet home: hero + sentence calculator, charts, pull quote, billionaire slot, then short chapters. */
export default function HomeClient({ topics }: HomeClientProps) {
  const geo = useGeoCountry();
  const [hero, setHero] = useState<HeroState | null>(null);
  const t = useDictionary();
  const { locale } = useLanguage();
  const copy = HOME_COPY[locale];
  const bs = HOME_BROADSHEET[locale];
  const ui = UI_COPY[locale];
  const faq = getFaqContent(locale);
  const full = INCOME_CALC[locale].full.replace(/\s*\{country\}\s*/, " ").trim();

  return (
    <main id="main" className="flex-1">
      <HomeHero locale={locale} h1={t.home.h1} copy={bs} geo={geo} viewCountry={full} onHeroChange={setHero} />
      <PullQuote {...QUOTES.wir2022} sourceLabel={copy.sourceLabel} />
      <BillionaireSection hero={hero ?? undefined} />

      <Chapter no="02" id="what-we-mean-by-poor" title={copy.poorHeading}>
        <p className="m-0 max-w-[62ch] text-lg leading-relaxed text-fg-muted">{copy.poor[0]}</p>
        <Link href={localePath(locale, "/about#what-we-believe")} className="link-draw mt-4 inline-block text-sm font-semibold text-accent-text">
          {copy.beliefLink} →
        </Link>
      </Chapter>

      <Chapter no="03" title={ui.exploreCountries}>
        <ul className="grid gap-x-10 border-t border-hairline sm:grid-cols-2 lg:grid-cols-3">
          {EXPLORE.map((iso) => {
            const model = getIncomePage(iso);
            const c = getCountryByIso2(iso);
            if (!model || !c || model.medianUsd === null) return null;
            return (
              <li key={iso} className="border-b border-hairline">
                <Link href={localePath(locale, `/${c.slug}`)} className="group flex items-baseline justify-between gap-4 py-4 no-underline">
                  <span className="font-medium text-fg group-hover:text-accent-text">{c.forms[locale].name}</span>
                  <span className="num font-display text-xl text-fg-muted">{fmtCurrency(locale, model.medianUsd)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-xs text-fg-subtle">{t.incomePage.statMedian}</p>
        <Link href={localePath(locale, "/compare-countries")} className="link-draw mt-4 inline-block text-sm font-semibold text-accent-text">
          {t.home.compareAcrossCountriesCtaButton}
        </Link>
      </Chapter>

      {topics ? <Chapter no="04" title={ui.topics}>{topics}</Chapter> : null}

      <Chapter no={topics ? "05" : "04"} title={ui.faq}>
        <Reveal className="max-w-3xl">
          <Faq items={faq.items.slice(0, 6)} />
        </Reveal>
      </Chapter>
    </main>
  );
}
