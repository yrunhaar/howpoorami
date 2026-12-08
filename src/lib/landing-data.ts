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
