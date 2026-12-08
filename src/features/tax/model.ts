/** Effective tax rates by wealth class, per country, with the source and year behind each. */
export const TAX_CLASSES = ["bottom50", "middle40", "top10to1", "top1to01", "top01to001", "top001"] as const;
export type TaxClass = (typeof TAX_CLASSES)[number];

export interface TaxEntry {
  readonly bottom50: number;
  readonly middle40: number;
  readonly top10to1: number;
  readonly top1to01: number;
  readonly top01to001: number;
  readonly top001: number;
  readonly nominalTopRate: number;
  readonly source: string;
  readonly url?: string;
  readonly year: number;
}

export interface TaxCurated {
  readonly methodology: string;
  readonly sources: readonly string[];
  readonly countries: Readonly<Record<string, TaxEntry>>;
}

export interface TaxGenerated {
  readonly retrievedAt: string;
  readonly citation: string;
  readonly methodology: string;
  readonly countries: Readonly<Record<string, TaxEntry>>;
}

/** Highest rate of any class minus the top 0.01% rate: how far the very rich fall below the peak. */
export const regressivityGap = (e: TaxEntry): number => Math.max(...TAX_CLASSES.map((k) => e[k])) - e.top001;

/** Rows the chart draws, in class order. */
export const taxBars = (e: TaxEntry): readonly { readonly key: TaxClass; readonly rate: number }[] =>
  TAX_CLASSES.map((key) => ({ key, rate: e[key] }));

/** Countries ordered by name for the table; the caller supplies the name lookup. */
export const sortedTaxCodes = (t: TaxGenerated, name: (cc: string) => string): readonly string[] =>
  Object.keys(t.countries).sort((a, b) => name(a).localeCompare(name(b)));

export function checkTax(c: Readonly<Record<string, TaxEntry>>): readonly string[] {
  return Object.entries(c).flatMap(([cc, e]) => [
    ...TAX_CLASSES.filter((k) => !(e[k] > 0 && e[k] < 80)).map((k) => `${cc}.${k} out of range`),
    ...(e.source.trim() ? [] : [`${cc} has no source`]),
    ...(e.url && !/^https:\/\//.test(e.url) ? [`${cc} url not https`] : []),
  ]);
}
