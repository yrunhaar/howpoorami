"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { ALL_COUNTRIES, ALL_COUNTRY_MAP, GLOBAL_COUNTRY } from "@/data/countries-extended";
import { currencyForCountry, fromUSD, toUSD } from "@/lib/currency";
import { formatCurrency, formatNumber } from "@/lib/format";
import { interpolate } from "@/lib/i18n/dictionary";
import { localizedCountryName } from "@family/i18n/countries";
import FormattedNumber from "@family/ui/FormattedNumber";
import { LOCALES } from "@family/i18n/locales";
import { BILLIONAIRE_COPY } from "./copy";
import { BILLIONAIRE_CITATION, richestFor } from "./data";
import { funnyYearsLine } from "./funny";
import { ANNUAL_RETURN_RATE, growthPerDay, growthPerSecond, safeIncome, yearsToMatch } from "./math";
import TimeComparisons from "./TimeComparisons";

function Stat({ label, value, sub }: { readonly label: string; readonly value: string; readonly sub: string }) {
  return (
    <li className="border-b border-hairline py-4 md:border-b-0 md:border-r md:pr-6 md:last:border-r-0 md:[&+li]:pl-6">
      <b className="num block font-display text-2xl font-normal leading-none tracking-[-0.02em]">{value}</b>
      <span className="mt-2 block text-sm font-medium text-fg">{label}</span>
      <span className="mt-1 block text-sm text-fg-muted">{sub}</span>
    </li>
  );
}

/** Salary in, years to match the richest person of the chosen country out. Amounts are shown in the selected country's currency. */
export default function HowLongClient() {
  const { locale } = useLanguage();
  const c = BILLIONAIRE_COPY[locale] ?? BILLIONAIRE_COPY.en;
  const [code, setCode] = useState("US");
  const [salary, setSalary] = useState("");

  const bcp47 = LOCALES[locale].bcp47;
  const options = useMemo(
    () =>
      [GLOBAL_COUNTRY, ...ALL_COUNTRIES]
        .map((k) => ({ code: k.code, name: localizedCountryName(k.code, locale, k.name) }))
        .sort((a, b) => a.name.localeCompare(b.name, bcp47)),
    [locale, bcp47],
  );

  const country = ALL_COUNTRY_MAP[code];
  const countryName = localizedCountryName(code, locale, country?.name ?? code);
  const richest = richestFor(code);
  const currency = currencyForCountry(country?.currency);
  // Typed salary is in local currency; the maths runs in USD, so years and ratios stay currency-independent.
  const entered = salary.length > 0 ? parseInt(salary, 10) : null;
  const income = safeIncome(entered !== null ? toUSD(entered, currency) : (country?.medianIncome ?? 0));
  const years = richest ? yearsToMatch(richest.netWorth, income) : 0;
  const usd = (v: number, compact = false) => formatCurrency(fromUSD(v, currency), currency, compact);
  const local = (v: number) => formatCurrency(v, currency);

  return (
    <main id="main" className="container-page flex-1 pb-24 pt-[clamp(40px,8vh,96px)]">
      <header className="max-w-[40rem]">
        <h1 className="m-0 font-display text-hero font-medium leading-[0.96] text-balance">{c.h1}</h1>
        <p className="mt-5 max-w-[46ch] text-lg leading-[1.45] text-fg-muted">{c.subtitle}</p>
      </header>
      <div className="mt-10 max-w-sm">
        <label htmlFor="country-select" className="block text-sm font-medium text-fg-subtle">{c.countryLabel}</label>
        <select
          id="country-select"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="mt-2 block w-full cursor-pointer appearance-none rounded-none border-0 border-b-2 border-accent bg-transparent px-0 py-2 pr-6 font-display text-2xl text-fg outline-none transition-colors focus:bg-accent-soft"
        >
          {options.map((o) => (
            <option key={o.code} value={o.code} className="text-[#15171A]">{o.name}</option>
          ))}
        </select>
      </div>
      {!richest ? (
        <p className="mt-10 text-lg text-fg-muted">{interpolate(c.noData, { country: countryName })}</p>
      ) : (
        <>
          <section className="mt-12 border-t border-fg pt-6">
            <p className="m-0 text-sm font-medium text-fg-subtle">{interpolate(c.richestIn, { country: countryName })}</p>
            <h2 className="m-0 mt-2 font-display text-3xl font-medium leading-tight sm:text-4xl">{richest.name}</h2>
            <p className="num mt-1 font-display text-2xl text-accent-text">{usd(richest.netWorth, true)}</p>
            {richest.source ? <p className="mt-1 text-sm text-fg-muted">{richest.source}</p> : null}
          </section>
          <section className="mt-12 max-w-md">
            <label htmlFor="salary-input" className="text-sm font-medium text-fg-subtle">{c.salaryLabel} ({currency})</label>
            <input
              id="salary-input"
              type="text"
              inputMode="numeric"
              value={entered ? local(entered) : ""}
              onChange={(e) => setSalary(e.target.value.replace(/[^0-9]/g, ""))}
              placeholder={usd(country?.medianIncome ?? 0)}
              className="num mt-2 block w-full border-0 border-b-2 border-accent bg-transparent px-0.5 py-2 font-display text-3xl text-fg outline-none transition-colors focus:bg-accent-soft"
            />
            <p className="mt-2 text-xs text-fg-subtle">
              {entered ? c.privacy : interpolate(c.usingMedian, { amount: usd(country?.medianIncome ?? 0) })}
            </p>
          </section>
          <section className="mt-14" aria-live="polite">
            <p className="m-0 text-base text-fg-muted">{interpolate(c.atIncome, { amount: usd(income) })}</p>
            <p className="m-0 mt-2 flex flex-wrap items-baseline gap-x-3.5 text-accent-text">
              <FormattedNumber value={years} className="num font-display text-[length:var(--text-num)] font-light leading-[0.95] tracking-[-0.04em] [font-variation-settings:'opsz'_72]" />
              <span className="font-display text-2xl italic text-fg">{c.yearsOfWork}</span>
            </p>
            <p className="mt-2 text-lg text-fg-muted">{interpolate(c.toMatch, { name: richest.name })}</p>
            <p className="mt-6 max-w-[34ch] font-display text-xl italic leading-[1.3]">
              {funnyYearsLine(locale, years, richest.name, formatNumber(years))}
            </p>
          </section>
          <section className="mt-16">
            <h2 className="mb-6 font-display text-2xl font-medium">{c.perspective}</h2>
            <TimeComparisons yearsToMatch={years} billionaireName={richest.name} />
          </section>
          <ul className="m-0 mt-14 grid list-none grid-cols-1 border-t border-hairline p-0 md:grid-cols-3">
            <Stat
              label={interpolate(c.cardPerSecond, { name: richest.name })}
              value={usd(growthPerSecond(richest.netWorth))}
              sub={interpolate(c.cardPerSecondSub, { rate: ANNUAL_RETURN_RATE * 100 })}
            />
            <Stat
              label={c.cardDaily}
              value={usd(income / 365)}
              sub={interpolate(c.cardDailySub, { amount: usd(growthPerDay(richest.netWorth), true), name: richest.name })}
            />
            <Stat
              label={c.cardRatio}
              value={`${formatNumber(years)}x`}
              sub={interpolate(c.cardRatioSub, { name: richest.name, x: formatNumber(years) })}
            />
          </ul>
        </>
      )}
      <p className="mt-12 max-w-[60ch] text-xs leading-relaxed text-fg-subtle">
        {c.sourceLabel}: {BILLIONAIRE_CITATION}. {c.caveat}
      </p>
    </main>
  );
}
