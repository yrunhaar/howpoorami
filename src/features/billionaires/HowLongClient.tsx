"use client";

import { useMemo, useState } from "react";
import CountrySelector from "@/components/CountrySelector";
import { useLanguage } from "@/components/LanguageProvider";
import { ALL_COUNTRY_MAP } from "@/data/countries-extended";
import { formatCurrency, formatNumber } from "@/lib/format";
import { interpolate } from "@/lib/i18n/dictionary";
import { localizedCountryName } from "@family/i18n/countries";
import FormattedNumber from "@family/ui/FormattedNumber";
import { BILLIONAIRE_COPY } from "./copy";
import { BILLIONAIRE_CITATION, richestFor } from "./data";
import { funnyYearsLine } from "./funny";
import { ANNUAL_RETURN_RATE, growthPerDay, growthPerSecond, safeIncome, yearsToMatch } from "./math";
import TimeComparisons from "./TimeComparisons";

function Card({ label, value, sub }: { readonly label: string; readonly value: string; readonly sub: string }) {
  return (
    <div className="rounded-2xl border border-hairline bg-surface-raised p-5 text-center">
      <p className="text-fg-muted text-sm">{label}</p>
      <p className="text-accent-text mt-2 text-2xl font-semibold tabular-nums">{value}</p>
      <p className="text-fg-muted mt-1 text-xs">{sub}</p>
    </div>
  );
}

/** Salary in, years to match the richest person of the chosen country out. Amounts are in US dollars. */
export default function HowLongClient() {
  const { locale } = useLanguage();
  const c = BILLIONAIRE_COPY[locale] ?? BILLIONAIRE_COPY.en;
  const [code, setCode] = useState("US");
  const [salary, setSalary] = useState("");

  const country = ALL_COUNTRY_MAP[code];
  const countryName = localizedCountryName(code, locale, country?.name ?? code);
  const richest = richestFor(code);
  const entered = salary.length > 0 ? parseInt(salary, 10) : null;
  const income = safeIncome(entered ?? country?.medianIncome ?? 0);
  const years = useMemo(() => (richest ? yearsToMatch(richest.netWorth, income) : 0), [richest, income]);
  const usd = (v: number, compact = false) => formatCurrency(v, "USD", compact);

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <header className="text-center">
        <h1 className="text-fg text-4xl leading-tight sm:text-5xl">{c.h1}</h1>
        <p className="text-fg-muted mx-auto mt-4 max-w-2xl text-lg">{c.subtitle}</p>
      </header>
      <div className="mt-8">
        <CountrySelector selected={code} onSelect={setCode} />
      </div>
      {!richest ? (
        <p className="text-fg-muted mt-10 text-center text-lg">{interpolate(c.noData, { country: countryName })}</p>
      ) : (
        <>
          <section className="border-hairline bg-surface-raised mt-8 rounded-2xl border p-6 text-center">
            <p className="text-fg-muted text-sm">{interpolate(c.richestIn, { country: countryName })}</p>
            <h2 className="text-fg mt-1 text-2xl font-bold sm:text-3xl">{richest.name}</h2>
            <p className="text-accent-text mt-1 text-xl font-semibold tabular-nums">{usd(richest.netWorth, true)}</p>
            {richest.source && <p className="text-fg-muted mt-1 text-sm">{richest.source}</p>}
          </section>
          <section className="mt-8 text-center">
            <label htmlFor="salary-input" className="text-fg-muted text-sm">{c.salaryLabel}</label>
            <input
              id="salary-input"
              type="text"
              inputMode="numeric"
              value={entered ? usd(entered) : ""}
              onChange={(e) => setSalary(e.target.value.replace(/[^0-9]/g, ""))}
              placeholder={usd(country?.medianIncome ?? 0)}
              className="border-hairline bg-surface-raised text-fg mx-auto mt-2 block w-full max-w-sm rounded-2xl border px-6 py-4 text-center text-2xl tabular-nums"
            />
            <p className="text-fg-muted mt-2 text-xs">
              {entered ? c.privacy : interpolate(c.usingMedian, { amount: usd(country?.medianIncome ?? 0) })}
            </p>
          </section>
          <section className="mt-10 text-center" aria-live="polite">
            <p className="text-fg-muted text-lg">{interpolate(c.atIncome, { amount: usd(income) })}</p>
            <p className="text-accent-text text-6xl font-bold sm:text-7xl"><FormattedNumber value={years} /></p>
            <p className="text-fg text-xl">{c.yearsOfWork}</p>
            <p className="text-fg-muted mt-2 text-lg">{interpolate(c.toMatch, { name: richest.name })}</p>
            <p className="text-fg-muted mx-auto mt-4 max-w-xl text-sm italic">
              {funnyYearsLine(locale, years, richest.name, formatNumber(years))}
            </p>
          </section>
          <section className="mt-12">
            <h3 className="text-fg mb-6 text-center text-2xl">{c.perspective}</h3>
            <TimeComparisons yearsToMatch={years} billionaireName={richest.name} />
          </section>
          <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card
              label={interpolate(c.cardPerSecond, { name: richest.name })}
              value={usd(growthPerSecond(richest.netWorth))}
              sub={interpolate(c.cardPerSecondSub, { rate: ANNUAL_RETURN_RATE * 100 })}
            />
            <Card
              label={c.cardDaily}
              value={usd(income / 365)}
              sub={interpolate(c.cardDailySub, { amount: usd(growthPerDay(richest.netWorth), true), name: richest.name })}
            />
            <Card
              label={c.cardRatio}
              value={`${formatNumber(years)}x`}
              sub={interpolate(c.cardRatioSub, { name: richest.name, x: formatNumber(years) })}
            />
          </section>
        </>
      )}
      <p className="text-fg-muted mx-auto mt-10 max-w-xl text-center text-xs leading-relaxed">
        {c.sourceLabel}: {BILLIONAIRE_CITATION}. {c.caveat}
      </p>
    </main>
  );
}
