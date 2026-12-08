/** Data helpers for the intent landing pages, built from the generated WID files. */
import shares from "@/generated/wealth-income-shares.json";
import meta from "@/generated/country-metadata.json";
import { getCountryByIso2 } from "@family/i18n/countries";

interface Shares { readonly top1: number; readonly top10: number; readonly middle40: number; readonly bottom50: number }
interface Row { readonly iso2: string; readonly slug: string; readonly name: string; readonly wealth: Shares; readonly income: Shares }
const SHARES = shares as unknown as Record<string, { wealthShares: Shares; incomeShares: Shares }>;
const META = meta as unknown as Record<string, { medianWealthPerAdult?: number; meanWealthPerAdult?: number; currency: string; years: { wealth: number; income: number } }>;

export const WEALTH_YEAR = 2024;
export const pct = (n: number) => `${n.toFixed(1)}%`;

export function rows(): readonly Row[] {
  return Object.entries(SHARES).flatMap(([iso2, v]) => {
    const c = getCountryByIso2(iso2);
    return c ? [{ iso2, slug: c.slug, name: c.forms.en.name, wealth: v.wealthShares, income: v.incomeShares }] : [];
  });
}

export const pick = (codes: readonly string[]) => codes.flatMap((c) => rows().filter((r) => r.iso2 === c));

export function medianMean(codes: readonly string[]) {
  return codes.flatMap((iso2) => {
    const m = META[iso2]; const c = getCountryByIso2(iso2);
    return m?.medianWealthPerAdult && m.meanWealthPerAdult && c ? [{ name: c.forms.en.name, median: m.medianWealthPerAdult, mean: m.meanWealthPerAdult, currency: m.currency }] : [];
  });
}

export const money = (n: number, currency: string) => new Intl.NumberFormat("en", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
export const countOf = () => rows().length;
export const topOneRows = () => [...rows()].sort((a, b) => b.wealth.top1 - a.wealth.top1);

// --- thresholds (added for the extended landing set) ---
import { ALL_COUNTRY_MAP } from "@/data/countries-extended";
import { GLOBAL_STATS, getWealthThresholds } from "@/data/wealth-data";
import { getIncomePage } from "@/lib/income-page";

/** Wealth thresholds (USD) per adult for the given countries: median, top 10%, top 1%, top 0.1%. */
export function wealthThresholdRows(codes: readonly string[]) {
  return codes.flatMap((iso2) => {
    const country = ALL_COUNTRY_MAP[iso2]; const c = getCountryByIso2(iso2);
    if (!country || !c) return [];
    const t = getWealthThresholds(country);
    return [{ name: c.forms.en.name, p50: t.p50, p90: t.p90, p99: t.p99, p999: t.p999 }];
  });
}

/** Income thresholds (USD, pre-tax per adult): median and the 90th and 99th percentiles. */
export function incomeThresholdRows(codes: readonly string[]) {
  return codes.flatMap((iso2) => {
    const m = getIncomePage(iso2); const c = getCountryByIso2(iso2);
    const at = (p: number) => m?.thresholds.find((t) => t.p === p)?.usd;
    return m && c && m.medianUsd && at(90) && at(99) ? [{ name: c.forms.en.name, p50: m.medianUsd, p90: at(90) as number, p99: at(99) as number, bottom50: m.shares?.bottom50 ?? 0 }] : [];
  });
}

export const usd = (n: number) => money(n, "USD");
export const giniRows = (codes: readonly string[]) =>
  codes.flatMap((iso2) => {
    const country = ALL_COUNTRY_MAP[iso2]; const c = getCountryByIso2(iso2);
    return country && c ? [{ name: c.forms.en.name, gini: country.giniWealth, top1: country.wealthShares.top1, bottom50: country.wealthShares.bottom50 }] : [];
  });
export const giniRanked = (n: number) =>
  giniRows(Object.keys(ALL_COUNTRY_MAP).filter((k) => k !== "GLOBAL")).sort((a, b) => b.gini - a.gini).slice(0, n);
export const worldThresholds = () => getWealthThresholds(ALL_COUNTRY_MAP["GLOBAL"]);
export { GLOBAL_STATS };
