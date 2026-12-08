import type { Row } from "./schema";

export type Outcome = "pass" | "hold" | "fail";

export interface MetricBounds {
  readonly min: number;
  readonly max: number;
  /** Max relative change vs the previous snapshot of the same vintage. Default 0.15. */
  readonly maxDelta?: number;
}

export interface ValidateOptions {
  readonly bounds: Readonly<Record<string, MetricBounds>>;
  readonly minRows: number;
  readonly minCountries: number;
  /** Allowed fraction of previous countries that may vanish. Default 0.02. */
  readonly maxCountryDrop?: number;
  readonly previous?: { readonly vintage: string; readonly rows: readonly Row[] };
  readonly vintage: string;
}

export interface ValidationResult {
  readonly outcome: Outcome;
  readonly reasons: readonly string[];
  readonly changes: number;
}

const key = (r: Pick<Row, "geo" | "metric" | "year">) => `${r.geo}|${r.metric}|${r.year}`;

/**
 * Fail closed. FAIL = the data is malformed (never written). HOLD = plausible but
 * suspicious (needs a human). A new vintage skips the delta check (bounds only).
 */
export function validateRows(rows: readonly Row[], opts: ValidateOptions): ValidationResult {
  const fails: string[] = [];
  const holds: string[] = [];

  if (rows.length < opts.minRows) fails.push(`rows ${rows.length} < ${opts.minRows}`);
  const countries = new Set(rows.map((r) => r.geo));
  if (countries.size < opts.minCountries) {
    fails.push(`countries ${countries.size} < ${opts.minCountries}`);
  }
  for (const r of rows) {
    if (!Number.isFinite(r.value)) {
      fails.push(`non-finite ${key(r)}`);
      continue;
    }
    const b = opts.bounds[r.metric];
    if (!b) {
      fails.push(`no bounds for metric ${r.metric}`);
      continue;
    }
    if (r.value < b.min || r.value > b.max) {
      fails.push(`out of bounds ${key(r)}=${r.value} not in [${b.min}, ${b.max}]`);
    }
  }
  const failCap = fails.slice(0, 10);
  if (fails.length > 0) {
    return { outcome: "fail", reasons: failCap, changes: 0 };
  }

  let changes = 0;
  const prev = opts.previous;
  if (prev) {
    const prevMap = new Map(prev.rows.map((r) => [key(r), r.value]));
    for (const r of rows) {
      const old = prevMap.get(key(r));
      if (old !== undefined && old !== r.value) changes += 1;
    }
    if (prev.vintage === opts.vintage) {
      for (const r of rows) {
        const old = prevMap.get(key(r));
        if (old === undefined || old === 0) continue;
        const delta = Math.abs(r.value - old) / Math.abs(old);
        const max = opts.bounds[r.metric]?.maxDelta ?? 0.15;
        if (delta > max) {
          holds.push(`delta ${key(r)} ${old} -> ${r.value} (${(delta * 100).toFixed(1)}%)`);
        }
      }
    }
    const prevCountries = new Set(prev.rows.map((r) => r.geo));
    const lost = [...prevCountries].filter((g) => !countries.has(g));
    const maxDrop = opts.maxCountryDrop ?? 0.02;
    if (prevCountries.size > 0 && lost.length / prevCountries.size > maxDrop) {
      holds.push(`coverage drop ${lost.length}/${prevCountries.size}: ${lost.slice(0, 8).join(",")}`);
    }
  }
  if (holds.length > 0) return { outcome: "hold", reasons: holds.slice(0, 10), changes };
  return { outcome: "pass", reasons: [], changes };
}
