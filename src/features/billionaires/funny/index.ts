import { fillWithCountries } from "@family/i18n/country-phrases";
import type { LocaleCode } from "@family/i18n/locales";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { ja } from "./ja";
import { pt } from "./pt";
import { zhCn } from "./zh-cn";
import type { FunnyLines, LineTier } from "./types";

export const FUNNY: Readonly<Record<LocaleCode, FunnyLines>> = { en, de, es, fr, it, ja, pt, "zh-cn": zhCn };

const linesFor = (locale: LocaleCode): FunnyLines => FUNNY[locale] ?? en;

/** Tier containing `value`; falls back to the last tier. */
export function pickTier(tiers: readonly LineTier[], value: number): LineTier {
  return tiers.find((t) => value >= t.min && value < t.max) ?? tiers[tiers.length - 1];
}

/** Deterministic pick: the same input always gives the same line (no flicker on re-render). */
export function pickLine(tier: LineTier, seed: number): string {
  return tier.lines[Math.abs(Math.floor(seed)) % tier.lines.length];
}

export function funnyPercentileLine(locale: LocaleCode, percentile: number, countryName: string): string {
  const tier = pickTier(linesFor(locale).percentileTiers, percentile);
  return fillWithCountries(pickLine(tier, percentile * 7.3), locale, { country: countryName });
}

export function funnyYearsLine(locale: LocaleCode, years: number, name: string, formattedYears: string): string {
  const tier = pickTier(linesFor(locale).yearsTiers, years);
  return pickLine(tier, years * 3.7).replaceAll("{name}", name).replaceAll("{years}", formattedYears);
}
