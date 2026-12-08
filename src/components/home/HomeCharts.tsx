"use client";

import { useState } from "react";
import { Reveal } from "@family/ui/motion/Reveal";
import { fill } from "@/lib/landings-i18n/income-calc";
import type { IncomePageModel, PercentileResult } from "@/lib/income-page";
import { shareGroup } from "@/lib/home-viz";
import type { HomeBroadsheetCopy } from "@/lib/i18n/content/home-broadsheet";
import type { LocaleCode } from "@family/i18n/locales";
import { getCountryByIso2 } from "@family/i18n/countries";
import { TAX_COPY } from "@/features/tax/copy";
import { taxFor } from "@/features/tax/data";
import { TaxRateChart } from "@/features/tax/TaxRateChart";
import { LadderChart } from "./LadderChart";
import { SharesChart } from "./SharesChart";

export interface HomeChartsProps {
  readonly model: IncomePageModel;
  readonly result: PercentileResult | null;
  readonly usd: number;
  readonly countryName: string;
  readonly copy: HomeBroadsheetCopy;
  readonly fmt: (n: number) => string;
  readonly fmtPct: (n: number) => string;
  readonly source: string;
  readonly iso: string;
  readonly locale: LocaleCode;
}

type Tab = "ladder" | "shares" | "tax";

/** Chapter 01: tabbed charts (income ladder, income shares) with draw-in on scroll. */
export function HomeCharts({ model, result, usd, countryName, copy, fmt, fmtPct, source, iso, locale }: HomeChartsProps) {
  const taxCopy = TAX_COPY[locale];
  const taxIso = taxFor(iso) ? iso : "US";
  const taxEntry = taxFor(taxIso)!;
  const taxName = getCountryByIso2(taxIso)?.forms[locale].name ?? taxIso;
  const [tab, setTab] = useState<Tab>("ladder");
  const tabs: readonly { id: Tab; label: string }[] = model.shares
    ? [{ id: "ladder", label: copy.tabLadder }, { id: "shares", label: copy.tabShares }, { id: "tax", label: taxCopy.tab }]
    : [{ id: "ladder", label: copy.tabLadder }, { id: "tax", label: taxCopy.tab }];
  const active = tabs.some((t) => t.id === tab) ? tab : "ladder";
  const caption =
    active === "tax"
      ? fill(taxCopy.caption, { country: taxName })
      : fill(active === "ladder" ? copy.capLadder : copy.capShares, { country: countryName });
  return (
    <Reveal as="section" className="container-page pt-12" aria-labelledby="ch-01">
      <header className="grid gap-x-6 border-t border-fg pt-6 md:grid-cols-[64px_minmax(0,1fr)]">
        <span className="num text-sm font-semibold leading-[1.9] text-accent-text">01</span>
        <h2 id="ch-01" className="m-0 font-display text-3xl font-medium">{copy.chartH2}</h2>
        <p className="mt-4 max-w-[46ch] text-lg text-fg-muted md:col-start-2">{copy.chartDek}</p>
      </header>
      <figure className="m-0 mt-12 md:pl-[88px]">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <figcaption className="text-base font-semibold">{caption}</figcaption>
          {tabs.length > 1 ? (
            <div role="tablist" aria-label={copy.chartH2} className="flex gap-6">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active === t.id}
                  onClick={() => setTab(t.id)}
                  className={`cursor-pointer py-1.5 text-sm font-medium transition-[color,box-shadow] duration-300 ${
                    active === t.id ? "text-fg shadow-[inset_0_-2px_0_var(--accent)]" : "text-fg-subtle hover:text-fg"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <Reveal key={active} fade={false} className="min-h-[250px]">
          {active === "ladder" ? (
            <LadderChart model={model} usd={usd} youLabel={copy.you} fmt={fmt} ariaLabel={caption} />
          ) : active === "tax" ? (
            <>
              {taxIso !== iso ? <p className="mb-4 text-sm text-fg-subtle">{fill(taxCopy.fallback, { country: countryName, other: taxName })}</p> : null}
              <TaxRateChart entry={taxEntry} copy={taxCopy} fmtPct={fmtPct} fmtGap={(n) => fmtPct(n).replace("%", "")} />
            </>
          ) : model.shares ? (
            <SharesChart
              shares={model.shares}
              labels={copy.groups}
              youGroup={result ? shareGroup(result) : -1}
              youLabel={copy.you}
              fmtPct={fmtPct}
            />
          ) : null}
        </Reveal>
        <p className="mt-4 text-xs text-fg-subtle">
          {active === "tax" ? `${taxEntry.source}, ${taxEntry.year}. ${taxCopy.note}` : `${source}, ${model.year}. ${copy.note}`}
        </p>
      </figure>
    </Reveal>
  );
}
