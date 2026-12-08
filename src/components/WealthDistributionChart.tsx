"use client";

import { useLanguage, useDictionary } from "@/components/LanguageProvider";
import { UI_COPY } from "@family/i18n/ui-copy";
import { fmtNumber, fmtPercent, intlLocale } from "@family/lib/format";
import type { LocaleCode } from "@family/i18n/locales";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type CountryData, getWealthThresholds } from "@/data/wealth-data";
import { getDetailedShares, type DetailedWealthShares } from "@/data/detailed-shares";
import { formatCurrency } from "@/lib/format";
import { fromUSD } from "@/lib/currency";

interface WealthDistributionChartProps {
  readonly country: CountryData;
  readonly userPercentile: number | null;
}

type ZoomLevel = "overview" | "top10" | "top1";

interface BarSegment {
  readonly label: string;
  readonly populationPercent: number;
  readonly wealthShare: number;
  readonly color: string;
}

// Paul Tol qualitative palette — colorblind-safe
const COLORS = {
  bottom50: "#44AA99",
  middle40: "#88CCEE",
  next9: "#DDCC77",
  next09: "#CC6677",
  next009: "#AA4499",
  top001: "#882255",
};

function getSegments(shares: DetailedWealthShares, zoom: ZoomLevel): readonly BarSegment[] {
  if (zoom === "overview") {
    return [
      { label: "Bottom 50%", populationPercent: 50, wealthShare: shares.bottom50, color: COLORS.bottom50 },
      { label: "Middle 40%", populationPercent: 40, wealthShare: shares.middle40, color: COLORS.middle40 },
      { label: "Top 10–1%", populationPercent: 9, wealthShare: shares.next9, color: COLORS.next9 },
      { label: "Top 1–0.1%", populationPercent: 0.9, wealthShare: shares.next09, color: COLORS.next09 },
      { label: "Top 0.1–0.01%", populationPercent: 0.09, wealthShare: shares.next009, color: COLORS.next009 },
      { label: "Top 0.01%", populationPercent: 0.01, wealthShare: shares.top001, color: COLORS.top001 },
    ];
  }
  if (zoom === "top10") {
    return [
      { label: "Top 10–1%", populationPercent: 9, wealthShare: shares.next9, color: COLORS.next9 },
      { label: "Top 1–0.1%", populationPercent: 0.9, wealthShare: shares.next09, color: COLORS.next09 },
      { label: "Top 0.1–0.01%", populationPercent: 0.09, wealthShare: shares.next009, color: COLORS.next009 },
      { label: "Top 0.01%", populationPercent: 0.01, wealthShare: shares.top001, color: COLORS.top001 },
    ];
  }
  return [
    { label: "Top 1–0.1%", populationPercent: 0.9, wealthShare: shares.next09, color: COLORS.next09 },
    { label: "Top 0.1–0.01%", populationPercent: 0.09, wealthShare: shares.next009, color: COLORS.next009 },
    { label: "Top 0.01%", populationPercent: 0.01, wealthShare: shares.top001, color: COLORS.top001 },
  ];
}

function formatPeopleCount(count: number, locale: LocaleCode, people: string): string {
  const compact = new Intl.NumberFormat(intlLocale(locale), { notation: "compact", maximumFractionDigits: 1 });
  return `~${compact.format(Math.round(count))} ${people}`;
}

function formatPerPerson(wealthShare: number, populationPercent: number, locale: LocaleCode): string {
  if (wealthShare <= 0) return "net debt";
  const ratio = wealthShare / populationPercent;
  if (ratio >= 100) return `${fmtNumber(locale, Math.round(ratio))}x`;
  if (ratio >= 10) return `${fmtNumber(locale, ratio, 0)}x`;
  if (ratio >= 1) return `${fmtNumber(locale, ratio, 1)}x`;
  return `${fmtNumber(locale, ratio, 2)}x`;
}

