import type { LocaleCode } from "@family/i18n/locales";
import { rows, topOneRows, worldThresholds } from "@/lib/landing-data";
import { fill } from "@/lib/landings-i18n/income-calc";
import { LANDING_ORDER, type LandingBody } from "@/lib/landings-i18n/types";
import { BODY_ES } from "@/lib/landings-i18n/body-es";
import { BODY_DE } from "@/lib/landings-i18n/body-de";
import { BODY_FR } from "@/lib/landings-i18n/body-fr";
import { BODY_ZH_CN } from "@/lib/landings-i18n/body-zh-cn";
import { BODY_JA } from "@/lib/landings-i18n/body-ja";
import { BODY_PT } from "@/lib/landings-i18n/body-pt";
import { BODY_IT } from "@/lib/landings-i18n/body-it";

export type BodyLocale = Exclude<LocaleCode, "en">;
const BODY: Readonly<Record<BodyLocale, readonly LandingBody[]>> = { es: BODY_ES, de: BODY_DE, fr: BODY_FR, "zh-cn": BODY_ZH_CN, ja: BODY_JA, pt: BODY_PT, it: BODY_IT };

const nf = (locale: LocaleCode) => (locale === "zh-cn" ? "zh-CN" : locale);
const pct = (locale: LocaleCode, n: number) => new Intl.NumberFormat(nf(locale), { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n / 100);
const usd = (locale: LocaleCode, n: number) => new Intl.NumberFormat(nf(locale), { style: "currency", currency: "USD", currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(n);

/** Localized body for a landing with the data placeholders filled via Intl. */
export function landingBody(locale: BodyLocale, slug: string): LandingBody {
  const i = LANDING_ORDER.indexOf(slug as (typeof LANDING_ORDER)[number]);
  if (i < 0) throw new Error(`unknown landing ${slug}`);
  const top = topOneRows();
  const vars = {
    min: pct(locale, top.at(-1)?.wealth.top1 ?? 0),
    max: pct(locale, top[0]?.wealth.top1 ?? 0),
    p90: usd(locale, worldThresholds().p90),
    us: pct(locale, rows().find((r) => r.iso2 === "US")?.wealth.bottom50 ?? 0),
  };
  const b = BODY[locale][i];
  return { s: b.s.map(([h, p]) => [h, fill(p, vars)] as const), f: b.f.map(([q, a]) => [q, fill(a, vars)] as const) };
}

/** Whitespace words for Latin scripts; non-space characters for zh-cn and ja. */
export const textSize = (locale: LocaleCode, text: string): number =>
  locale === "zh-cn" || locale === "ja" ? text.replace(/\s/g, "").length : text.split(/\s+/).filter(Boolean).length;
