/** Pure sanity checks for src/generated/country-metadata.json. Fail closed: any violation throws. */

export interface MetaEntry {
  readonly name: string;
  readonly medianIncome: number;
  readonly incomeBasis: "wid-p50" | "eurostat-median";
}

export interface MetaBounds {
  /** US median income (USD) from the same definition. */
  readonly usMedian: number;
  /** Lowest PIP median (USD, 2021 PPP, annual) across the committed snapshot. */
  readonly pipFloor: number;
  /** WID median / Eurostat median (both EUR) above which WID is rejected as an outlier. */
  readonly maxEurostatRatio: number;
}

export const DEFAULT_BOUNDS = { maxMultipleOfUs: 3, minMultipleOfPipFloor: 0.5, maxEurostatRatio: 2.5 } as const;

export function isRawCode(name: string, key: string): boolean {
  return !name.trim() || name.trim().toUpperCase() === key.toUpperCase() || /^[A-Z]{2,3}$/.test(name.trim());
}

/** WID is rejected for a country when its EUR median is implausibly far above Eurostat's. */
export function widIsOutlier(widEur: number, eurostatEur: number | undefined, maxRatio = DEFAULT_BOUNDS.maxEurostatRatio): boolean {
  return eurostatEur != null && eurostatEur > 0 && widEur / eurostatEur > maxRatio;
}

export function validateMetadata(meta: Readonly<Record<string, MetaEntry>>, b: MetaBounds): string[] {
  const errs: string[] = [];
  for (const [key, e] of Object.entries(meta)) {
    if (key !== "GLOBAL" && isRawCode(e.name, key)) errs.push(`${key}: name "${e.name}" is empty or a raw code`);
    if (!Number.isFinite(e.medianIncome) || e.medianIncome <= 0) errs.push(`${key}: medianIncome ${e.medianIncome} not positive`);
    else if (key !== "GLOBAL") {
      if (e.medianIncome > b.usMedian * DEFAULT_BOUNDS.maxMultipleOfUs) errs.push(`${key}: medianIncome ${e.medianIncome} > ${DEFAULT_BOUNDS.maxMultipleOfUs}x US (${b.usMedian})`);
      if (e.medianIncome < b.pipFloor * DEFAULT_BOUNDS.minMultipleOfPipFloor) errs.push(`${key}: medianIncome ${e.medianIncome} < 0.5x lowest PIP (${b.pipFloor})`);
    }
  }
  return errs;
}

export function assertMetadata(meta: Readonly<Record<string, MetaEntry>>, b: MetaBounds): void {
  const errs = validateMetadata(meta, b);
  if (errs.length) throw new Error(`generate: country-metadata sanity failed:\n  ${errs.join("\n  ")}`);
}
