"use client";

import { useMemo, useState } from "react";
import Link from "@family/ui/Link";
import { getCountryByIso2 } from "@family/i18n/countries";
import type { LocaleCode } from "@family/i18n/locales";
import { getIncomePage, incomePageCodes, percentileOf } from "@/lib/income-page";
import { fill, INCOME_CALC } from "@/lib/landings-i18n/income-calc";
import { localePath } from "@family/i18n/urls";

interface Props {
  readonly country: string;
  readonly locale?: LocaleCode;
}

/** In-page income calculator: annual pre-tax income in US dollars against the country's WID thresholds. */
export default function IncomeLandingCalculator({ country, locale = "en" }: Props) {
  const [iso, setIso] = useState(country);
  const [raw, setRaw] = useState("");
  const t = INCOME_CALC[locale];
  const money = (n: number) => new Intl.NumberFormat(locale === "zh-cn" ? "zh-CN" : locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
  const model = getIncomePage(iso);
  const c = getCountryByIso2(iso);
  const name = c?.forms[locale].name ?? iso;
  const options = useMemo(
    () => incomePageCodes().flatMap((k) => { const x = getCountryByIso2(k); return x ? [{ iso2: k, name: x.forms[locale].name }] : []; }).sort((a, b) => a.name.localeCompare(b.name, locale)),
    [locale],
  );
  const amount = Number(raw.replace(/[^0-9.]/g, ""));
  const result = model && raw ? percentileOf(model, amount) : null;
  const p90 = model?.thresholds.find((x) => x.p === 90)?.usd;
  return (
    <div className="space-y-4" data-testid="income-calculator">
      <label className="block text-sm font-medium text-fg" htmlFor="income-country">{t.country}</label>
      <select id="income-country" value={iso} onChange={(e) => setIso(e.target.value)} className="w-full rounded-xl border border-hairline bg-surface-raised px-3 py-2">
        {options.map((o) => <option key={o.iso2} value={o.iso2}>{o.name}</option>)}
      </select>
      <label className="block text-sm font-medium text-fg" htmlFor="income-amount">{t.amount}</label>
      <input id="income-amount" inputMode="numeric" value={raw} onChange={(e) => setRaw(e.target.value)} placeholder="45000"
        className="w-full rounded-xl border border-hairline bg-surface-raised px-3 py-2" />
      <p aria-live="polite" className="leading-relaxed text-fg/80">
        {!model && t.noData}
        {model && !raw && model.medianUsd && `${fill(t.median, { country: name, median: money(model.medianUsd) })}${p90 ? fill(t.p90, { p90: money(p90) }) : ""}.`}
        {result?.kind === "bottom" && t.bottom}
        {result?.kind === "top1" && t.top1}
        {result?.kind === "pct" && `${fill(t.pct, { pct: String(result.pct), country: name })}${result.pct >= 90 ? t.topTen : result.pct >= 50 ? t.above : t.below}.`}
        {model && c && <>{" "}<Link href={localePath(locale, `/${c.slug}`)} className="font-medium text-accent-text underline underline-offset-2">{fill(t.full, { country: name })}</Link></>}
      </p>
    </div>
  );
}
