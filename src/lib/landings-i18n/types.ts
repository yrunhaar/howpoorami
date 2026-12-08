/** One localized landing: title, meta description, answer lead, and two page-specific FAQ pairs. */
export type LandingCopy = readonly [title: string, description: string, lead: string, q1: string, a1: string, q2: string, a2: string];

/** Order matches LANDING_ORDER in landing-locale.tsx. */
export const LANDING_ORDER = [
  "how-rich-am-i", "net-worth-percentile", "income-percentile-calculator", "am-i-middle-class", "top-1-percent", "how-much-am-i-worth",
  "how-much-money-to-be-rich", "top-10-percent", "median-net-worth", "wealth-inequality-by-country", "how-rich-am-i-compared-to-the-world", "am-i-in-the-bottom-half",
] as const;
export type LandingSlug = (typeof LANDING_ORDER)[number];

/** Long-form body for one landing: two page-specific sections and the full FAQ. */
export interface LandingBody {
  readonly s: readonly (readonly [heading: string, paragraph: string])[];
  readonly f: readonly (readonly [question: string, answer: string])[];
}
