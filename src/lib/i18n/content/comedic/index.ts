/**
 * Public surface for locale-aware context lines (data-bound, no jokes).
 *
 * Use `getPercentileLineFor(locale, percentile, country)` and
 * from any
 * client component that has access to the active locale via
 * `useLanguage()` from `@/components/LanguageProvider`.
 */

import { fillWithCountries } from "@family/i18n/country-phrases";
import type { LocaleCode } from "@family/i18n/locales";
import type { ComedicLines, PercentileTier } from "./types";
import { en } from "./en";
import { es } from "./es";
import { de } from "./de";
import { fr } from "./fr";
import { zhCn } from "./zh-cn";
import { ja } from "./ja";
import { pt } from "./pt";
import { it } from "./it";

const LINES: Readonly<Record<LocaleCode, ComedicLines>> = {
  en,
  es,
  de,
  fr,
  "zh-cn": zhCn,
  ja,
  pt,
  it,
};

function getLines(locale: LocaleCode): ComedicLines {
  return LINES[locale] ?? LINES.en;
}

function pickTier<T extends PercentileTier>(
  tiers: readonly T[],
  value: number,
): T {
  return (
    tiers.find((t) => value >= t.min && value < t.max) ??
    tiers[tiers.length - 1]
  );
}

/**
 * Locale-aware percentile line. Picks a deterministic line within the tier
 * based on the percentile so that the same input always produces the same
 * line (avoids flicker on re-render).
 */
export function getPercentileLineFor(
  locale: LocaleCode,
  percentile: number,
  countryName: string,
): string {
  const { percentileTiers } = getLines(locale);
  const tier = pickTier(percentileTiers, percentile);
  const index = Math.abs(Math.floor((percentile * 7.3) % tier.lines.length));
  const below = Math.max(0, Math.min(100, Math.round(percentile)));
  return fillWithCountries(tier.lines[index], locale, {
    country: countryName,
    below: String(below),
    above: String(100 - below),
  });
}