export default function WealthDistributionChart({
  country,
  userPercentile,
}: WealthDistributionChartProps) {
  const { locale } = useLanguage();
  const ui = UI_COPY[locale];
  const t = useDictionary();
  const [zoom, setZoom] = useState<ZoomLevel>("overview");
  const [expandedLabels, setExpandedLabels] = useState<ReadonlySet<string>>(new Set());

  const shares = getDetailedShares(country);
  const segments = useMemo(() => getSegments(shares, zoom), [shares, zoom]);

  // Determine which segment the user falls into based on their percentile
  const userSegmentLabel = useMemo(() => {
    if (userPercentile == null) return null;
    if (userPercentile < 50) return "Bottom 50%";
    if (userPercentile < 90) return "Middle 40%";
    if (userPercentile < 99) return "Top 10–1%";
    if (userPercentile < 99.9) return "Top 1–0.1%";
    if (userPercentile < 99.99) return "Top 0.1–0.01%";
    return "Top 0.01%";
  }, [userPercentile]);

  // Approximate adult (20+) fraction — varies by country (75–85%), 78% is OECD average
  const populationAdults = country.population * 0.78;

  const thresholds = useMemo(() => getWealthThresholds(country), [country]);
  const cc = country.currency;

  /** Map a segment label to its entry threshold (USD), if applicable. */
  function getEntryThreshold(label: string): number | null {
    if (label === "Middle 40%") return thresholds.p50;
    if (label === "Top 10–1%") return thresholds.p90;
    if (label === "Top 1–0.1%") return thresholds.p99;
    if (label === "Top 0.1–0.01%") return thresholds.p999;
    if (label === "Top 0.01%") return thresholds.p9999;
    return null;
  }

  const maxWealth = useMemo(
    () => Math.max(...segments.map((s) => s.wealthShare)),
    [segments]
  );

  const maxPop = useMemo(
    () => Math.max(...segments.map((s) => s.populationPercent)),
    [segments]
  );

  const zoomOptions: { value: ZoomLevel; label: string }[] = [
    { value: "overview", label: "All groups" },
    { value: "top10", label: "Top 10%" },
    { value: "top1", label: "Top 1%" },
  ];

  function toggleExpand(label: string) {
    setExpandedLabels((prev) => {
      const next = new Set(prev);
      if (next.has(label)) {
        next.delete(label);
      } else {
        next.add(label);
      }
      return next;
    });
  }

  return (
    <div className="relative">
      {/* Zoom controls */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <span className="text-fg-muted text-xs mr-2">Zoom:</span>
        {zoomOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => { setZoom(opt.value); setExpandedLabels(new Set()); }}
            className={`
              px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer
               ${
                zoom === opt.value
                  ? "bg-accent/20 text-accent-text border border-accent/30"
                  : "bg-surface-raised text-fg/80 border border-hairline hover:text-fg"
              }
            `}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Chart rows */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {segments.map((seg, i) => {
            const clampedWealth = Math.max(0, seg.wealthShare);
            const wealthBarPct = maxWealth > 0 ? (clampedWealth / maxWealth) * 100 : 0;
            const popBarPct = (seg.populationPercent / maxPop) * 100;
            const peopleCount = Math.round(populationAdults * 1_000_000 * (seg.populationPercent / 100));
            const perPersonMultiple = formatPerPerson(seg.wealthShare, seg.populationPercent, locale);
            const isExpanded = expandedLabels.has(seg.label);
            const isUserSegment = seg.label === userSegmentLabel;

            return (
              <motion.div
                key={seg.label}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className={`
                  rounded-xl border transition-all duration-200
                   ${isUserSegment
                    ? "border-accent/50 bg-accent/5 ring-1 ring-accent/20"
                    : isExpanded
                      ? "border-hairline bg-surface-raised/80 shadow-lg"
                      : "border-hairline/50 bg-surface-raised/40 hover:bg-surface-raised/60"
                  }
                `}
              >
                {/* Clickable row */}
                <button
                  type="button"
                  onClick={() => toggleExpand(seg.label)}
                  aria-expanded={expandedLabels.has(seg.label)}
                  aria-label={`${seg.label}: ${fmtPercent(locale, seg.wealthShare, 1)} ${ui.ofWealth}. ${expandedLabels.has(seg.label) ? ui.hideDetails : ui.showDetails}`}
                  className="w-full text-left p-4 cursor-pointer"
                >
                  {/* Row header */}
                  <div className="flex items-baseline justify-between mb-3">
                    <div className="flex items-baseline gap-3">
                      <span className="text-fg text-sm font-semibold">
                        {seg.label}
                      </span>
                      {isUserSegment && (
                        <span className="text-accent-text text-[10px] font-semibold bg-accent/10 px-1.5 py-0.5 rounded-full">
                          You are here
                        </span>
                      )}
                      <span className="text-fg-muted text-xs hidden sm:inline">
                        {formatPeopleCount(peopleCount, locale, ui.people)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className="text-sm font-bold tabular-nums"
                        style={{ color: seg.color }}
                      >
                        {fmtPercent(locale, seg.wealthShare, 1)} {ui.ofWealth}
                      </span>
                      <span className="text-fg-muted text-xs tabular-nums hidden sm:inline">
                        {perPersonMultiple} {ui.averageSuffix}
                      </span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`text-fg-muted transition-transform duration-200 flex-shrink-0 ${isExpanded ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </div>
                  </div>

                  {/* Dual bars */}
                  <div className="space-y-1.5">
                    {/* Wealth bar */}
                    <div className="flex items-center gap-3">
                      <span className="text-fg-muted text-[10px] w-12 text-right flex-shrink-0">
                        Wealth
                      </span>
                      <div className="flex-1 h-5 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: seg.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(wealthBarPct, 1)}%` }}
                          transition={{ duration: 0.6, delay: i * 0.05, ease: "easeOut" as const }}
                        />
                      </div>
                      <span
                        className="text-xs font-semibold tabular-nums w-12 text-right flex-shrink-0"
                        style={{ color: seg.color }}
                      >
                        {fmtPercent(locale, seg.wealthShare, 1)}
                      </span>
                    </div>

                    {/* Population bar */}
                    <div className="flex items-center gap-3">
                      <span className="text-fg-muted text-[10px] w-12 text-right flex-shrink-0">
                        People
                      </span>
                      <div className="flex-1 h-3 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full opacity-40"
                          style={{ backgroundColor: seg.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.max(popBarPct, 0.5)}%` }}
                          transition={{ duration: 0.6, delay: i * 0.05 + 0.1, ease: "easeOut" as const }}
                        />
                      </div>
                      <span className="text-fg-muted text-[10px] tabular-nums w-12 text-right flex-shrink-0">
                        {seg.populationPercent}%
                      </span>
                    </div>
                  </div>
                </button>

                {/* Expandable detail panel */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" as const }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-1 border-t border-hairline/30">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                          <div>
                            <p className="text-fg-muted mb-0.5">{ui.peopleLabel}</p>
                            <p className="text-fg font-semibold tabular-nums">
                              {formatPeopleCount(peopleCount, locale, ui.people)}
                            </p>
                          </div>
                          <div>
                            <p className="text-fg-muted mb-0.5">{ui.populationShare}</p>
                            <p className="text-fg font-semibold tabular-nums">
                              {seg.populationPercent}%
                            </p>
                          </div>
                          <div>
                            <p className="text-fg-muted mb-0.5">{ui.perPersonShare}</p>
                            <p className="text-fg font-semibold tabular-nums">
                              {perPersonMultiple} {ui.averageSuffix}
                            </p>
                          </div>
                          <div>
                            <p className="text-fg-muted mb-0.5">{ui.concentration}</p>
                            <p className="text-fg font-semibold tabular-nums">
                              {ui.concentrationText.replace("{pct}", String(seg.populationPercent)).replace("{share}", fmtPercent(locale, seg.wealthShare, 1))}
                            </p>
                          </div>
                        </div>
                        {(() => {
                          const threshold = getEntryThreshold(seg.label);
                          if (threshold === null) return null;
                          return (
                            <p className="text-accent-text/80 text-xs mt-3">
                              {ui.entryThreshold}: ~{formatCurrency(fromUSD(threshold, cc), cc, true)}
                            </p>
                          );
                        })()}
                        {seg.populationPercent <= 0.01 && (
                          <p className="text-accent-text/80 text-xs mt-3 italic">
                            That&apos;s just {formatPeopleCount(peopleCount, locale, ui.people).replace("~", "")} controlling more wealth than the bottom half of the entire country.
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-5 text-xs text-fg/80">
        <div className="flex items-center gap-2">
          <div className="w-4 h-3 rounded-sm bg-white/5 overflow-hidden">
            <div className="w-full h-full rounded-sm" style={{ backgroundColor: COLORS.bottom50 }} />
          </div>
          <span>Wealth share</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-2 rounded-sm bg-white/5 overflow-hidden">
            <div className="w-full h-full rounded-sm opacity-40" style={{ backgroundColor: COLORS.bottom50 }} />
          </div>
          <span>{ui.populationShare}</span>
        </div>
        <span className="text-fg-muted">{t.map.groupHint}</span>
      </div>
    </div>
  );
}
