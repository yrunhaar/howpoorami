"use client";

import { useEffect, useId, useMemo, useState } from "react";
import Link from "@family/ui/Link";
import { CountUp } from "@family/ui/motion/CountUp";
import { RiseWords, toRiseWords } from "@family/ui/motion/RiseWords";
import { getCountryByIso2 } from "@family/i18n/countries";
import { LOCALES, type LocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { fill } from "@/lib/landings-i18n/income-calc";
import { getIncomePage, incomePageCodes, percentileOf } from "@/lib/income-page";
import { headlinePct, quipTier } from "@/lib/home-viz";
import type { HomeBroadsheetCopy } from "@/lib/i18n/content/home-broadsheet";
import { ALL_COUNTRY_MAP } from "@/data/countries-extended";
import { fromUSD, toUSD } from "@/lib/currency";
import { DensityCurve } from "./DensityCurve";
import { HomeCharts } from "./HomeCharts";

export interface HomeHeroProps {
  readonly locale: LocaleCode;
  readonly h1: string;
  readonly copy: HomeBroadsheetCopy;
  /** Detected country (null until hydrated). */
  readonly geo: string | null;
  readonly viewCountry: string;
  /** Reports the calculator state (country, currency, local amount) so sibling sections follow the hero. */
  readonly onHeroChange?: (state: HeroState) => void;
}

export interface HeroState {
  readonly iso: string;
  readonly currency: string;
  /** Amount typed in the hero, in `currency`. */
  readonly amount: number;
}

const DEFAULT_AMOUNT = 42000;

/** Space-less headings (ja, zh) rise in short chunks so they can wrap on a phone. */
function riseWordsFor(h1: string, lens: string | undefined): ReturnType<typeof toRiseWords> {
  const words = toRiseWords(h1, lens || undefined);
  if (words.length > 1 || Array.from(h1).length <= 5) return words;
  const chars = Array.from(h1);
  const chunks: { text: string }[] = [];
  for (let i = 0; i < chars.length; i += 4) chunks.push({ text: chars.slice(i, i + 4).join("") });
  return chunks;
}

/** Currency of a country, or USD when we hold no exchange rate for it. */
function currencyFor(iso: string): string {
  const code = ALL_COUNTRY_MAP[iso]?.currency;
  return code && (code === "USD" || fromUSD(1, code) !== 1) ? code : "USD";
}

/** Hero (H1, one line, sentence calculator) + live result, then the tabbed charts fed by the same state. */
export function HomeHero({ locale, h1, copy, geo, viewCountry, onHeroChange }: HomeHeroProps) {
  const id = useId();
  const bcp47 = LOCALES[locale].bcp47;
  const [picked, setPicked] = useState<string | null>(null);
  const [amount, setAmount] = useState(DEFAULT_AMOUNT);
  const [edited, setEdited] = useState(false);
  const iso = picked ?? (geo && getIncomePage(geo) ? geo : "US");
  const model = getIncomePage(iso);
  const currency = currencyFor(iso);
  const usd = toUSD(amount, currency);
  useEffect(() => {
    onHeroChange?.({ iso, currency, amount });
  }, [onHeroChange, iso, currency, amount]);
  const country = getCountryByIso2(iso);
  const name = country?.forms[locale].name ?? iso;

  const options = useMemo(
    () =>
      incomePageCodes()
        .flatMap((k) => {
          const c = getCountryByIso2(k);
          return c ? [{ iso2: k, name: c.forms[locale].name }] : [];
        })
        .sort((a, b) => a.name.localeCompare(b.name, bcp47)),
    [locale, bcp47],
  );
  const compact = new Intl.NumberFormat(bcp47, { style: "currency", currency, notation: "compact", maximumFractionDigits: 0 });
  const pctFmt = useMemo(() => new Intl.NumberFormat(bcp47, { maximumFractionDigits: 1 }), [bcp47]);
  const grouped = useMemo(() => new Intl.NumberFormat(bcp47, { maximumFractionDigits: 0 }), [bcp47]);

  const result = model ? percentileOf(model, usd) : null;
  const pct = result ? headlinePct(result) : null;
  const label = !result
    ? copy.noData
    : result.kind === "bottom"
      ? fill(copy.labelBottom, { country: name })
      : result.kind === "top1"
        ? fill(copy.labelTop1, { country: name })
        : fill(copy.label, { pct: String(result.pct), country: name });
  const tier = result ? quipTier(result) : null;
  const source = model?.source === "pip-dist" ? "World Bank PIP" : "WID.world";
  const amountText = grouped.format(amount);
  const symbol =
    new Intl.NumberFormat(bcp47, { style: "currency", currency, currencyDisplay: "narrowSymbol" }).formatToParts(0).find((p) => p.type === "currency")?.value ?? currency;
  const fmtLocal = (n: number): string => compact.format(fromUSD(n, currency));

  return (
    <>
      <section className="container-page grid items-end gap-12 pb-24 pt-[clamp(48px,10vh,120px)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <RiseWords
            words={riseWordsFor(h1, copy.lens)}
            className="m-0 font-display text-hero font-medium leading-[0.94] text-balance"
          />
          <p className="mt-6 max-w-[34ch] text-lg leading-[1.45] text-fg-muted">{copy.sub}</p>
          <div className="mt-12 border-t-2 border-fg pt-6">
            <p className="m-0 max-w-[30ch] font-display text-xl leading-[2.1] [font-variation-settings:'opsz'_36]">
              {copy.pre}{" "}
              <label htmlFor={`${id}-amt`} className="mx-0.5 inline-flex items-baseline border-b-2 border-accent transition-colors focus-within:bg-accent-soft">
                <span className="sr-only">{copy.amountLabel}</span>
                <span aria-hidden="true" className="pl-0.5 font-sans text-[0.82em] font-semibold text-fg-subtle">{symbol}</span>
                <input
                  id={`${id}-amt`}
                  inputMode="numeric"
                  autoComplete="off"
                  value={amountText}
                  size={Math.max(4, amountText.length)}
                  onChange={(e) => {
                    const n = Number(e.target.value.replace(/[^0-9]/g, "").slice(0, 10));
                    setAmount(Number.isFinite(n) ? n : 0);
                    setEdited(true);
                  }}
                  className="num border-0 bg-transparent px-0.5 font-sans text-[0.82em] font-semibold text-fg outline-none"
                />
              </label>{" "}
              {copy.mid}{" "}
              <label htmlFor={`${id}-cty`} className="mx-0.5 inline-flex items-baseline border-b-2 border-accent transition-colors focus-within:bg-accent-soft">
                <span className="sr-only">{copy.countryLabel}</span>
                <select
                  id={`${id}-cty`}
                  value={iso}
                  onChange={(e) => {
                    setPicked(e.target.value);
                    setEdited(true);
                  }}
                  className="max-w-[12em] cursor-pointer appearance-none border-0 bg-transparent px-0.5 pr-5 font-sans text-[0.82em] font-semibold text-fg outline-none [background:linear-gradient(45deg,transparent_50%,var(--accent)_50%)_right_6px_top_55%/6px_6px_no-repeat,linear-gradient(-45deg,transparent_50%,var(--accent)_50%)_right_0_top_55%/6px_6px_no-repeat]"
                >
                  {options.map((o) => (
                    <option key={o.iso2} value={o.iso2} className="text-[#15171A]">
                      {o.name}
                    </option>
                  ))}
                </select>
              </label>
              {copy.post}
            </p>
          </div>
        </div>
        <div className="border-t border-fg pt-4" aria-live="polite" data-result>
          <p className="m-0 text-xs font-medium text-fg-subtle">{copy.tag}</p>
          {pct !== null ? (
            <p className="m-0 mt-6 flex items-baseline gap-2.5 text-accent-text">
              <CountUp
                value={pct}
                format={(n) => grouped.format(Math.round(n))}
                className="num font-display text-[length:var(--text-num)] font-light leading-[0.9] tracking-[-0.04em] [font-variation-settings:'opsz'_72]"
              />
              <span className="text-lg font-semibold">%</span>
            </p>
          ) : null}
          <p className="m-0 mt-2 max-w-[30ch] text-base font-medium leading-snug">{label}</p>
          {edited && tier !== null ? (
            <p key={tier} className="fade-up m-0 mt-4 max-w-[34ch] border-l-[3px] border-accent pl-4 font-display text-lg italic leading-[1.35]">
              {fill(copy.quips[tier], { country: name })}
            </p>
          ) : null}
          {model ? <DensityCurve model={model} usd={usd} youLabel={copy.you} fmt={fmtLocal} /> : null}
          {country ? (
            <Link href={localePath(locale, `/${country.slug}`)} className="link-draw mt-2 inline-block text-sm font-semibold text-accent-text">
              {viewCountry}: {name} →
            </Link>
          ) : null}
        </div>
      </section>
      {model ? (
        <HomeCharts
          model={model}
          result={result}
          usd={usd}
          countryName={name}
          copy={copy}
          fmt={fmtLocal}
          fmtPct={(n) => `${pctFmt.format(n)}%`}
          source={source}
          iso={iso}
          locale={locale}
        />
      ) : null}
    </>
  );
}
