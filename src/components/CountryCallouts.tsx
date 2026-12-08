"use client";

import ProvenanceBadge from "@/components/ProvenanceBadge";
import { useLanguage } from "@/components/LanguageProvider";
import { CALLOUT_COPY } from "@/lib/i18n/content/country-callouts";
import { fill } from "@/lib/landings-i18n/income-calc";
import { QUOTES } from "@/lib/quotes";
import { UI_COPY } from "@family/i18n/ui-copy";
import { fmtPercent } from "@family/lib/format";
import { DataCallout, PullQuote } from "@family/ui/PullQuote";
import type { CountryData } from "@/data/wealth-data";

/** Callouts 6 and 8 from the copy deck plus the Guterres quote, placed between the calculator and the data sections. */
export default function CountryCallouts({ country, name }: { readonly country: CountryData; readonly name: string }) {
  const { locale } = useLanguage();
  const copy = CALLOUT_COPY[locale];
  const ui = UI_COPY[locale];
  const hist = country.historicalWealthTop1;
  const first = hist.length > 0 && hist[0].year <= 1995 ? hist[0] : undefined;
  const last = hist.at(-1);
  const pc = (n: number) => fmtPercent(locale, n, 1);
  return (
    <div className="container-page">
      <DataCallout figure={pc(country.wealthShares.top1)} badge={<ProvenanceBadge dataset="wid-wealth" />}>
        {fill(copy.held, { country: name, bottom: pc(country.wealthShares.bottom50) })}
      </DataCallout>
      <PullQuote {...QUOTES.guterres} sourceLabel={ui.source} />
      {first && last && last.year > first.year && (
        <DataCallout figure={`${pc(first.share)} → ${pc(last.share)}`} badge={<ProvenanceBadge dataset="wid-wealth" year={last.year} />}>
          {fill(copy.trend, { country: name, from: pc(first.share), to: pc(last.share), year: String(first.year) })}
        </DataCallout>
      )}
    </div>
  );
}
