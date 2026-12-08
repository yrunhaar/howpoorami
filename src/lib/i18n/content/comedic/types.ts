/**
 * Shared types for the context-line content modules (one `ContextLines` per locale).
 * Lines may include `{country}`, `{above}` (share of adults with more) and `{below}` (share with less).
 */

export interface PercentileTier {
  readonly min: number;
  readonly max: number;
  readonly lines: readonly string[];
}

export interface ComedicLines {
  readonly percentileTiers: readonly PercentileTier[];
}
