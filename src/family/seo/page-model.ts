/** Quality-gate inputs for a country page, derived from its income page model. Pure. */
import type { QualityModel } from "./quality";

export interface CountryFacts {
  readonly medianUsd: number | null;
  readonly meanUsd: number | null;
  readonly gini: number | null;
  readonly shares: { readonly top1: number; readonly top10: number; readonly middle40: number; readonly bottom50: number } | null;
  readonly thresholds: readonly unknown[];
  readonly deciles: readonly number[] | null;
  readonly wealth: boolean;
  readonly year: number;
}

/**
 * Words of data-conditional text the country template renders. The templates are
 * fixed, so this is a declared constant; audit-html measures the real count.
 */
export const COUNTRY_TEMPLATE_WORDS = 320;

const finite = (n: number | null | undefined): n is number => typeof n === "number" && Number.isFinite(n);

export function countFacts(f: CountryFacts): number {
  const shares = f.shares ? Object.values(f.shares).filter(finite).length : 0;
  const deciles = f.deciles ? f.deciles.filter(finite).length : 0;
  return [f.medianUsd, f.meanUsd, f.gini].filter(finite).length + shares + Math.min(f.thresholds.length, 10) + Math.min(deciles, 10) + (f.wealth ? 3 : 0);
}

export function countryQuality(f: CountryFacts, neighbourLinks: number, sources: number): QualityModel {
  const series = f.thresholds.length >= 2 || (f.deciles?.length ?? 0) >= 5 || f.shares ? 1 : 0;
  return {
    facts: countFacts(f),
    series,
    hasComparison: finite(f.gini) || f.thresholds.length >= 2 || (f.deciles?.length ?? 0) >= 5,
    sources,
    links: 3 + neighbourLinks,
    words: COUNTRY_TEMPLATE_WORDS,
    nullHeadline: !finite(f.medianUsd) && !finite(f.meanUsd) && !finite(f.gini),
    tier: "core",
  };
}
