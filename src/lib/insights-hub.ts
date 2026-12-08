/** Insights hub copy per locale (kept free of component imports so build scripts can read it). */
import type { LocaleCode } from "@family/i18n/locales";
import type { InsightsHubCopy } from "@family/insights/labels";

export const INSIGHTS_HUB: Readonly<Record<LocaleCode, InsightsHubCopy>> = {
  en: {
    title: "Insights: how income and wealth are shared",
    description: "Data-driven reads on who owns what, built on open research data, with the source and year for every number.",
    intro: "Short, sourced reads on how income and wealth are shared. Every figure is bound to the data on this site, labelled with its year and linked to its source.",
  },
  es: {
    title: "Análisis: cómo se reparten los ingresos y la riqueza",
    description: "Lecturas basadas en datos abiertos sobre quién posee qué, con la fuente y el año de cada cifra.",
    intro: "Textos breves y con fuentes sobre cómo se reparten los ingresos y la riqueza. Cada cifra procede de los datos de este sitio, indica su año y enlaza con su fuente.",
  },
  de: {
    title: "Analysen: wie Einkommen und Vermögen verteilt sind",
    description: "Datenbasierte Beiträge dazu, wem was gehört, auf Grundlage offener Forschungsdaten, mit Quelle und Jahr zu jeder Zahl.",
    intro: "Kurze Beiträge mit Quellen dazu, wie Einkommen und Vermögen verteilt sind. Jede Zahl stammt aus den Daten dieser Website, nennt ihr Jahr und verlinkt ihre Quelle.",
  },
  fr: {
    title: "Analyses : comment revenus et patrimoine sont répartis",
    description: "Des lectures fondées sur des données ouvertes sur qui possède quoi, avec la source et l'année de chaque chiffre.",
    intro: "Des textes courts et sourcés sur la répartition des revenus et du patrimoine. Chaque chiffre provient des données de ce site, indique son année et renvoie à sa source.",
  },
  "zh-cn": {
    title: "洞察：收入与财富如何分配",
    description: "基于开放研究数据，解读谁拥有什么，每个数字都标明来源与年份。",
    intro: "关于收入与财富如何分配的简短、附来源的解读。每个数字都来自本站数据，标注年份并链接到来源。",
  },
  ja: {
    title: "インサイト：所得と資産はどう分け合われているか",
    description: "オープンな研究データに基づき、誰が何を持っているかを読み解きます。すべての数値に出典と年を示します。",
    intro: "所得と資産の分配について、出典付きで短くまとめた解説です。数値はすべて本サイトのデータに基づき、年を明記し、出典へリンクしています。",
  },
  pt: {
    title: "Análises: como se repartem o rendimento e a riqueza",
    description: "Leituras baseadas em dados abertos sobre quem possui o quê, com a fonte e o ano de cada número.",
    intro: "Textos breves e com fontes sobre como se repartem o rendimento e a riqueza. Cada número provém dos dados deste site, indica o seu ano e liga à sua fonte.",
  },
  it: {
    title: "Analisi: come sono distribuiti reddito e ricchezza",
    description: "Letture basate su dati aperti su chi possiede cosa, con la fonte e l'anno di ogni numero.",
    intro: "Testi brevi e con fonti su come sono distribuiti reddito e ricchezza. Ogni cifra proviene dai dati di questo sito, indica il suo anno e rimanda alla sua fonte.",
  },
};
