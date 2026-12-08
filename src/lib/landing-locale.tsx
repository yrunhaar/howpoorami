import type { Metadata } from "next";
import { IntentLanding, type IntentLink } from "@family/ui/IntentLanding";
import { buildMetadata } from "@family/seo/metadata";
import { getCountryByIso2 } from "@family/i18n/countries";
import type { LocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { SITE_URL } from "@/site.config";
import { getDictionary } from "@/lib/i18n";
import { LANDINGS } from "@/lib/landings";
import { BIG } from "@/lib/landings-core";
import { rows } from "@/lib/landing-data";
import LandingCalculator from "@/components/LandingCalculator";
import { fill } from "@/lib/landings-i18n/income-calc";
import { COMMON } from "@/lib/landings-i18n/common";
import { LANDING_ORDER, type LandingCopy } from "@/lib/landings-i18n/types";
import { ES } from "@/lib/landings-i18n/es";
import { DE } from "@/lib/landings-i18n/de";
import { FR } from "@/lib/landings-i18n/fr";
import { ZH_CN } from "@/lib/landings-i18n/zh-cn";
import { JA } from "@/lib/landings-i18n/ja";
import { PT } from "@/lib/landings-i18n/pt";
import { IT } from "@/lib/landings-i18n/it";

export type NonEnLocale = Exclude<LocaleCode, "en">;
const COPY: Readonly<Record<NonEnLocale, readonly LandingCopy[]>> = { es: ES, de: DE, fr: FR, "zh-cn": ZH_CN, ja: JA, pt: PT, it: IT };

export const LANDING_SLUGS: readonly string[] = LANDING_ORDER;
export const NON_EN_LOCALES = Object.keys(COPY) as readonly NonEnLocale[];

export function landingCopy(locale: NonEnLocale, slug: string): LandingCopy {
  const i = LANDING_ORDER.indexOf(slug as (typeof LANDING_ORDER)[number]);
  if (i < 0) throw new Error(`unknown landing ${slug}`);
  return COPY[locale][i];
}

const pct = (locale: LocaleCode, n: number) => new Intl.NumberFormat(locale === "zh-cn" ? "zh-CN" : locale, { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n / 100);

export function localeLandingMetadata(slug: string, locale: NonEnLocale): Metadata {
  const [title, description] = landingCopy(locale, slug);
  return buildMetadata({ siteUrl: SITE_URL, brand: getDictionary(locale).meta.siteName, locale, defaultPath: `/${slug}`, title, description, ogImage: `/og/en/${slug}.png` });
}

export default function LocaleLandingPage({ slug, locale }: { readonly slug: string; readonly locale: NonEnLocale }) {
  const en = LANDINGS.find((l) => l.slug === slug);
  if (!en) throw new Error(`unknown landing ${slug}`);
  const [title, description, lead, q1, a1, q2, a2] = landingCopy(locale, slug);
  const c = COMMON[locale];
  const us = rows().find((r) => r.iso2 === (en.mode === "income" ? "US" : en.preset?.country ?? "US"));
  const usName = getCountryByIso2(us?.iso2 ?? "US")?.forms[locale].name ?? "US";
  const income = en.mode === "income";
  const s = us ? (income ? us.income : us.wealth) : undefined;
  const sentence = s ? fill(income ? c.dataSentenceIncome : c.dataSentence, { country: usName, top1: pct(locale, s.top1), top10: pct(locale, s.top10), bottom50: pct(locale, s.bottom50), year: "2024" }) : "";
  const table = {
    head: c.head,
    rows: rows().filter((r) => (BIG as readonly string[]).includes(r.iso2)).map((r) => {
      const v = income ? r.income : r.wealth;
      return [getCountryByIso2(r.iso2)?.forms[locale].name ?? r.name, pct(locale, v.top1), pct(locale, v.top10), pct(locale, v.middle40), pct(locale, v.bottom50)];
    }),
  };
  const others = LANDING_ORDER.filter((s2) => s2 !== slug).slice(0, 4).map((s2): IntentLink => ({ href: localePath(locale, `/${s2}`), label: landingCopy(locale, s2)[0] }));
  const countries = ["US", "DE"].flatMap((iso) => { const k = getCountryByIso2(iso); return k ? [{ href: localePath(locale, `/${k.slug}`), label: k.forms[locale].name }] : []; });
  return (
    <IntentLanding
      locale={locale} siteUrl={SITE_URL} path={`/${slug}`} brand={getDictionary(locale).meta.siteName} homeLabel={c.home} title={title} description={description} category={en.category}
      answer={`${lead} ${sentence}`} calculator={<LandingCalculator mode={en.mode} preset={en.preset} locale={locale} />}
      sections={[{ heading: c.tableHeading, paragraphs: [c.tableIntro], table }, { heading: c.methodHeading, paragraphs: [c.methodText] }]}
      faqHeading={c.faqHeading} faq={[{ question: q1, answer: a1 }, { question: q2, answer: a2 }, { question: c.faq[0], answer: c.faq[1] }, { question: c.faq[2], answer: c.faq[3] }, { question: c.faq[4], answer: c.faq[5] }]}
      relatedHeading={c.relatedHeading} related={[{ href: localePath(locale, "/"), label: c.calc }, ...others, ...countries]}
    />
  );
}
