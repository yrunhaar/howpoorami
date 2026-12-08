/** Pure sanity checks for the billionaire snapshot (run at fetch time and at generate time). */

export interface Billionaire {
  readonly country: string;
  readonly name: string;
  readonly source: string;
  /** Net worth in US dollars. */
  readonly netWorth: number;
}

export const TOP_N = 10;

/** Returns human-readable problems; an empty list means the data is sane. */
export function checkBillionaires(list: readonly Billionaire[]): readonly string[] {
  const problems: string[] = [];
  if (list.length < TOP_N) problems.push(`only ${list.length} billionaires, need at least ${TOP_N}`);
  for (const b of list) {
    if (!Number.isFinite(b.netWorth) || b.netWorth <= 0) problems.push(`net worth of ${b.name} (${b.country}) is not positive`);
    if (b.name.trim() === "") problems.push(`empty name for ${b.country}`);
  }
  const top = topBillionaires(list, TOP_N);
  for (let i = 1; i < top.length; i++) {
    if (top[i].netWorth > top[i - 1].netWorth) problems.push(`top-${TOP_N} not sorted at position ${i + 1}`);
  }
  return problems;
}

/** Richest first, ties broken by name so the order is stable. */
export function topBillionaires(list: readonly Billionaire[], n: number): readonly Billionaire[] {
  return [...list].sort((a, b) => b.netWorth - a.netWorth || a.name.localeCompare(b.name)).slice(0, n);
}

const SEP = "|";
export const encodeTag = (name: string, source: string): string => `${name.replaceAll(SEP, " ")}${SEP}${source.replaceAll(SEP, " ")}`;
export function decodeTag(tag: string | undefined): { readonly name: string; readonly source: string } {
  const [name = "", ...rest] = (tag ?? "").split(SEP);
  return { name, source: rest.join(SEP) };
}
