"use client";

import { useCallback, useState } from "react";
import { ALL_COUNTRY_MAP, type AllCountryCode } from "@/data/countries-extended";
import ProvenanceBadge from "@/components/ProvenanceBadge";
import WealthInput from "@/components/WealthInput";
import WealthSections from "@/components/WealthSections";
import CountryCallouts from "@/components/CountryCallouts";
import { MedianCard } from "@/components/MedianCard";
import { useDictionary, useLanguage } from "@/components/LanguageProvider";
import { interpolate } from "@/lib/i18n/dictionary";
import { localizedCountryName } from "@family/i18n/countries";
import { localePath } from "@family/i18n/urls";
import { UI_COPY } from "@family/i18n/ui-copy";
import { fmtCurrency, fmtPercent } from "@family/lib/format";
import { CalculatorShell } from "@family/ui/CalculatorShell";
import { RankStrip } from "@family/ui/RankStrip";
import { ShareSheet } from "@family/ui/ShareSheet";
import { SITE_URL } from "@/site.config";

/** Wealth country page: same template as the income pages, wealth + income sections below. */
export default function WealthCountryPage({ code, slug }: { readonly code: AllCountryCode; readonly slug: string }) {
  const t = useDictionary();
  const { locale } = useLanguage();
  const ui = UI_COPY[locale];
  const [percentile, setPercentile] = useState<number | null>(null);
  const raw = ALL_COUNTRY_MAP[code];
  const name = localizedCountryName(code, locale, raw.name);
  const country = { ...raw, name };
  const onPercentile = useCallback((p: number | null) => setPercentile(p), []);

  const title = interpolate(t.incomePage.h1, { country: name });
  const top = percentile === null ? null : Math.max(0.1, 100 - percentile);
  const value = top === null ? "" : `${ui.topPercent} ${fmtPercent(locale, top, top < 10 ? 1 : 0)}`;
  const sentence = percentile === null ? "" : interpolate(t.input.resultWealthTemplate, { country: name });
  const shareUrl = `${SITE_URL}${localePath(locale, `/${slug}`)}`;

  return (
    <main className="pb-16 pt-8 text-base sm:pt-12 sm:text-[1.0625rem]">
      <div className="container-page">
        <header className="mb-12 max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- static SVG flag */}
            <img src={`/family/flags/${code.toLowerCase()}.svg`} alt="" width={32} height={32} className="size-8 rounded-full" />
            <p className="text-label text-fg-muted">WID.world</p>
          </div>
          <h1 className="font-display text-4xl font-semibold text-balance text-fg sm:text-5xl">{title}</h1>
          <p className="text-lead mt-4">{t.home.heroSubtitle}</p>
          <ProvenanceBadge dataset="wid-wealth" />
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <CalculatorShell eyebrow={`1 · ${ui.stepAmount}`} privacy={ui.privacy}>
              <WealthInput country={country} onPercentileChange={onPercentile} />
            </CalculatorShell>
          </div>
          <div className="lg:col-span-6">
            <MedianCard
              ui={ui}
              countryName={name}
              medianValue={fmtCurrency(locale, raw.medianWealthPerAdult)}
              source={<span className="text-label text-fg-muted">WID.world</span>}
              result={percentile === null ? null : {
                value,
                sentence,
                extra: <RankStrip label={ui.percentileAxis} you={{ p: percentile, label: `${ui.you} · ${value}` }} markers={[{ p: 10, label: "P10" }, { p: 90, label: "P90" }, { p: 99, label: "P99" }]} />,
                actions: <ShareSheet url={shareUrl} title={title} text={`${ui.shareText}: ${sentence}`} imageUrl={`/og/${locale}/${slug}.png`} copy={ui} variant="primary" />,
              }}
            />
          </div>
        </div>
      </div>

      <div className="mt-16">
        <CountryCallouts country={country} name={name} />
        <WealthSections country={country} selectedCountry={code} userPercentile={percentile} />
      </div>
    </main>
  );
}
