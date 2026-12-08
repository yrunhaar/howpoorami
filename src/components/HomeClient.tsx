"use client";

import { useState, useCallback, useEffect, type ReactNode } from "react";
import Link from "@family/ui/Link";
import { ALL_COUNTRY_MAP, type AllCountryCode, isAllCountryCode } from "@/data/countries-extended";
import CountrySelector from "@/components/CountrySelector";
import CurrencySelector from "@/components/CurrencySelector";
import WealthInput from "@/components/WealthInput";
import ProvenanceBadge from "@/components/ProvenanceBadge";
import { useGeoCountry } from "@/hooks/useGeoCountry";
import { useDictionary, useLanguage } from "@/components/LanguageProvider";
import { localizedCountryName, getCountryByIso2 } from "@family/i18n/countries";
import { localePath } from "@family/i18n/urls";
import { CalculatorShell } from "@family/ui/CalculatorShell";
import { CountryCard, CountryGrid } from "@family/ui/CountryCard";
import { Faq } from "@family/ui/Faq";
import { Banknote, ChevronRight } from "@family/icons";
import { UI_COPY } from "@family/i18n/ui-copy";
import { fmtCurrency } from "@family/lib/format";
import { getIncomePage } from "@/lib/income-page";
import { getFaqContent } from "@/lib/i18n/content/faq";
import { HOME_COPY } from "@/lib/i18n/content/home-copy";
import { PullQuote } from "@family/ui/PullQuote";
import { PurposeBlock } from "@family/ui/PurposeBlock";
import { QUOTES } from "@/lib/quotes";

const EXPLORE = ["US", "DE", "FR", "GB", "JP", "CN", "IN", "BR", "ZA", "NG", "MX", "ES"] as const;
const H2 = "font-display text-3xl font-semibold text-fg sm:text-4xl";

interface HomeClientProps {
  /** Forwarded by locale routes; the active locale is derived from the URL inside `LanguageProvider`. */
  readonly initialLocale?: string;
  /** Server-rendered "explore by topic" cards. */
  readonly topics?: ReactNode;
  /** Server-rendered "other ways to ask" row linking the intent landings. */
  readonly otherWays?: ReactNode;
}

