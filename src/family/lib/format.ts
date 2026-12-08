/** Locale-aware number formatting shared by pages, titles, meta and OG cards. */
import type { LocaleCode } from "../i18n/locales";

const BCP47: Readonly<Record<LocaleCode, string>> = {
  en: "en", es: "es", de: "de", fr: "fr", pt: "pt", it: "it", ja: "ja", "zh-cn": "zh-CN",
};

export const intlLocale = (locale: LocaleCode): string => BCP47[locale];

export function fmtNumber(locale: LocaleCode, n: number, digits = 0): string {
  return new Intl.NumberFormat(BCP47[locale], { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
}

export function fmtPercent(locale: LocaleCode, n: number, digits = 1): string {
  return `${fmtNumber(locale, n, digits)}${locale === "fr" || locale === "de" ? " " : ""}%`;
}

/** Whole-unit currency, e.g. "$12,300" (en) or "12.300 $" (de). */
export function fmtCurrency(locale: LocaleCode, n: number, currency = "USD"): string {
  return new Intl.NumberFormat(BCP47[locale], { style: "currency", currency, maximumFractionDigits: 0, currencyDisplay: "narrowSymbol" }).format(n);
}

export function fmtCompactCurrency(locale: LocaleCode, n: number, currency = "USD"): string {
  return new Intl.NumberFormat(BCP47[locale], { style: "currency", currency, notation: "compact", maximumFractionDigits: 1, currencyDisplay: "narrowSymbol" }).format(n);
}

/** Ordinal-free "73rd percentile" substitute: a plain integer in the locale. */
export const fmtInt = (locale: LocaleCode, n: number): string => fmtNumber(locale, Math.round(n), 0);
