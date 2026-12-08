import type { LocaleCode } from "@family/i18n/locales";

export type ProvenanceDataset = "wid-wealth" | "wid-income" | "pip-dist" | "frankfurter-fx" | "wb-ppp" | "wb-pop" | "eurostat-income";

/** Publisher names are proper nouns and stay as-is in every locale. */
export const PUBLISHERS: Readonly<Record<ProvenanceDataset, string>> = {
  "wid-wealth": "WID.world",
  "wid-income": "WID.world",
  "pip-dist": "World Bank PIP",
  "frankfurter-fx": "ECB",
  "wb-ppp": "World Bank",
  "wb-pop": "World Bank",
  "eurostat-income": "Eurostat",
};

/** What each dataset measures, localized (shown after the publisher). */
export const CONCEPTS: Readonly<Record<LocaleCode, Readonly<Record<ProvenanceDataset, string>>>> = {
  en: {
    "wid-wealth": "net personal wealth per adult", "wid-income": "pre-tax national income per adult",
    "pip-dist": "survey consumption or income per person", "frankfurter-fx": "reference rates via Frankfurter",
    "wb-ppp": "PPP conversion factor", "wb-pop": "population",
    "eurostat-income": "median equivalised disposable income",
  },
  es: {
    "wid-wealth": "patrimonio personal neto por adulto", "wid-income": "renta nacional antes de impuestos por adulto",
    "pip-dist": "consumo o ingreso por persona según encuestas", "frankfurter-fx": "tipos de referencia vía Frankfurter",
    "wb-ppp": "factor de conversión de PPA", "wb-pop": "población",
    "eurostat-income": "mediana de la renta disponible equivalente",
  },
  de: {
    "wid-wealth": "persönliches Nettovermögen je Erwachsenem", "wid-income": "nationales Einkommen vor Steuern je Erwachsenem",
    "pip-dist": "Konsum oder Einkommen je Person laut Erhebung", "frankfurter-fx": "Referenzkurse über Frankfurter",
    "wb-ppp": "KKP-Umrechnungsfaktor", "wb-pop": "Bevölkerung",
    "eurostat-income": "Median des äquivalenzgewichteten verfügbaren Einkommens",
  },
  fr: {
    "wid-wealth": "patrimoine personnel net par adulte", "wid-income": "revenu national avant impôt par adulte",
    "pip-dist": "consommation ou revenu par personne d'après les enquêtes", "frankfurter-fx": "taux de référence via Frankfurter",
    "wb-ppp": "facteur de conversion PPA", "wb-pop": "population",
    "eurostat-income": "revenu disponible équivalent médian",
  },
  "zh-cn": {
    "wid-wealth": "成人人均个人净财富", "wid-income": "成人人均税前国民收入",
    "pip-dist": "调查得出的人均消费或收入", "frankfurter-fx": "经 Frankfurter 提供的参考汇率",
    "wb-ppp": "购买力平价转换系数", "wb-pop": "人口",
    "eurostat-income": "等价可支配收入中位数",
  },
  ja: {
    "wid-wealth": "成人1人あたりの個人純資産", "wid-income": "成人1人あたりの税引前国民所得",
    "pip-dist": "調査に基づく1人あたり消費または所得", "frankfurter-fx": "Frankfurter経由の参考為替レート",
    "wb-ppp": "購買力平価の換算係数", "wb-pop": "人口",
    "eurostat-income": "等価可処分所得の中央値",
  },
  pt: {
    "wid-wealth": "património pessoal líquido por adulto", "wid-income": "rendimento nacional antes de impostos por adulto",
    "pip-dist": "consumo ou rendimento por pessoa segundo inquéritos", "frankfurter-fx": "taxas de referência via Frankfurter",
    "wb-ppp": "fator de conversão de PPC", "wb-pop": "população",
    "eurostat-income": "mediana do rendimento disponível equivalente",
  },
  it: {
    "wid-wealth": "patrimonio personale netto per adulto", "wid-income": "reddito nazionale al lordo delle imposte per adulto",
    "pip-dist": "consumo o reddito per persona da indagini", "frankfurter-fx": "tassi di riferimento tramite Frankfurter",
    "wb-ppp": "fattore di conversione PPA", "wb-pop": "popolazione",
    "eurostat-income": "mediana del reddito disponibile equivalente",
  },
};

export const MAP_ARIA_LABEL: Readonly<Record<LocaleCode, string>> = {
  en: "World choropleth map", es: "Mapa coroplético mundial", de: "Weltkarte (Choroplethenkarte)",
  fr: "Carte choroplèthe du monde", "zh-cn": "世界分级统计地图", ja: "世界の階級区分図",
  pt: "Mapa coroplético mundial", it: "Mappa coropletica del mondo",
};
