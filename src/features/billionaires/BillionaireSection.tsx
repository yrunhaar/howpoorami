"use client";

import { Link } from "@family/ui/Link";
import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { useGeoCountry } from "@/hooks/useGeoCountry";
import { ALL_COUNTRY_MAP } from "@/data/countries-extended";
import { formatCurrency, formatNumber } from "@/lib/format";
import { fromUSD, toUSD } from "@/lib/currency";
import { interpolate } from "@/lib/i18n/dictionary";
import { localePath } from "@family/i18n/urls";
import { Reveal } from "@family/ui/motion/Reveal";
import { CountUp } from "@family/ui/motion/CountUp";
import { BILLIONAIRE_COPY } from "./copy";
import { BILLIONAIRE_CITATION, BILLIONAIRES } from "./data";
import { funnyYearsLine } from "./funny";
import { ANNUAL_RETURN_RATE, growthPerDay, growthPerSecond, logPosition, yearsToMatch } from "./math";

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
  /** ISO2 of the visitor's country; its median income sets the years. Falls back to the detected country, then the US. */
  readonly countryCode?: string;
  /** Hero calculator state: when present, its country, currency and income drive this section. */
  readonly hero?: { readonly iso: string; readonly currency: string; readonly amount: number };
}

/** Broadsheet chapter: a big years figure, a log timeline, three comparisons on hairlines and a live ticker. */
export default function BillionaireSection({ countryCode, hero }: Props) {
  const { locale } = useLanguage();
  const geo = useGeoCountry();
  const c = BILLIONAIRE_COPY[locale] ?? BILLIONAIRE_COPY.en;
  const iso = hero?.iso ?? countryCode ?? (geo && ALL_COUNTRY_MAP[geo] ? geo : "US");
  const currency = hero?.currency ?? "USD";
  // Income in USD drives the maths; amounts are shown in the hero currency.
  const income = hero ? toUSD(hero.amount, currency) || 1 : (ALL_COUNTRY_MAP[iso]?.medianIncome ?? ALL_COUNTRY_MAP.US?.medianIncome ?? 1);
  const top = useMemo(() => BILLIONAIRES.slice(0, PICK), []);
  const [idx, setIdx] = useState(0);
  const who = top[idx] ?? top[0];
  const perSecond = who ? growthPerSecond(who.netWorth) : 0;
  const perSecondAll = top.reduce((sum, b) => sum + growthPerSecond(b.netWorth), 0);
  const ticked = useTicker(perSecondAll);
  const usd = (v: number, compact = false) => formatCurrency(fromUSD(v, currency), currency, compact);
  if (!who) return null;

  const years = yearsToMatch(who.netWorth, income);
  const cards: readonly { readonly big: string; readonly label: string; readonly sub: string }[] = [
    { big: usd(perSecond), label: interpolate(c.cardPerSecond, { name: who.name }), sub: interpolate(c.cardPerSecondSub, { rate: ANNUAL_RETURN_RATE * 100 }) },
    { big: usd(income / 365), label: c.cardDaily, sub: interpolate(c.cardDailySub, { amount: usd(growthPerDay(who.netWorth), true), name: who.name }) },
    { big: `${formatNumber(years)}x`, label: c.cardRatio, sub: interpolate(c.cardRatioSub, { name: who.name, x: formatNumber(years) }) },
  ];

  return (
    <Reveal as="section" className="container-page pt-24" aria-labelledby="billionaire-heading">
      <header className="grid gap-x-12 gap-y-4 border-t border-fg pt-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <h2 id="billionaire-heading" className="m-0 max-w-[20ch] font-display text-3xl font-medium leading-[1.05] tracking-[-0.02em] text-balance sm:text-4xl">
          {c.sectionTitle}
        </h2>
        <div role="radiogroup" aria-label={c.sectionTitle} className="flex flex-wrap gap-1.5">
          {top.map((b, i) => (
            <button
              key={b.country + b.name}
              type="button"
              role="radio"
              aria-checked={i === idx}
              onClick={() => setIdx(i)}
              className={`cursor-pointer rounded-full border px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                i === idx ? "border-fg bg-fg text-surface" : "border-hairline-strong text-fg-muted hover:border-fg hover:text-fg"
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </header>

      <div className="mt-12">
        <p className="m-0 flex flex-wrap items-baseline gap-x-3.5 text-accent-text">
          <CountUp
            value={years}
            format={(n) => formatNumber(Math.round(n))}
            className="num font-display text-[length:var(--text-num)] font-light leading-[0.95] tracking-[-0.04em] [font-variation-settings:'opsz'_72]"
          />
          <span className="font-display text-2xl italic text-fg">{c.yearsOfWork}</span>
        </p>
        <p className="mt-2 max-w-[60ch] text-base text-fg-muted">
          {interpolate(c.atIncome, { amount: usd(income) })} {interpolate(c.toMatch, { name: who.name })} ({usd(who.netWorth, true)})
        </p>
        <p key={who.name} className="fade-up m-0 mt-8 max-w-[32ch] font-display text-xl italic leading-[1.3]">
          {funnyYearsLine(locale, years, who.name, formatNumber(years))}
        </p>
      </div>

      <div className="mt-14" role="img" aria-label={c.timelineTitle}>
        <div className="relative h-14">
          <div className="absolute inset-x-0 top-4 h-px bg-fg" />
          <div
            className="draw-bar absolute left-0 top-[10px] h-[13px] rounded-r-[7px] bg-accent opacity-90 transition-[width] duration-[1200ms]"
            style={{ width: `${logPosition(years) * 100}%` }}
          />
          {AXIS_MARKS.map((y) => (
            <span
              key={y}
              className="absolute top-8 -translate-x-1/2 text-xs font-medium text-fg-subtle before:absolute before:-top-3 before:left-1/2 before:h-[7px] before:border-l before:border-fg"
              style={{ left: `${logPosition(y) * 100}%` }}
            >
              <span className="num">{formatNumber(y)}</span>
            </span>
          ))}
        </div>
        <p className="mt-2 text-xs text-fg-subtle">{c.timelineNote}</p>
      </div>

      <ul className="m-0 mt-10 grid list-none grid-cols-1 border-t border-hairline p-0 md:grid-cols-3">
        {cards.map((k, i) => (
          <li key={k.label} className="border-b border-hairline py-4 md:border-b-0 md:border-r md:pr-6 md:last:border-r-0 md:[&+li]:pl-6">
            <b className="num block font-display text-2xl font-normal leading-none tracking-[-0.02em]" style={{ ["--i" as string]: i }}>{k.big}</b>
            <span className="mt-2 block text-sm font-medium text-fg">{k.label}</span>
            <span className="mt-1 block text-sm text-fg-muted">{k.sub}</span>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-base" aria-live="off">
        <span className="text-fg-muted">{interpolate(c.tickerLabel, { amount: usd(perSecondAll) })} </span>
        <b className="num font-semibold text-accent-text">+{usd(ticked)}</b>
      </p>
      <p className="mt-1 text-xs text-fg-subtle">{c.sourceLabel}: {BILLIONAIRE_CITATION}. {c.caveat}</p>
      <Link href={localePath(locale, "/how-long")} className="link-draw mt-4 inline-block text-sm font-semibold text-accent-text">
        {c.cta} →
      </Link>
    </Reveal>
  );
}
