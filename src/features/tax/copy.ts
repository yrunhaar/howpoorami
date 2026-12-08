import type { LocaleCode } from "@family/i18n/locales";

export interface TaxCopy {
  readonly tab: string;
  readonly caption: string;
  readonly fallback: string;
  readonly classes: readonly [string, string, string, string, string, string];
  readonly statutory: string;
  readonly peak: string;
  readonly colCountry: string;
  readonly colSource: string;
  readonly colYear: string;
  readonly tableTitle: string;
  readonly note: string;
  readonly sourceLink: string;
}

export const TAX_COPY: Readonly<Record<LocaleCode, TaxCopy>> = {
  en: {
    tab: "Who pays tax", caption: "Effective tax rate, all taxes, by wealth group, {country}", fallback: "No tax series for {country}. Showing {other}.",
    classes: ["Bottom 50%", "Middle 40%", "Top 10-1%", "Top 1-0.1%", "Top 0.1-0.01%", "Top 0.01%"],
    statutory: "Top statutory rate", peak: "The richest 0.01% pay {gap} points less than the group that pays most.",
    colCountry: "Country", colSource: "Source", colYear: "Year", tableTitle: "Sources for the tax-rate figures",
    note: "Effective rate = income, payroll, corporate, property, estate and consumption taxes, divided by pre-tax economic income.", sourceLink: "Source site",
  },
  es: {
    tab: "Quién paga impuestos", caption: "Tipo impositivo efectivo, todos los impuestos, por grupo de riqueza, {country}", fallback: "No hay serie fiscal para {country}. Se muestra {other}.",
    classes: ["50% inferior", "40% medio", "Top 10-1%", "Top 1-0,1%", "Top 0,1-0,01%", "Top 0,01%"],
    statutory: "Tipo legal máximo", peak: "El 0,01% más rico paga {gap} puntos menos que el grupo que más paga.",
    colCountry: "País", colSource: "Fuente", colYear: "Año", tableTitle: "Fuentes de las cifras de tipos impositivos",
    note: "Tipo efectivo = impuestos sobre la renta, nóminas, sociedades, patrimonio, sucesiones y consumo, divididos por la renta económica antes de impuestos.", sourceLink: "Sitio de la fuente",
  },
  de: {
    tab: "Wer zahlt Steuern", caption: "Effektiver Steuersatz, alle Steuern, nach Vermögensgruppe, {country}", fallback: "Für {country} gibt es keine Steuerreihe. Gezeigt wird {other}.",
    classes: ["Untere 50 %", "Mittlere 40 %", "Top 10-1 %", "Top 1-0,1 %", "Top 0,1-0,01 %", "Top 0,01 %"],
    statutory: "Spitzensteuersatz", peak: "Die reichsten 0,01 % zahlen {gap} Punkte weniger als die Gruppe, die am meisten zahlt.",
    colCountry: "Land", colSource: "Quelle", colYear: "Jahr", tableTitle: "Quellen der Steuersatz-Zahlen",
    note: "Effektiver Satz = Einkommen-, Lohn-, Unternehmens-, Vermögen-, Erbschaft- und Verbrauchsteuern, geteilt durch das ökonomische Einkommen vor Steuern.", sourceLink: "Website der Quelle",
  },
  fr: {
    tab: "Qui paie l'impôt", caption: "Taux d'imposition effectif, tous impôts, par groupe de patrimoine, {country}", fallback: "Pas de série fiscale pour {country}. {other} est affiché.",
    classes: ["50 % du bas", "40 % du milieu", "Top 10-1 %", "Top 1-0,1 %", "Top 0,1-0,01 %", "Top 0,01 %"],
    statutory: "Taux légal maximal", peak: "Les 0,01 % les plus riches paient {gap} points de moins que le groupe qui paie le plus.",
    colCountry: "Pays", colSource: "Source", colYear: "Année", tableTitle: "Sources des taux d'imposition",
    note: "Taux effectif = impôts sur le revenu, les salaires, les sociétés, le patrimoine, les successions et la consommation, rapportés au revenu économique avant impôt.", sourceLink: "Site de la source",
  },
  "zh-cn": {
    tab: "谁在纳税", caption: "按财富分组的有效税率（含所有税种），{country}", fallback: "{country}暂无税率数据，显示{other}。",
    classes: ["底层 50%", "中间 40%", "前 10-1%", "前 1-0.1%", "前 0.1-0.01%", "前 0.01%"],
    statutory: "法定最高税率", peak: "最富有的 0.01% 比缴税最多的群体少缴 {gap} 个百分点。",
    colCountry: "国家", colSource: "来源", colYear: "年份", tableTitle: "税率数据来源",
    note: "有效税率 = 所得税、工薪税、公司税、财产税、遗产税和消费税之和，除以税前经济收入。", sourceLink: "来源网站",
  },
  ja: {
    tab: "誰が税を払うか", caption: "資産層別の実効税率（全税目）、{country}", fallback: "{country}の税率データはありません。{other}を表示しています。",
    classes: ["下位50%", "中間40%", "上位10-1%", "上位1-0.1%", "上位0.1-0.01%", "上位0.01%"],
    statutory: "最高法定税率", peak: "最も裕福な0.01%は、最も多く払う層より{gap}ポイント低い負担です。",
    colCountry: "国", colSource: "出典", colYear: "年", tableTitle: "税率データの出典",
    note: "実効税率 = 所得税、給与税、法人税、資産税、相続税、消費税の合計を、税引前の経済所得で割ったもの。", sourceLink: "出典サイト",
  },
  pt: {
    tab: "Quem paga imposto", caption: "Taxa de imposto efetiva, todos os impostos, por grupo de riqueza, {country}", fallback: "Sem série fiscal para {country}. A mostrar {other}.",
    classes: ["50% inferiores", "40% do meio", "Top 10-1%", "Top 1-0,1%", "Top 0,1-0,01%", "Top 0,01%"],
    statutory: "Taxa legal máxima", peak: "Os 0,01% mais ricos pagam {gap} pontos a menos do que o grupo que mais paga.",
    colCountry: "País", colSource: "Fonte", colYear: "Ano", tableTitle: "Fontes dos números de taxas de imposto",
    note: "Taxa efetiva = impostos sobre rendimento, salários, empresas, património, heranças e consumo, divididos pelo rendimento económico antes de impostos.", sourceLink: "Site da fonte",
  },
  it: {
    tab: "Chi paga le tasse", caption: "Aliquota effettiva, tutte le imposte, per gruppo di ricchezza, {country}", fallback: "Nessuna serie fiscale per {country}. Mostro {other}.",
    classes: ["50% inferiore", "40% centrale", "Top 10-1%", "Top 1-0,1%", "Top 0,1-0,01%", "Top 0,01%"],
    statutory: "Aliquota legale massima", peak: "Lo 0,01% più ricco paga {gap} punti in meno del gruppo che paga di più.",
    colCountry: "Paese", colSource: "Fonte", colYear: "Anno", tableTitle: "Fonti delle aliquote",
    note: "Aliquota effettiva = imposte su reddito, lavoro, imprese, patrimonio, successioni e consumi, divise per il reddito economico al lordo delle imposte.", sourceLink: "Sito della fonte",
  },
};
