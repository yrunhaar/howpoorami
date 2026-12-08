/** Localizes the English "(accessed 8 Dec 2026)" tail on source lines for the locales whose translators kept it. */
import type { LocaleCode } from "@family/i18n/locales";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"] as const;

const FORMATS: Readonly<Partial<Record<LocaleCode, (d: number, m: number, y: number) => string>>> = {
  de: (d, m, y) => `abgerufen am ${d}. ${["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sept.", "Okt.", "Nov.", "Dez."][m]} ${y}`,
  fr: (d, m, y) => `consulté le ${d} ${["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."][m]} ${y}`,
  ja: (d, m, y) => `閲覧日 ${y}年${m + 1}月${d}日`,
  "zh-cn": (d, m, y) => `访问于 ${y} 年 ${m + 1} 月 ${d} 日`,
  pt: (d, m, y) => `consultado em ${d} ${["jan.", "fev.", "mar.", "abr.", "mai.", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."][m]} ${y}`,
};

/** Replace "(accessed D Mon YYYY)" with the locale's own wording; text already localized is left alone. */
export function localizeAccessed(text: string, locale: LocaleCode): string {
  const fmt = FORMATS[locale];
  if (!fmt) return text;
  return text.replace(/\(accessed (\d{1,2}) ([A-Za-z]{3}) (\d{4})\)/, (all, d: string, mon: string, y: string) => {
    const m = MONTHS.indexOf(mon.toLowerCase() as (typeof MONTHS)[number]);
    return m < 0 ? all : `(${fmt(Number(d), m, Number(y))})`;
  });
}
