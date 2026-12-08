"use client";

import ProvenanceBadge from "@/components/ProvenanceBadge";
import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { LazyMotion, domAnimation, m } from "framer-motion";
import { ALL_COUNTRY_MAP, type AllCountryCode, isAllCountryCode } from "@/data/countries-extended";
import { PURCHASING_POWER } from "@/data/purchasing-power";
import CountrySelector from "@/components/CountrySelector";
import CurrencySelector from "@/components/CurrencySelector";
import DataProvenanceBanner from "@/components/DataProvenanceBanner";
import WealthInput from "@/components/WealthInput";
import SourcesSection from "@/components/SourcesSection";
import ResponsiveChart from "@family/ui/ResponsiveChart";
import ErrorBoundary from "@family/ui/ErrorBoundary";
import { useGeoCountry } from "@/hooks/useGeoCountry";
import { useDictionary, useLanguage } from "@/components/LanguageProvider";
import { interpolate } from "@/lib/i18n/dictionary";
import { localizedCountryName } from "@family/i18n/countries";
import { localePath } from "@family/i18n/urls";
import { countrySlug } from "@/lib/country-slug";

import WealthDistributionChart from "@/components/WealthDistributionChart";
import WealthShareBars from "@/components/WealthShareBars";
import WealthHoardingChart from "@/components/WealthHoardingChart";
import PurchasingPowerChart from "@/components/PurchasingPowerChart";
import HistoricalEvolutionChart from "@/components/HistoricalEvolutionChart";
import StatisticsSection from "@/components/StatisticsSection";
import { CalculatorShell } from "@family/ui/CalculatorShell";
import { CountryCard, CountryGrid } from "@family/ui/CountryCard";
import { Faq } from "@family/ui/Faq";
import { Banknote } from "@family/icons";
import { UI_COPY } from "@family/i18n/ui-copy";
import { fmtCurrency } from "@family/lib/format";
import { getCountryByIso2 } from "@family/i18n/countries";
import { getIncomePage } from "@/lib/income-page";
import { getFaqContent } from "@/lib/i18n/content/faq";

const EXPLORE = ["US", "DE", "FR", "GB", "JP", "CN", "IN", "BR", "ZA", "NG", "MX", "ES"] as const;

interface HomeClientProps {
  readonly initialCountry?: AllCountryCode;
  /** Forwarded by `/lang/[locale]/...` routes; unused at runtime since the
   *  active locale is derived from the URL inside `LanguageProvider`. The
   *  prop exists so server pages can pass it through without TS errors. */
  readonly initialLocale?: string;
}

