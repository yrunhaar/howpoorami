/**
 * Currency conversion utilities.
 *
 * Exchange rates are fetched at build time by scripts/fetch-all-data.mjs
 * from the ECB via Frankfurter API, stored in src/generated/exchange-rates.json.
 *
 * Rates are "units of local currency per 1 USD".
 */

import rawRates from "../generated/exchange-rates.json";

const rates = (rawRates as { rates: Record<string, number> }).rates ?? {};

const BUILD_RATES: Readonly<Record<string, number>> = {
  USD: 1,
  ...rates,
};

/** Live rates replace the build-time ones after a successful client refresh (immutable swap). */
let RATES_PER_USD: Readonly<Record<string, number>> = BUILD_RATES;

export const FX_ENDPOINT = "https://api.frankfurter.dev/v1/latest?base=USD";

/**
 * Merge fresh ECB rates over the build-time ones. A rate that moved more than
 * 30% from the build-time value, or is not a positive finite number, is ignored.
 */
export function mergeLiveRates(
  base: Readonly<Record<string, number>>,
  live: Readonly<Record<string, number>>,
): Readonly<Record<string, number>> {
  const next: Record<string, number> = { ...base };
  for (const [ccy, v] of Object.entries(live)) {
    const old = base[ccy];
    if (!Number.isFinite(v) || v <= 0) continue;
    if (old !== undefined && Math.abs(v - old) / old > 0.3) continue;
    next[ccy] = v;
  }
  return next;
}

/** Client-side refresh of ECB rates (Frankfurter). Fails silently to the build-time rates. */
export async function refreshRates(fetchImpl: typeof fetch = fetch): Promise<boolean> {
  try {
    const res = await fetchImpl(FX_ENDPOINT, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return false;
    const json = (await res.json()) as { rates?: Record<string, number> };
    if (!json.rates) return false;
    RATES_PER_USD = mergeLiveRates(BUILD_RATES, json.rates);
    return true;
  } catch {
    return false;
  }
}

/** Convert a local-currency amount to USD. */
export function toUSD(amount: number, currencyCode: string): number {
  const rate = RATES_PER_USD[currencyCode];
  if (rate === undefined) {
    if (process.env.NODE_ENV === "development") {
      console.warn(`[currency] Unknown currency code "${currencyCode}", treating as USD`);
    }
    return amount;
  }
  return amount / rate;
}

/** Convert a USD amount to local currency. */
export function fromUSD(amountUSD: number, currencyCode: string): number {
  const rate = RATES_PER_USD[currencyCode];
  if (rate === undefined) {
    if (process.env.NODE_ENV === "development") {
      console.warn(`[currency] Unknown currency code "${currencyCode}", treating as USD`);
    }
    return amountUSD;
  }
  return amountUSD * rate;
}

/** Currency code of a country when we hold an exchange rate for it, otherwise USD. */
export function currencyForCountry(currency: string | undefined): string {
  return currency && (currency === "USD" || fromUSD(1, currency) !== 1) ? currency : "USD";
}
