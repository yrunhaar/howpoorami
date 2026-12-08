"use client";

import ProvenanceBadge from "@/components/ProvenanceBadge";
import { useState, useMemo } from "react";
import { useDictionary, useLanguage } from "@/components/LanguageProvider";
import {
  ALL_COUNTRY_MAP,
  type AllCountryCode,
} from "@/data/countries-extended";
import { fmtCompactCurrency, fmtPercent } from "@family/lib/format";
import type { LocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { countrySlug } from "@/lib/country-slug";
import WorldMap from "@family/ui/WorldMap";
import { MAP_ARIA_LABEL } from "@/lib/i18n/provenance-labels";

type Metric = "top1" | "medianWealth" | "meanWealth";

const METRIC_CONFIG: Record<
  Metric,
  {
    readonly accessor: (c: (typeof ALL_COUNTRY_MAP)[AllCountryCode]) => number;
    readonly unit: string;
    readonly format: (v: number, locale: LocaleCode) => string;
    readonly scaleMin: number;
    readonly scaleMax: number;
    readonly stops: readonly string[];
  }
> = {
  top1: {
    accessor: (c) => c.wealthShares.top1,
    unit: "%",
    format: (v, locale) => fmtPercent(locale, v, 1),
    scaleMin: 15,
    scaleMax: 50,
    stops: ["#deebf7", "#88a4d4", "#d4a64a", "#A5404E"],
  },
  medianWealth: {
    accessor: (c) => c.medianWealthPerAdult,
    unit: "USD",
    format: (v, locale) => fmtCompactCurrency(locale, v),
    scaleMin: 1_000,
    scaleMax: 200_000,
    stops: ["#deefe5", "#7fb89c", "#88a4d4", "#3170A0"],
  },
  meanWealth: {
    accessor: (c) => c.meanWealthPerAdult,
    unit: "USD",
    format: (v, locale) => fmtCompactCurrency(locale, v),
    scaleMin: 5_000,
    scaleMax: 600_000,
    stops: ["#deefe5", "#7fb89c", "#88a4d4", "#3170A0"],
  },
};

export default function MapContent() {
  const { t, locale } = useLanguage();
  void useDictionary;
  const [metric, setMetric] = useState<Metric>("top1");

  const cfg = METRIC_CONFIG[metric];

  const dataByCountry = useMemo(() => {
    const out: Record<string, number> = {};
    for (const code of Object.keys(ALL_COUNTRY_MAP) as AllCountryCode[]) {
      if (code === "GLOBAL") continue;
      out[code] = cfg.accessor(ALL_COUNTRY_MAP[code]);
    }
    return out;
  }, [cfg]);

  const metricLabels: Record<Metric, string> = {
    top1: t.map.metricTop1,
    medianWealth: t.map.metricMedianWealth,
    meanWealth: t.map.metricMeanWealth,
  };

  return (
    <main className="container-page bg-surface text-fg pt-10 sm:pt-16 pb-24 text-base sm:text-[1.0625rem]">
      <article className="max-w-5xl">
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-balance mb-3">
          {t.map.title}
        </h1>
        <p className="text-fg/80 text-lg leading-relaxed mb-8 max-w-2xl">
          {t.map.subtitle}
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {(Object.keys(metricLabels) as Metric[]).map((m) => {
            const active = metric === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setMetric(m)}
                aria-pressed={active}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  active
                    ? "bg-accent text-white"
                    : "border border-hairline text-fg/80 hover:text-fg"
                }`}
              >
                {metricLabels[m]}
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-hairline bg-surface-raised shadow-card p-4 sm:p-6">
          <WorldMap
            dataByCountry={dataByCountry}
            scale={{
              min: cfg.scaleMin,
              max: cfg.scaleMax,
              stops: cfg.stops,
              noData: "var(--surface-sunken)",
            }}
            unit={cfg.unit}
            formatValue={(v: number) => cfg.format(v, locale)}
            hrefForCountry={(code) => localePath(locale, `/${countrySlug(code)}`)}
            noDataLabel={t.map.noDataLabel}
            ariaLabel={MAP_ARIA_LABEL[locale]}
            belowLabel={t.map.legendLow}
            aboveLabel={t.map.legendHigh}
          />
          <ProvenanceBadge dataset="wid-wealth" />
        </div>

        <p className="text-xs text-fg-muted mt-4 text-center">{t.map.source}</p>
      </article>
    </main>
  );
}
