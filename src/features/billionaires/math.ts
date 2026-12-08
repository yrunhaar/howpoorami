/** Pure arithmetic for the billionaire comparison. Net worth and income are in US dollars. */
export const ANNUAL_RETURN_RATE = 0.08;
const SECONDS_PER_YEAR = 365.25 * 24 * 3600;

export const safeIncome = (usd: number): number => (Number.isFinite(usd) && usd > 0 ? usd : 1);
export const yearsToMatch = (netWorth: number, income: number): number => Math.round(netWorth / safeIncome(income));
export const growthPerSecond = (netWorth: number, rate = ANNUAL_RETURN_RATE): number => (netWorth * rate) / SECONDS_PER_YEAR;
export const growthPerDay = (netWorth: number, rate = ANNUAL_RETURN_RATE): number => (netWorth * rate) / 365;

/** Position (0..1) of `years` on a log10 axis from 10^minExp to 10^maxExp, clamped. */
export function logPosition(years: number, minExp = 1, maxExp = 8): number {
  const e = Math.log10(Math.max(years, 1));
  return Math.min(1, Math.max(0, (e - minExp) / (maxExp - minExp)));
}