export default function HomeClient({ initialCountry }: HomeClientProps) {
  const [selectedCountry, setSelectedCountry] = useState<AllCountryCode>(initialCountry ?? "US");
  const [userPercentile, setUserPercentile] = useState<number | null>(null);
  const [globalCurrency, setGlobalCurrency] = useState("USD");
  const geoCountry = useGeoCountry();
  const t = useDictionary();
  const { locale } = useLanguage();
  const ui = UI_COPY[locale];
  const faq = getFaqContent(locale);

  // Auto-select country on first load based on geolocation (only if no initial country from URL)
  useEffect(() => {
    if (!initialCountry && geoCountry) {
      setSelectedCountry(geoCountry);
    }
  }, [geoCountry, initialCountry]);

  const isGlobal = selectedCountry === "GLOBAL";
  const rawCountry = ALL_COUNTRY_MAP[selectedCountry];
  // When Global is selected, override the currency with the user's choice.
  // We also localize the country name so headings in /lang/* routes show
  // the country in the active language (e.g. "美国" instead of "United States").
  const localizedName = localizedCountryName(
    selectedCountry,
    locale,
    rawCountry.name,
  );
  const country = isGlobal
    ? { ...rawCountry, currency: globalCurrency, name: localizedName }
    : { ...rawCountry, name: localizedName };

  const handlePercentileChange = useCallback((p: number | null) => {
    setUserPercentile(p);
  }, []);

  const handleCountrySelect = useCallback((code: string) => {
    if (isAllCountryCode(code)) {
      setSelectedCountry(code);
      // Don't reset percentile — WealthInput will recompute via currency conversion
    }
  }, []);

  const hasPurchasingPowerData = selectedCountry in PURCHASING_POWER;

  return (
    <LazyMotion features={domAnimation}>
    <main className="pt-6 sm:pt-10">
      {/* Hero: editorial header + calculator */}
      <section className="px-4 sm:px-6 lg:px-8 pt-4 pb-16">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14 mb-14">
            <header className="lg:col-span-5 lg:sticky lg:top-24">
              <p className="text-label text-fg-muted mb-4">WID.world · OECD</p>
              <h1 className="font-display text-5xl sm:text-6xl font-semibold text-fg text-balance" style={{ fontVariationSettings: '"SOFT" 60, "opsz" 144' }}>
                {t.home.h1}
              </h1>
              <p className="text-lead mt-5 max-w-[34ch]">{t.home.heroSubtitle}</p>
              <div className="mt-6"><DataProvenanceBanner /></div>
            </header>
            <div className="lg:col-span-7">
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
                <WealthInput country={country} onPercentileChange={handlePercentileChange} />
              </CalculatorShell>
            </div>
          </div>

          {/* Main Chart — Wealth Distribution */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="bg-surface-sunken/50 border border-hairline rounded-2xl p-4 sm:p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-fg font-semibold text-lg">
                  {interpolate(t.home.distributionTitle, {
                    flag: country.flag,
                    country: country.name,
                  })}
                </h2>
                <p className="text-fg-muted text-sm">
                  {t.home.distributionSubtitle}
                </p>
              </div>
              <div className="hidden sm:block text-right">
                <p className="text-fg-muted text-xs">
                  <span className="hidden md:inline">Hover over</span>
                  <span className="md:hidden">Tap</span> each group for details
                </p>
                <p className="text-fg-muted text-xs">
                  Zoom in to see the top
                </p>
              </div>
            </div>

            <WealthDistributionChart
              country={country}
              userPercentile={userPercentile}
            />
          </m.div>

          {/* Wealth Share Bars */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-8 bg-surface-sunken/50 border border-hairline rounded-2xl p-4 sm:p-6"
          >
            <h3 className="text-fg font-semibold text-lg mb-4">
              {interpolate(t.home.populationVsWealth, { country: country.name })}
            </h3>
            <WealthShareBars country={country} />
            <ProvenanceBadge dataset="wid-wealth" />
          </m.div>

        </div>
      </section>

      <hr className="section-divider" />

      {/* The Scale of Concentration */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--family-display)] text-3xl sm:text-4xl font-bold text-fg">
              {t.home.scaleOfConcentrationH2}
            </h2>
            <p className="text-fg/80 text-lg mt-4 max-w-2xl mx-auto">
              {t.home.scaleOfConcentrationLead}
            </p>
          </div>

          <div className="bg-surface-sunken/50 border border-hairline rounded-2xl p-4 sm:p-6">
            <ErrorBoundary>
              <ResponsiveChart aspectRatio={16 / 6} minHeight={300} maxHeight={450}>
                {({ width, height }) => (
                  <WealthHoardingChart
                    country={country}
                    width={width}
                    height={height}
                  />
                )}
              </ResponsiveChart>
            </ErrorBoundary>
          </div>
        </div>
      </section>

      <hr className="section-divider" />

      {/* Statistics Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <StatisticsSection country={country} />
          <ProvenanceBadge dataset="wid-wealth" />
          <ProvenanceBadge dataset="frankfurter-fx" />
        </div>
      </section>

      <hr className="section-divider" />

      {/* Historical Trends */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--family-display)] text-3xl sm:text-4xl font-bold text-fg">
              {t.home.centuryOfChangeH2}
            </h2>
            <p className="text-fg/80 text-lg mt-4 max-w-2xl mx-auto">
              {interpolate(t.home.centuryOfChangeLead, { country: country.name })}
            </p>
          </div>

          <div className="bg-surface-sunken/50 border border-hairline rounded-2xl p-4 sm:p-6 overflow-visible">
            <ErrorBoundary>
              <ResponsiveChart aspectRatio={16 / 9} minHeight={350} maxHeight={500}>
                {({ width, height }) => (
                  <HistoricalEvolutionChart
                    country={country}
                    width={width}
                    height={height}
                  />
                )}
              </ResponsiveChart>
            </ErrorBoundary>
            <ProvenanceBadge dataset="wid-wealth" />
          </div>
        </div>
      </section>

      {/* Wages vs. Cost of Living */}
      {hasPurchasingPowerData && (
        <section className="px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-[family-name:var(--family-display)] text-3xl sm:text-4xl font-bold text-fg">
                {t.home.wagesKeepingUpH2}
              </h2>
              <p className="text-fg/80 text-lg mt-4 max-w-2xl mx-auto">
                {t.home.wagesKeepingUpLead}
              </p>
            </div>

            <div className="bg-surface-sunken/50 border border-hairline rounded-2xl p-4 sm:p-6">
              <ErrorBoundary>
                <ResponsiveChart aspectRatio={16 / 9} minHeight={350} maxHeight={500}>
                  {({ width, height }) => (
                    <PurchasingPowerChart
                      countryCode={selectedCountry}
                      width={width}
                      height={height}
                    />
                  )}
                </ResponsiveChart>
              </ErrorBoundary>
            </div>
          </div>
        </section>
      )}


      {/* Cross-link to Compare Countries page */}
      {!isGlobal && (
        <section className="px-4 sm:px-6 lg:px-8 py-5">
          <div className="max-w-6xl mx-auto">
            <Link
              href={localePath(locale, "/compare-countries")}
              className="block bg-warning/8 border border-warning/20 rounded-2xl p-6 sm:p-8 text-center hover:bg-warning/12 hover:border-warning/30 transition-all duration-300"
            >
              <p className="text-fg/80 text-base sm:text-lg">
                {t.home.compareAcrossCountriesCta}
              </p>
              <span className="inline-block mt-3 text-warning text-sm font-medium">
                {t.home.compareAcrossCountriesCtaButton}
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* Sources */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-6xl mx-auto">
          <SourcesSection />
        </div>
      </section>

      {/* Explore countries */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-fg mb-8">{ui.exploreCountries}</h2>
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
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-fg mb-8">{ui.faq}</h2>
          <Faq items={faq.items.slice(0, 6)} />
        </div>
      </section>
    </main>
    </LazyMotion>
  );
}
