/** Income-basis caveat: where the median income is not the WID series, say so next to the figure. */
import meta from "@/generated/country-metadata.json";
import type { LocaleCode } from "@family/i18n/locales";

export type IncomeBasis = "wid-p50" | "eurostat-median";

const META = meta as unknown as Readonly<Record<string, { readonly incomeBasis?: IncomeBasis }>>;

export const EUROSTAT_NOTE: Readonly<Record<LocaleCode, string>> = {
  en: "Eurostat median equivalised disposable income; WID series excluded as an outlier.",
  es: "Mediana de la renta disponible equivalente de Eurostat; la serie de WID se excluye por ser un valor atípico.",
  de: "Median des äquivalenzgewichteten verfügbaren Einkommens (Eurostat); die WID-Reihe wurde als Ausreißer ausgeschlossen.",
  fr: "Revenu disponible équivalent médian d'Eurostat ; la série WID est exclue car aberrante.",
  "zh-cn": "欧盟统计局的等价可支配收入中位数；WID 序列因属异常值而被排除。",
  ja: "Eurostatの等価可処分所得の中央値。WIDの系列は外れ値のため除外しています。",
  pt: "Mediana do rendimento disponível equivalente do Eurostat; a série do WID foi excluída por ser um valor atípico.",
  it: "Mediana del reddito disponibile equivalente di Eurostat; la serie WID è esclusa perché anomala.",
};

export function incomeBasisOf(iso2: string): IncomeBasis {
  return META[iso2]?.incomeBasis ?? "wid-p50";
}

/** The localized caveat for a country, or null when its median income is the standard WID figure. */
export function incomeBasisNote(iso2: string, locale: LocaleCode): string | null {
  return incomeBasisOf(iso2) === "eurostat-median" ? EUROSTAT_NOTE[locale] : null;
}
