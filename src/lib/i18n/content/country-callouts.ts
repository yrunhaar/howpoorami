import { tokenizeLocaleTable } from "@family/i18n/country-phrases";
import type { LocaleCode } from "@family/i18n/locales";

/** Country-page data callout sentences. Placeholders: {country} {share} {bottom} {from} {to} {year}. */
const RAW_CALLOUT_COPY: Readonly<Record<LocaleCode, { readonly held: string; readonly trend: string }>> = {
  en: { held: "of all private wealth in {country} is held by the top 1%. The bottom half of adults hold {bottom}.", trend: "The top 1%'s share of wealth in {country} went from {from} in {year} to {to} today." },
  es: { held: "de toda la riqueza privada de {country} está en manos del 1% superior. La mitad inferior de los adultos posee el {bottom}.", trend: "La parte de la riqueza del 1% superior en {country} pasó del {from} en {year} al {to} actual." },
  de: { held: "des privaten Vermögens in {country} halten die oberen 1 %. Die untere Hälfte der Erwachsenen hält {bottom}.", trend: "Der Vermögensanteil der oberen 1 % in {country} stieg von {from} im Jahr {year} auf heute {to}." },
  fr: { held: "de tout le patrimoine privé en {country} est détenu par le 1 % supérieur. La moitié inférieure des adultes en détient {bottom}.", trend: "La part du patrimoine du 1 % supérieur en {country} est passée de {from} en {year} à {to} aujourd'hui." },
  "zh-cn": { held: "的{country}私人财富由前1%的人持有。成年人中的后50%仅持有{bottom}。", trend: "{country}前1%的财富份额从{year}年的{from}变化为如今的{to}。" },
  ja: { held: "が{country}の民間資産のうち上位1%の保有分です。成人の下位半分が保有するのは{bottom}です。", trend: "{country}で上位1%が持つ資産の割合は、{year}年の{from}から現在の{to}になりました。" },
  pt: { held: "de todo o património privado em {country} está nas mãos do 1% do topo. A metade inferior dos adultos detém {bottom}.", trend: "A parcela do património do 1% do topo em {country} passou de {from} em {year} para {to} atualmente." },
  it: { held: "di tutta la ricchezza privata in {country} è detenuto dall'1% superiore. La metà inferiore degli adulti ne detiene il {bottom}.", trend: "La quota di ricchezza dell'1% superiore in {country} è passata dal {from} nel {year} al {to} di oggi." },
};

export const CALLOUT_COPY: Readonly<Record<LocaleCode, { readonly held: string; readonly trend: string }>> = tokenizeLocaleTable(RAW_CALLOUT_COPY);
