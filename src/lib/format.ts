import { intlLocale } from "@family/lib/format";
import type { LocaleCode } from "@family/i18n/locales";

/**
 * Active display locale. `LanguageProvider` sets it before its children render, so every
 * formatter below follows the page language without each caller threading a locale.
 */
let activeLocale: LocaleCode = "en";
export function setFormatLocale(locale: LocaleCode): void {
  activeLocale = locale;
}
const bcp = (): string => intlLocale(activeLocale);

/** Currency symbols for codes used across the dataset */
const CURRENCY_SYMBOLS: Readonly<Record<string, string>> = {
  USD: "$", CAD: "C$", AUD: "A$", NZD: "NZ$",
  GBP: "£", EUR: "€", CHF: "CHF ",
  JPY: "¥", CNY: "¥", KRW: "₩", SGD: "S$", INR: "₹",
  BRL: "R$", MXN: "MX$", CLP: "CL$", ZAR: "R",
  SEK: "kr ", NOK: "kr ", DKK: "kr ", CZK: "Kč ",
  PLN: "zł ", HUF: "Ft ",
};

export function getCurrencySymbol(currencyCode: string): string {
  return CURRENCY_SYMBOLS[currencyCode] ?? "$";
}

export function formatCurrency(
  value: number,
  currencyCode = "USD",
  compact = false
): string {
  const sym = getCurrencySymbol(currencyCode);
  if (compact) {
    const compactFmt = new Intl.NumberFormat(bcp(), { notation: "compact", maximumFractionDigits: 1 });
    if (value >= 1_000) return `${sym}${compactFmt.format(value)}`;
  }
  try {
    return new Intl.NumberFormat(bcp(), {
      style: "currency",
      currency: currencyCode,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${sym}${new Intl.NumberFormat(bcp(), { maximumFractionDigits: 0 }).format(value)}`;
  }
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat(bcp()).format(value);
}

export function formatPercent(value: number, decimals = 1): string {
  return `${new Intl.NumberFormat(bcp(), { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value)}%`;
}

/** Format a number of days as a human-readable duration (days or years). */
export function formatDaysAsYears(days: number): string {
  const years = Math.floor(days / 365);
  if (years >= 1000) {
    return `${formatNumber(years)} years`;
  }
  if (years >= 1) {
    return `${formatNumber(years)} year${years !== 1 ? "s" : ""}`;
  }
  return `${formatNumber(days)} day${days !== 1 ? "s" : ""}`;
}
