"use client";

import { useState } from "react";
import Link from "next/link";
import ProvenanceBadge from "@/components/ProvenanceBadge";
import { useDictionary, useLanguage } from "@/components/LanguageProvider";
import { interpolate } from "@/lib/i18n/dictionary";
import { getCountryByIso2 } from "@family/i18n/countries";
import { localePath } from "@family/i18n/urls";
import { getIncomePage, neighbourCodes, percentileOf } from "@/lib/income-page";

const CARD = "bg-bg-card border border-border-subtle rounded-2xl p-5 sm:p-6";
const usd = (n: number): string => Math.round(n).toLocaleString("en-US");

function Stat({ label, value }: { readonly label: string; readonly value: string }) {
  return (
    <div className={`${CARD} text-center`}>
      <p className="text-text-muted text-xs uppercase tracking-wide">{label}</p>
      <p className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl text-text-primary mt-2">{value}</p>
    </div>
  );
}

/** Income-only country page: WID pre-tax income percentiles, or PIP survey deciles. */
export default function IncomeCountryPage({ code }: { readonly code: string }) {
  const t = useDictionary();
  const { locale } = useLanguage();
  const [raw, setRaw] = useState("");
  const model = getIncomePage(code);
  const country = getCountryByIso2(code);
  if (!model || !country) return null;

  const p = t.incomePage;
  const name = country.forms[locale].name;
  const amount = Number(raw.replace(/[ ,]/g, ""));
  const rank = model.source === "wid-income" ? percentileOf(model, amount) : null;
  const concept =
    model.source === "wid-income" ? p.conceptWid : model.concept === "income" ? p.conceptIncome : p.conceptConsumption;
  const pct = (n: number) => `${n}%`;

  return (
    <main className="min-h-screen pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="text-center space-y-3">
          <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-bold text-text-primary">
            {interpolate(p.h1, { country: name })}
          </h1>
          <p className="text-text-secondary text-lg">{interpolate(p.subtitle, { country: name })}</p>
          <p className="text-text-muted text-sm">{concept}</p>
          <div className="flex justify-center">
            <ProvenanceBadge dataset={model.source} />
          </div>
        </header>

        {rank !== null || model.thresholds.length > 0 ? (
          <section className={CARD}>
            <label htmlFor="income-input" className="block text-text-secondary text-sm mb-2">
              {p.inputLabel}
            </label>
            <input
              id="income-input"
              inputMode="numeric"
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-text-primary text-lg"
            />
            {rank && (
              <p className="mt-4 text-text-primary text-lg" aria-live="polite">
                {interpolate(
                  rank.kind === "bottom" ? p.resultBottom : rank.kind === "top1" ? p.resultTop1 : p.resultAbove,
                  { country: name, amount: usd(amount), pct: rank.kind === "pct" ? rank.pct : "" },
                )}
              </p>
            )}
          </section>
        ) : null}

        <section className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {model.medianUsd !== null && <Stat label={p.statMedian} value={`$${usd(model.medianUsd)}`} />}
          {model.meanUsd !== null && <Stat label={p.statMean} value={`$${usd(model.meanUsd)}`} />}
          {model.gini !== null && <Stat label={p.statGini} value={model.gini.toFixed(2)} />}
          {model.shares && <Stat label={p.statTop1} value={pct(model.shares.top1)} />}
          {model.shares && <Stat label={p.statTop10} value={pct(model.shares.top10)} />}
          {model.shares && <Stat label={p.statBottom50} value={pct(model.shares.bottom50)} />}
        </section>

        {model.thresholds.length > 0 && (
          <section className={CARD}>
            <h2 className="font-[family-name:var(--font-heading)] text-xl text-text-primary mb-3">{p.thresholdsTitle}</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-text-muted text-left">
                  <th className="py-1">{p.colPercentile}</th>
                  <th className="py-1 text-right">{p.colIncome}</th>
                </tr>
              </thead>
              <tbody>
                {model.thresholds.map((r) => (
                  <tr key={r.p} className="border-t border-border-subtle text-text-primary">
                    <td className="py-1.5">{r.p}</td>
                    <td className="py-1.5 text-right font-[family-name:var(--font-mono)]">${usd(r.usd)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {model.deciles && (
          <section className={CARD}>
            <h2 className="font-[family-name:var(--font-heading)] text-xl text-text-primary mb-3">{p.decilesTitle}</h2>
            <ul className="space-y-2">
              {model.deciles.map((share, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <span className="w-20 text-text-muted">{p.colDecile} {i + 1}</span>
                  <span className="flex-1 h-2.5 bg-bg-primary rounded-full overflow-hidden">
                    <span className="block h-full bg-accent-periwinkle" style={{ width: `${Math.min(100, share * 3)}%` }} />
                  </span>
                  <span className="w-14 text-right font-[family-name:var(--font-mono)] text-text-primary">{pct(share)}</span>
                </li>
              ))}
            </ul>
            <p className="text-text-muted text-xs mt-4">{p.surveyNote}</p>
          </section>
        )}

        {!model.wealth && (
          <p className="text-text-muted text-sm text-center">{interpolate(p.noWealth, { country: name })}</p>
        )}
        <p className="text-text-muted text-xs text-center">
          {p.sourceLabel}: {model.source === "wid-income" ? "WID.world" : "World Bank PIP"} - {model.year}. {p.usdNote}
        </p>

        <nav aria-label={p.otherCountries}>
          <h2 className="text-text-secondary text-sm mb-2">{p.otherCountries}</h2>
          <ul className="flex flex-wrap gap-2">
            {neighbourCodes(code).map((c) => {
              const other = getCountryByIso2(c);
              return other ? (
                <li key={c}>
                  <Link
                    href={localePath(locale, `/${other.slug}`)}
                    className="text-sm text-text-secondary hover:text-text-primary border border-border-subtle rounded-full px-3 py-1"
                  >
                    {other.forms[locale].name}
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
        </nav>
      </div>
    </main>
  );
}
