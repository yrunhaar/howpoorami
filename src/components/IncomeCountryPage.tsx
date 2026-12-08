"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import ProvenanceBadge from "@/components/ProvenanceBadge";
import { useDictionary, useLanguage } from "@/components/LanguageProvider";
import { interpolate } from "@/lib/i18n/dictionary";
import { getCountryByIso2 } from "@family/i18n/countries";
import { localePath } from "@family/i18n/urls";
import { UI_COPY } from "@family/i18n/ui-copy";
import { fmtCurrency, fmtNumber, fmtPercent } from "@family/lib/format";
import { getIncomePage, neighbourCodes, percentileOf } from "@/lib/income-page";
import { MedianCard } from "@/components/MedianCard";
import { RankStrip } from "@family/ui/RankStrip";
import { CompareBars, type CompareRow } from "@family/ui/CompareBars";
import { CountryCard, CountryGrid } from "@family/ui/CountryCard";
import { CalculatorShell } from "@family/ui/CalculatorShell";
import { ShareSheet } from "@family/ui/ShareSheet";
import { StateBlock } from "@family/ui/StateBlock";
import { SITE_URL } from "@/site.config";

const SECTION_H2 = "font-display text-2xl sm:text-3xl font-semibold text-fg";

/** Two significant digits, so the shared URL never carries the exact figure. */
const bucket = (n: number): number => {
  if (!Number.isFinite(n) || n <= 0) return 0;
  const mag = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 1);
  return Math.round(n / mag) * mag;
};

function Section({ n, title, children }: { readonly n: string; readonly title: string; readonly children: React.ReactNode }) {
  return (
    <section className="border-t border-hairline pt-10">
      <p className="text-label mb-2 text-fg-muted">{n}</p>
      <h2 className={`${SECTION_H2} mb-6`}>{title}</h2>
      {children}
    </section>
  );
}

const subscribeNone = () => () => {};
const serverIncomeParam = () => "";
function readIncomeParam(): string {
  const v = new URLSearchParams(window.location.search).get("income");
  return v && Number(v) > 0 ? String(Number(v)) : "";
}