/** Home: editorial hero with the calculator as the hero object, then countries, topics and FAQ. */
export default function HomeClient({ topics, otherWays }: HomeClientProps) {
  const [selectedCountry, setSelectedCountry] = useState<AllCountryCode>("US");
  const [globalCurrency, setGlobalCurrency] = useState("USD");
  const geoCountry = useGeoCountry();
  const t = useDictionary();
  const { locale } = useLanguage();
  const copy = HOME_COPY[locale];
  const ui = UI_COPY[locale];
  const faq = getFaqContent(locale);

  useEffect(() => {
    if (geoCountry) setSelectedCountry(geoCountry);
  }, [geoCountry]);

  const isGlobal = selectedCountry === "GLOBAL";
  const rawCountry = ALL_COUNTRY_MAP[selectedCountry];
  const localizedName = localizedCountryName(selectedCountry, locale, rawCountry.name);
  const country = isGlobal ? { ...rawCountry, currency: globalCurrency, name: localizedName } : { ...rawCountry, name: localizedName };
  const handleCountrySelect = useCallback((code: string) => {
    if (isAllCountryCode(code)) setSelectedCountry(code);
  }, []);
  const noop = useCallback(() => undefined, []);
  const globalMedian = ALL_COUNTRY_MAP.GLOBAL.medianWealthPerAdult;

  return (
    <main className="text-base sm:text-[1.0625rem]">
      <section className="container-page pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <header className="lg:col-span-6">
            <p className="text-label mb-5 text-fg-muted">{copy.eyebrow} · WID.world · World Bank PIP</p>
            <h1
              className="font-display font-semibold leading-[1.02] tracking-tight text-fg text-balance text-[clamp(2.75rem,5.5vw+1rem,6rem)]"
              style={{ fontVariationSettings: '"SOFT" 60, "opsz" 144' }}
            >
              {t.home.h1}
            </h1>
            <p className="mt-6 max-w-[36ch] text-xl leading-snug text-fg sm:text-2xl">{copy.heroValue}</p>
            <p className="mt-4 max-w-[52ch] leading-relaxed text-fg/80">{copy.heroSub}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
              <a href="#calculator" className="inline-flex min-h-11 items-center rounded-full bg-[color:var(--accent)] px-5 text-white hover:opacity-90">{copy.cta}</a>
              <a href="#what-we-mean-by-poor" className="text-accent-text underline underline-offset-2">{copy.ctaSecondary}</a>
            </p>
            <dl data-global-median className="mt-8 inline-flex flex-col gap-1 border-l-2 border-accent pl-4">
              <dt className="text-label text-fg-muted">{ui.globalMedian}</dt>
              <dd className="num font-display text-4xl font-semibold text-accent-text sm:text-5xl">{fmtCurrency(locale, globalMedian)}</dd>
            </dl>
            <ProvenanceBadge dataset="wid-wealth" />
          </header>
          <div id="calculator" className="scroll-mt-24 lg:col-span-6">
            <CalculatorShell eyebrow={`1 · ${ui.stepCountry}  /  2 · ${ui.stepAmount}`} privacy={ui.privacy}>
              <div className="mb-6 flex flex-col items-start gap-3">
                <CountrySelector selected={selectedCountry} onSelect={handleCountrySelect} />
                {isGlobal && (
                  <div className="flex items-center gap-2">
                    <Banknote size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" className="text-fg-muted" />
                    <CurrencySelector selected={globalCurrency} onSelect={setGlobalCurrency} />
                  </div>
                )}
              </div>
              <WealthInput country={country} onPercentileChange={noop} />
            </CalculatorShell>
            {!isGlobal && (
              <Link
                href={localePath(locale, `/${getCountryByIso2(selectedCountry)?.slug ?? ""}`)}
                className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent-text hover:underline"
              >
                {ui.viewCountry}: {localizedName}
                <ChevronRight size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {otherWays}
      <PurposeBlock heading={copy.purposeHeading} paragraphs={copy.purpose} learnHeading={copy.learnHeading} learn={copy.learn} />
      <PullQuote {...QUOTES.udhr} sourceLabel={copy.sourceLabel} />

      <section className="container-page border-t border-hairline py-16 sm:py-20">
        <h2 className={`${H2} mb-8`}>{ui.exploreCountries}</h2>
        <CountryGrid label={ui.exploreCountries}>
          {EXPLORE.map((iso) => {
            const model = getIncomePage(iso);
            const c = getCountryByIso2(iso);
            if (!model || !c || model.medianUsd === null) return null;
            return (
              <CountryCard
                key={iso}
                iso2={iso}
                name={c.forms[locale].name}
                href={localePath(locale, `/${c.slug}`)}
                stat={fmtCurrency(locale, model.medianUsd)}
                context={`${t.incomePage.statMedian} · ${model.year}`}
                cta={ui.viewCountry}
              />
            );
          })}
        </CountryGrid>
        <Link href={localePath(locale, "/compare-countries")} className="mt-6 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent-text hover:underline">
          {t.home.compareAcrossCountriesCtaButton}
          <ChevronRight size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        </Link>
      </section>

      <PullQuote {...QUOTES.wir2022} sourceLabel={copy.sourceLabel} />
      <PurposeBlock id="what-we-mean-by-poor" heading={copy.poorHeading} paragraphs={copy.poor} footer={<Link href={localePath(locale, "/about#what-we-believe")} className="text-accent-text underline underline-offset-2">{copy.beliefLink}</Link>} />
      <PullQuote {...QUOTES.mandela} sourceLabel={copy.sourceLabel} />

      {topics ? (
        <section className="container-page border-t border-hairline py-16 sm:py-20">
          <h2 className={`${H2} mb-8`}>{ui.topics}</h2>
          {topics}
        </section>
      ) : null}

      <section className="container-page border-t border-hairline pb-24 pt-16 sm:pt-20">
        <div className="max-w-3xl">
          <h2 className={`${H2} mb-8`}>{ui.faq}</h2>
          <Faq items={faq.items.slice(0, 6)} />
        </div>
      </section>
    </main>
  );
}
