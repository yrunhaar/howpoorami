"use client";

import Link from "@family/ui/Link";
import { LazyMotion, domAnimation, m } from "framer-motion";
import type { AllCountryCode } from "@/data/countries-extended";
import { PURCHASING_POWER } from "@/data/purchasing-power";
import { useDictionary, useLanguage } from "@/components/LanguageProvider";
import { interpolate } from "@/lib/i18n/dictionary";
import { localePath } from "@family/i18n/urls";
import ProvenanceBadge from "@/components/ProvenanceBadge";
import SourcesSection from "@/components/SourcesSection";
import ResponsiveChart from "@family/ui/ResponsiveChart";
import ErrorBoundary from "@family/ui/ErrorBoundary";
import WealthDistributionChart from "@/components/WealthDistributionChart";
import WealthShareBars from "@/components/WealthShareBars";
import WealthHoardingChart from "@/components/WealthHoardingChart";
import PurchasingPowerChart from "@/components/PurchasingPowerChart";
import HistoricalEvolutionChart from "@/components/HistoricalEvolutionChart";
import StatisticsSection from "@/components/StatisticsSection";
import type { CountryData } from "@/data/wealth-data";

export interface WealthSectionsProps {
  readonly country: CountryData;
  readonly selectedCountry: AllCountryCode;
  readonly userPercentile: number | null;
}

/** Wealth charts and statistics for one country (or the global aggregate). */
export default function WealthSections({ country, selectedCountry, userPercentile }: WealthSectionsProps) {
  const t = useDictionary();
  const { locale } = useLanguage();
  const isGlobal = selectedCountry === "GLOBAL";
  const hasPurchasingPowerData = selectedCountry in PURCHASING_POWER;
  return (
    <LazyMotion features={domAnimation}>
      <div className="space-y-0">
        <section className="px-4 sm:px-6 lg:px-8 pb-16">
          <div className="max-w-6xl mx-auto w-full">
          {/* Main Chart — Wealth Distribution */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="chart-reveal bg-surface-sunken/50 border border-hairline rounded-2xl p-4 sm:p-6"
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
            className="mt-8 chart-reveal bg-surface-sunken/50 border border-hairline rounded-2xl p-4 sm:p-6"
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
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-fg">
              {t.home.scaleOfConcentrationH2}
            </h2>
            <p className="text-fg/80 text-lg mt-4 max-w-2xl mx-auto">
              {t.home.scaleOfConcentrationLead}
            </p>
          </div>

          <div className="chart-reveal bg-surface-sunken/50 border border-hairline rounded-2xl p-4 sm:p-6">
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
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-fg">
              {t.home.centuryOfChangeH2}
            </h2>
            <p className="text-fg/80 text-lg mt-4 max-w-2xl mx-auto">
              {interpolate(t.home.centuryOfChangeLead, { country: country.name })}
            </p>
          </div>

          <div className="chart-reveal bg-surface-sunken/50 border border-hairline rounded-2xl p-4 sm:p-6 overflow-visible">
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
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-fg">
                {t.home.wagesKeepingUpH2}
              </h2>
              <p className="text-fg/80 text-lg mt-4 max-w-2xl mx-auto">
                {t.home.wagesKeepingUpLead}
              </p>
            </div>

            <div className="chart-reveal bg-surface-sunken/50 border border-hairline rounded-2xl p-4 sm:p-6">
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
      </div>
    </LazyMotion>
  );
}