/** Income-only country page: WID pre-tax income percentiles, or PIP survey deciles. */
export default function IncomeCountryPage({ code }: { readonly code: string }) {
  const t = useDictionary();
  const { locale } = useLanguage();
  const ui = UI_COPY[locale];
  const [edited, setRaw] = useState<string | null>(null);
  const initialRaw = useSyncExternalStore(subscribeNone, readIncomeParam, serverIncomeParam);
  const raw = edited ?? initialRaw;
  const model = getIncomePage(code);
  const country = getCountryByIso2(code);

  // Shareable state: ?income=<bucketed amount>. Read once on mount, written on change.
  const amount = Number(raw.replace(/[ , ]/g, ""));
  useEffect(() => {
    const url = new URL(window.location.href);
    if (amount > 0) url.searchParams.set("income", String(bucket(amount)));
    else url.searchParams.delete("income");
    window.history.replaceState(null, "", url);
  }, [amount]);

  const rank = useMemo(() => (model && model.source === "wid-income" ? percentileOf(model, amount) : null), [model, amount]);
  if (!model || !country) {
    return (
      <main className="container-page pt-16 pb-24">
        <StateBlock kind="empty" title={ui.emptyTitle} body={ui.emptyBody} />
      </main>
    );
  }

  const p = t.incomePage;
  const name = country.forms[locale].name;
  const baseConcept = model.source === "wid-income" ? p.conceptWid : model.concept === "income" ? p.conceptIncome : p.conceptConsumption;
  // PIP values are 2021 PPP dollars, WID values are market-rate dollars (already in the WID concept text).
  const concept = model.source === "pip-dist" ? `${baseConcept}, 2021 PPP $` : baseConcept;
  const hasInput = rank !== null || model.thresholds.length > 0;
  const pctValue = rank
    ? rank.kind === "pct" ? fmtPercent(locale, Number(rank.pct), 0) : rank.kind === "bottom" ? "< 10%" : `${ui.topPercent} ${fmtPercent(locale, 1, 0)}`
    : null;
  const sentence = rank
    ? interpolate(rank.kind === "bottom" ? p.resultBottom : rank.kind === "top1" ? p.resultTop1 : p.resultAbove, {
        country: name, amount: fmtNumber(locale, amount), pct: rank.kind === "pct" ? fmtNumber(locale, Number(rank.pct)) : "",
      })
    : interpolate(p.subtitle, { country: name });
  const shareUrl = `${SITE_URL}${localePath(locale, `/${country.slug}`)}${amount > 0 ? `?income=${bucket(amount)}` : ""}`;
  const density = model.thresholds.length > 0 ? model.thresholds.map((r) => Math.log10(1 + r.usd)) : model.deciles ? [...model.deciles] : undefined;
  const youPoint = rank ? (rank.kind === "pct" ? Number(rank.pct) : rank.kind === "bottom" ? 5 : 99.5) : 50;

  const shareRows: CompareRow[] = model.shares
    ? [
        { label: p.statTop1, value: model.shares.top1, display: fmtPercent(locale, model.shares.top1, 0), role: "you" },
        { label: p.statTop10, value: model.shares.top10, display: fmtPercent(locale, model.shares.top10, 0), role: "ref" },
        { label: p.statBottom50, value: model.shares.bottom50, display: fmtPercent(locale, model.shares.bottom50, 0), role: "other" },
      ]
    : [];
  const decileRows: CompareRow[] = (model.deciles ?? []).map((share, i) => ({
    label: `${p.colDecile} ${fmtNumber(locale, i + 1)}`, value: share, display: fmtPercent(locale, share, 1), role: i === 4 ? "ref" : "other",
  }));

  return (
    <main className="container-page pb-24 pt-8 sm:pt-12">
      <header className="mb-12 max-w-3xl">
        <div className="mb-5 flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG flag */}
          <img src={`/family/flags/${code.toLowerCase()}.svg`} alt="" width={32} height={32} className="size-8 rounded-full" />
          <p className="text-label text-fg-muted">{concept}</p>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-fg text-balance">{interpolate(p.h1, { country: name })}</h1>
        <p className="text-lead mt-4">{interpolate(p.subtitle, { country: name })}</p>
        <div className="mt-5"><ProvenanceBadge dataset={model.source} year={model.year} concept={concept} /></div>
      </header>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {hasInput ? (
          <div className="lg:col-span-6">
            <CalculatorShell eyebrow={p.inputLabel} privacy={ui.privacy}>
              <label htmlFor="income-input" className="sr-only">{p.inputLabel}</label>
              <input
                id="income-input"
                inputMode="numeric"
                autoComplete="off"
                placeholder={ui.placeholder.replace("{example}", fmtNumber(locale, bucket(model.medianUsd ?? 20000)))}
                value={raw}
                onChange={(e) => setRaw(e.target.value)}
                className="num h-12 w-full rounded-sm border border-hairline-strong bg-surface px-4 text-lg text-fg hover:border-fg-subtle"
              />
            </CalculatorShell>
          </div>
        ) : null}
        <div className={hasInput ? "lg:col-span-6" : "lg:col-span-12"}>
          <MedianCard
            ui={ui}
            countryName={name}
            medianValue={model.medianUsd !== null ? fmtCurrency(locale, model.medianUsd) : "-"}
            inputSelector="#income-input"
            source={<span className="text-label text-fg-muted">{model.source === "wid-income" ? "WID.world" : "World Bank PIP"} · {model.year}</span>}
            result={rank ? {
              value: pctValue ?? "",
              sentence,
              actions: <ShareSheet url={shareUrl} title={interpolate(p.h1, { country: name })} text={`${ui.shareText}: ${sentence}`} imageUrl={`/og/${locale}/${country.slug}.png`} copy={ui} variant="primary" />,
            } : null}
          />
        </div>
      </div>

      <div className="mt-16 space-y-16">
        {(density || model.thresholds.length > 0) && (
          <Section n="01" title={p.thresholdsTitle}>
            <RankStrip
              label={ui.percentileAxis}
              you={{ p: youPoint, label: rank ? `${ui.you} · ${pctValue}` : ui.median }}
              markers={[{ p: 10, label: "P10" }, { p: 90, label: "P90" }, { p: 99, label: "P99" }]}
              density={density}
            />
            {model.thresholds.length > 0 && (
              <table className="num mt-8 w-full text-sm">
                <thead>
                  <tr className="text-label text-fg-muted">
                    <th scope="col" className="py-2 text-left font-medium">{p.colPercentile}</th>
                    <th scope="col" className="py-2 text-right font-medium">{p.colIncome}</th>
                  </tr>
                </thead>
                <tbody>
                  {model.thresholds.map((r) => (
                    <tr key={r.p} className="border-t border-hairline text-fg">
                      <td className="py-2.5">{fmtNumber(locale, r.p)}</td>
                      <td className="py-2.5 text-right">{fmtCurrency(locale, r.usd)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Section>
        )}

        {(shareRows.length > 0 || decileRows.length > 0) && (
          <Section n="02" title={decileRows.length > 0 ? p.decilesTitle : p.statTop10}>
            <CompareBars rows={shareRows.length > 0 ? shareRows : decileRows} />
            {model.deciles && <p className="mt-4 text-xs text-fg-muted">{p.surveyNote}</p>}
          </Section>
        )}

        <Section n="03" title={p.statMedian}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            {([
              [p.statMedian, model.medianUsd !== null ? fmtCurrency(locale, model.medianUsd) : null],
              [p.statMean, model.meanUsd !== null ? fmtCurrency(locale, model.meanUsd) : null],
              [p.statGini, model.gini !== null ? fmtNumber(locale, model.gini, 2) : null],
            ] as const).filter(([, v]) => v !== null).map(([k, v]) => (
              <div key={k}>
                <dt className="text-label text-fg-muted">{k}</dt>
                <dd className="mt-1 font-display text-3xl num text-fg">{v}</dd>
              </div>
            ))}
          </dl>
          {!model.wealth && <p className="mt-6 text-sm text-fg-muted">{interpolate(p.noWealth, { country: name })}</p>}
          <p className="mt-6 text-xs text-fg-muted">{p.sourceLabel}: {model.source === "wid-income" ? "WID.world" : "World Bank PIP"} · {model.year}. {p.usdNote}</p>
        </Section>

        <section className="border-t border-hairline pt-10" aria-label={p.otherCountries}>
          <h2 className={`${SECTION_H2} mb-6`}>{p.otherCountries}</h2>
          <CountryGrid label={p.otherCountries}>
            {neighbourCodes(code, 6).map((c) => {
              const other = getCountryByIso2(c);
              const m = getIncomePage(c);
              if (!other) return null;
              return (
                <CountryCard
                  key={c}
                  iso2={c}
                  name={other.forms[locale].name}
                  href={localePath(locale, `/${other.slug}`)}
                  stat={m?.medianUsd != null ? fmtCurrency(locale, m.medianUsd) : "-"}
                  context={m ? `${p.statMedian} · ${m.year}` : undefined}
                  cta={ui.viewCountry}
                />
              );
            })}
          </CountryGrid>
        </section>
      </div>
    </main>
  );
}
