"use client";

import Link from "./Link";
import { useEffect, useSyncExternalStore } from "react";
import { StateBlock } from "./StateBlock";
import { getCountryBySlug } from "../i18n/countries";
import type { LocaleCode } from "../i18n/locales";
import { stripLocale, localePath } from "../i18n/urls";
import { UI_COPY } from "../i18n/ui-copy";
import { crossLinksFor, type FamilyIndex } from "../seo/cross-links";
import type { SiteId } from "../sites";

type Rec = Readonly<Record<LocaleCode, string>>;

/** The metric noun phrase each site publishes, per locale (used inside the sentence below). */
const METRIC: Readonly<Record<SiteId, Rec>> = {
  howpoorami: {
    en: "income and wealth", es: "ingresos y riqueza", de: "Einkommen und Vermögen", fr: "les revenus et le patrimoine",
    pt: "renda e riqueza", it: "reddito e ricchezza", ja: "所得と資産", "zh-cn": "收入和财富",
  },
  howgreenami: {
    en: "per-person carbon emissions", es: "emisiones de carbono per cápita", de: "pro-Kopf-CO₂-Emissionen", fr: "les émissions de carbone par habitant",
    pt: "emissões de carbono per capita", it: "emissioni di carbonio pro capite", ja: "一人当たりの炭素排出量", "zh-cn": "人均碳排放",
  },
  howaffordable: {
    en: "housing affordability", es: "la asequibilidad de la vivienda", de: "Wohnkosten und Einkommen", fr: "l'accessibilité du logement",
    pt: "acessibilidade da habitação", it: "l'accessibilità abitativa", ja: "住宅の取得しやすさ", "zh-cn": "住房可负担性",
  },
};

const TITLE: Rec = {
  en: "{country} is not published", es: "{country} no está publicado", de: "{country} wird nicht veröffentlicht", fr: "{country} n'est pas publié",
  pt: "{country} não é publicado", it: "{country} non è pubblicato", ja: "{country}は掲載していません", "zh-cn": "未发布{country}",
};
const BODY: Rec = {
  en: "We don't publish {country} because no official, citable source for {metric} exists yet.",
  es: "No publicamos {country} porque aún no existe una fuente oficial y citable de {metric}.",
  de: "Wir veröffentlichen {country} nicht, weil es noch keine offizielle, zitierfähige Quelle für {metric} gibt.",
  fr: "Nous ne publions pas {country}, faute de source officielle et citable pour {metric}.",
  pt: "Não publicamos {country} porque ainda não existe uma fonte oficial e citável de {metric}.",
  it: "Non pubblichiamo {country} perché non esiste ancora una fonte ufficiale e citabile per {metric}.",
  ja: "{country}は、{metric}に関する公式で引用可能な出典がまだないため、掲載していません。",
  "zh-cn": "我们暂不发布{country}，因为目前还没有关于{metric}的官方、可引用的数据来源。",
};
const SEE: Rec = {
  en: "See {country} on the sister sites", es: "Consulta {country} en los sitios hermanos", de: "{country} auf den Schwesterseiten",
  fr: "Voir {country} sur les sites frères", pt: "Veja {country} nos sites irmãos", it: "Vedi {country} sui siti fratelli",
  ja: "姉妹サイトで{country}を見る", "zh-cn": "在姊妹网站查看{country}",
};
const METHODOLOGY: Rec = {
  en: "Methodology and sources", es: "Metodología y fuentes", de: "Methodik und Quellen", fr: "Méthodologie et sources",
  pt: "Metodologia e fontes", it: "Metodologia e fonti", ja: "方法論と出典", "zh-cn": "方法与数据来源",
};

/** Fill `{key}` placeholders. */
export function fill(template: string, vars: Readonly<Record<string, string>>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => vars[k] ?? m);
}

/** First path segment after the locale prefix, without a trailing slash; "" for the home. */
export function slugFromPath(pathname: string): string {
  const { path } = stripLocale(pathname);
  return path.replace(/^\/+|\/+$/g, "").split("/")[0] ?? "";
}

export interface RemovedCountryCopy { readonly title: string; readonly body: string }

/** Localized copy for a known country that this site does not publish. */
export function removedCountryCopy(site: SiteId, locale: LocaleCode, country: string): RemovedCountryCopy {
  return {
    title: fill(TITLE[locale], { country }),
    body: fill(BODY[locale], { country, metric: METRIC[site][locale] }),
  };
}

export interface SmartNotFoundProps {
  readonly site: SiteId;
  /** Sister /family.json snapshots captured at build (data/sisters.json). */
  readonly sisters: readonly FamilyIndex[];
}

/**
 * Global 404. The static shell is English; locale and slug are read from the URL after hydration.
 * A known country with no published page gets an explanation, links to the sisters that do
 * publish it, and the methodology page. No redirect: removed countries stay 404.
 */
const subscribeNone = () => () => {};
const readPath = () => window.location.pathname;
/** Server and hydration snapshot: the static shell is English, so no locale and no slug. */
const serverPath = () => "/";

export function SmartNotFound({ site, sisters }: SmartNotFoundProps) {
  const path = useSyncExternalStore(subscribeNone, readPath, serverPath);
  const { locale } = stripLocale(path);
  const slug = slugFromPath(path);
  useEffect(() => {
    document.documentElement.lang = locale === "zh-cn" ? "zh-CN" : locale;
  }, [locale]);
  const ui = UI_COPY[locale];
  const country = slug ? getCountryBySlug(slug) : undefined;
  const name = country?.forms[locale].name ?? "";
  const copy = country ? removedCountryCopy(site, locale, name) : { title: ui.notFoundTitle, body: ui.notFoundBody };
  const links = country ? crossLinksFor(site, country.slug, locale, sisters) : [];
  return (
    <main className="container-page flex min-h-[70vh] flex-col items-center justify-center gap-8 py-16 text-center">
      <p className="text-hero-number text-accent-text" aria-hidden="true">404</p>
      <StateBlock
        kind="empty"
        title={copy.title}
        body={copy.body}
        action={
          <Link href={localePath(locale, "/")} className="inline-flex min-h-11 items-center rounded-sm bg-accent px-5 text-sm font-medium text-accent-fg hover:bg-accent-hover">
            {ui.backHome}
          </Link>
        }
      />
      {country ? (
        <nav aria-label={fill(SEE[locale], { country: name })} className="flex max-w-xl flex-col items-center gap-3 text-sm">
          {links.length > 0 ? (
            <>
              <p className="text-fg-muted">{fill(SEE[locale], { country: name })}</p>
              <ul className="flex flex-wrap justify-center gap-3">
                {links.map((l) => (
                  <li key={l.site}>
                    <a href={l.url} className="inline-flex min-h-11 items-center rounded-sm border border-hairline px-4 hover:text-fg hover:underline">{l.brand}</a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <Link href={localePath(locale, "/methodology")} className="underline underline-offset-2 hover:text-fg">{METHODOLOGY[locale]}</Link>
        </nav>
      ) : null}
    </main>
  );
}
