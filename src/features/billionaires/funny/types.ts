export interface LineTier {
  readonly min: number;
  readonly max: number;
  readonly lines: readonly string[];
}

/** Per locale: tiers by percentile (0-100) and by years-to-match. Placeholders: {country}, {name}, {years}. */
export interface FunnyLines {
  readonly percentileTiers: readonly LineTier[];
  readonly yearsTiers: readonly LineTier[];
}
