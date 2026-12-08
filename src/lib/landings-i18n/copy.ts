import type { LocaleCode } from "@family/i18n/locales";
import { LANDING_ORDER, type LandingCopy } from "./types";
import { ES } from "./es";
import { DE } from "./de";
import { FR } from "./fr";
import { ZH_CN } from "./zh-cn";
import { JA } from "./ja";
import { PT } from "./pt";
import { IT } from "./it";

export type NonEnLocale = Exclude<LocaleCode, "en">;
export const LANDING_COPY: Readonly<Record<NonEnLocale, readonly LandingCopy[]>> = { es: ES, de: DE, fr: FR, "zh-cn": ZH_CN, ja: JA, pt: PT, it: IT };

/** Title, description and lead for one localized landing. Pure data, safe to import from build scripts. */
export function landingCopyFor(locale: NonEnLocale, slug: string): LandingCopy {
  const i = LANDING_ORDER.indexOf(slug as (typeof LANDING_ORDER)[number]);
  if (i < 0) throw new Error(`unknown landing ${slug}`);
  return LANDING_COPY[locale][i];
}
