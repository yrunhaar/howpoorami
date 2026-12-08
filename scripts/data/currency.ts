/** ISO 4217 currency of each country WID reports wealth for (static fact, not a data series). */
export const CURRENCY_BY_ISO2: Readonly<Record<string, string>> = {
  AT: "EUR", BE: "EUR", CA: "CAD", CH: "CHF", CN: "CNY", CY: "EUR", DE: "EUR", DK: "DKK", EE: "EUR",
  ES: "EUR", FI: "EUR", FR: "EUR", GB: "GBP", GR: "EUR", HR: "EUR", HU: "HUF", ID: "IDR", IE: "EUR",
  IN: "INR", IS: "ISK", IT: "EUR", KR: "KRW", LU: "EUR", LV: "EUR", MT: "EUR", NL: "EUR", NO: "NOK",
  PL: "PLN", PT: "EUR", RU: "RUB", SE: "SEK", SI: "EUR", SK: "EUR", US: "USD", UY: "UYU", ZA: "ZAR",
  WO: "USD",
};
