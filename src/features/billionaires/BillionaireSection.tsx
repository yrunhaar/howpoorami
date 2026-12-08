"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { ALL_COUNTRY_MAP } from "@/data/countries-extended";
import { formatCurrency, formatNumber } from "@/lib/format";
import { interpolate } from "@/lib/i18n/dictionary";
import { localePath } from "@family/i18n/urls";
import { BILLIONAIRE_COPY } from "./copy";
import { BILLIONAIRE_CITATION, BILLIONAIRES } from "./data";
import { funnyYearsLine } from "./funny";
import { growthPerSecond, logPosition, yearsToMatch } from "./math";

const PICK = 3;
const TICK_MS = 100;
const AXIS_MARKS = [10, 1_000, 100_000, 10_000_000] as const;

/** Wealth accumulated since the page opened, so the ticker is honest about what it shows. */
function useTicker(perSecond: number): number {
  const [total, setTotal] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const id = setInterval(() => setTotal(((Date.now() - start) / 1000) * perSecond), TICK_MS);
    return () => clearInterval(id);
  }, [perSecond]);
  return total;
}

interface Props {
  /** ISO2 of the visitor's country; its median income sets the years. Defaults to the United States. */
  readonly countryCode?: string;
}

/** Three of the richest people, a log timeline of the years each would take, three comparison cards and a live ticker. */
export default function BillionaireSection({ countryCode = "US" }: Props) {
  const { locale } = useLanguage();
  const c = BILLIONAIRE_COPY[locale] ?? BILLIONAIRE_COPY.en;
  const income = ALL_COUNTRY_MAP[countryCode]?.medianIncome ?? ALL_COUNTRY_MAP.US?.medianIncome ?? 1;
  const top = BILLIONAIRES.slice(0, PICK);
  const perSecond = top.reduce((s, b) => s + growthPerSecond(b.netWorth), 0);
  const ticked = useTicker(perSecond);
  const usd = (v: number, compact = false) => formatCurrency(v, "USD", compact);

  if (top.length === 0) return null;
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6" aria-labelledby="billionaire-heading">
      <h2 id="billionaire-heading" className="text-fg text-3xl sm:text-4xl">{c.sectionTitle}</h2>
      <p className="text-fg-muted mt-2 text-lg">{c.sectionLead}</p>

      <div className="mt-8">
        <h3 className="text-fg-muted text-sm">{c.timelineTitle}</h3>
        <div className="relative mt-8 h-16" role="img" aria-label={c.timelineTitle}>
          <div className="bg-hairline-strong absolute inset-x-0 top-8 h-px" />
          {AXIS_MARKS.map((y) => (
            <span key={y} className="text-fg-subtle absolute top-10 -translate-x-1/2 text-xs tabular-nums" style={{ left: `${logPosition(y) * 100}%` }}>
              {formatNumber(y)}
            </span>
          ))}
          {top.map((b, i) => (
            <span
              key={b.country + b.name}
              className="bg-accent absolute top-6 size-4 -translate-x-1/2 rounded-full"
              style={{ left: `${logPosition(yearsToMatch(b.netWorth, income)) * 100}%`, opacity: 1 - i * 0.2 }}
              title={`${b.name}: ${formatNumber(yearsToMatch(b.netWorth, income))}`}
            />
          ))}
        </div>
        <p className="text-fg-muted text-xs">{c.timelineNote}</p>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {top.map((b) => {
          const years = yearsToMatch(b.netWorth, income);
          return (
            <li key={b.country + b.name} className="border-hairline bg-surface-raised rounded-2xl border p-5">
              <p className="text-fg font-semibold">{b.name}</p>
              <p className="text-accent-text text-lg tabular-nums">{usd(b.netWorth, true)}</p>
              <p className="text-fg mt-3 text-2xl font-bold tabular-nums">{formatNumber(years)}</p>
              <p className="text-fg-muted text-xs">{c.yearsOfWork}</p>
              <p className="text-fg-muted mt-3 text-xs italic">{funnyYearsLine(locale, years, b.name, formatNumber(years))}</p>
            </li>
          );
        })}
      </ul>

      <p className="border-hairline bg-surface-sunken mt-8 rounded-2xl border p-5 text-center" aria-live="off">
        <span className="text-fg-muted block text-sm">{interpolate(c.tickerLabel, { amount: usd(perSecond) })}</span>
        <span className="text-accent-text mt-1 block text-3xl font-bold tabular-nums">+{usd(ticked)}</span>
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Link href={localePath(locale, "/how-long")} className="text-accent-text font-medium underline">{c.cta}</Link>
        <p className="text-fg-muted text-xs">{c.sourceLabel}: {BILLIONAIRE_CITATION}. {c.caveat}</p>
      </div>
    </section>
  );
}
