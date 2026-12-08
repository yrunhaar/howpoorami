/**
 * Programmatic quality gate: measured on the page model, not rendered HTML.
 * Long-tail pages below the bar are not emitted; core pages below the bar are
 * emitted noindex and left out of the sitemap.
 */
export interface QualityModel {
  /** Data facts unique to this page. */
  readonly facts: number;
  /** Own chart series. */
  readonly series: number;
  /** A rank, neighbours, or a trend over >= 5 years. */
  readonly hasComparison: boolean;
  /** Sources listed with a year. */
  readonly sources: number;
  readonly links: number;
  /** Words of data-conditional text. */
  readonly words: number;
  /** True when a headline value is null/NaN. */
  readonly nullHeadline: boolean;
  /** Long-tail pages are dropped, core pages are noindexed. */
  readonly tier: "core" | "long-tail";
}

export interface QualityResult {
  readonly indexable: boolean;
  readonly emit: boolean;
  readonly reasons: readonly string[];
}

export const QUALITY_BAR = { facts: 3, series: 1, sources: 1, links: 3, words: 250 } as const;

export function assess(m: QualityModel): QualityResult {
  const reasons: string[] = [];
  if (m.facts < QUALITY_BAR.facts) reasons.push(`facts ${m.facts} < ${QUALITY_BAR.facts}`);
  if (m.series < QUALITY_BAR.series) reasons.push("no chart series");
  if (!m.hasComparison) reasons.push("no computed comparison");
  if (m.sources < QUALITY_BAR.sources) reasons.push("no sources with years");
  if (m.links < QUALITY_BAR.links) reasons.push(`links ${m.links} < ${QUALITY_BAR.links}`);
  if (m.words < QUALITY_BAR.words) reasons.push(`words ${m.words} < ${QUALITY_BAR.words}`);
  if (m.nullHeadline) reasons.push("null or NaN headline value");
  const ok = reasons.length === 0;
  return { indexable: ok, emit: ok || m.tier === "core", reasons };
}
