import type { LocaleCode } from "@family/i18n/locales";
import { de } from "./de";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { ja } from "./ja";
import { pt } from "./pt";
import type { TimeTexts } from "./types";
import { zhCn } from "./zh-cn";

export { TIME_IDS } from "./types";
export type { TimeTexts } from "./types";

/** Localized witty lines for every non-English locale; English lives in time-comparisons.ts. */
export const TIME_TEXTS: Readonly<Partial<Record<LocaleCode, TimeTexts>>> = { de, es, fr, it, ja, pt, "zh-cn": zhCn };
