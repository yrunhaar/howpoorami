/**
 * Country name translations.
 *
 * Used in localized page titles, descriptions, headings, and any place the
 * country name is shown to a user in their language. Falls back to the
 * English name if a translation is missing.
 */

import type { LocaleCode } from "./locales";
import { COUNTRY_META, type CountryMeta } from "./country-meta";
import countryTable from "./country-table.generated.json";
import { derivePhrases } from "./country-grammar";

export type CountryNamesByLocale = Readonly<
  Partial<Record<LocaleCode, string>>
>;

export const COUNTRY_NAMES: Readonly<Record<string, CountryNamesByLocale>> = {
  GLOBAL: {
    en: "Global",
    es: "Global",
    de: "Global",
    fr: "Mondial",
    "zh-cn": "全球",
    ja: "グローバル",
    pt: "Global",
    it: "Globale",
  },
  US: {
    en: "United States",
    es: "Estados Unidos",
    de: "Vereinigte Staaten",
    fr: "États-Unis",
    "zh-cn": "美国",
    ja: "アメリカ",
    pt: "Estados Unidos",
    it: "Stati Uniti",
  },
  GB: {
    en: "United Kingdom",
    es: "Reino Unido",
    de: "Vereinigtes Königreich",
    fr: "Royaume-Uni",
    "zh-cn": "英国",
    ja: "イギリス",
    pt: "Reino Unido",
    it: "Regno Unito",
  },
  FR: {
    en: "France",
    es: "Francia",
    de: "Frankreich",
    fr: "France",
    "zh-cn": "法国",
    ja: "フランス",
    pt: "França",
    it: "Francia",
  },
  DE: {
    en: "Germany",
    es: "Alemania",
    de: "Deutschland",
    fr: "Allemagne",
    "zh-cn": "德国",
    ja: "ドイツ",
    pt: "Alemanha",
    it: "Germania",
  },
  NL: {
    en: "The Netherlands",
    es: "Países Bajos",
    de: "Niederlande",
    fr: "Pays-Bas",
    "zh-cn": "荷兰",
    ja: "オランダ",
    pt: "Países Baixos",
    it: "Paesi Bassi",
  },
  CA: {
    en: "Canada",
    es: "Canadá",
    de: "Kanada",
    fr: "Canada",
    "zh-cn": "加拿大",
    ja: "カナダ",
    pt: "Canadá",
    it: "Canada",
  },
  AU: {
    en: "Australia",
    es: "Australia",
    de: "Australien",
    fr: "Australie",
    "zh-cn": "澳大利亚",
    ja: "オーストラリア",
    pt: "Austrália",
    it: "Australia",
  },
  NZ: {
    en: "New Zealand",
    es: "Nueva Zelanda",
    de: "Neuseeland",
    fr: "Nouvelle-Zélande",
    "zh-cn": "新西兰",
    ja: "ニュージーランド",
    pt: "Nova Zelândia",
    it: "Nuova Zelanda",
  },
  JP: {
    en: "Japan",
    es: "Japón",
    de: "Japan",
    fr: "Japon",
    "zh-cn": "日本",
    ja: "日本",
    pt: "Japão",
    it: "Giappone",
  },
  KR: {
    en: "South Korea",
    es: "Corea del Sur",
    de: "Südkorea",
    fr: "Corée du Sud",
    "zh-cn": "韩国",
    ja: "韓国",
    pt: "Coreia do Sul",
    it: "Corea del Sud",
  },
  CN: {
    en: "China",
    es: "China",
    de: "China",
    fr: "Chine",
    "zh-cn": "中国",
    ja: "中国",
    pt: "China",
    it: "Cina",
  },
  SG: {
    en: "Singapore",
    es: "Singapur",
    de: "Singapur",
    fr: "Singapour",
    "zh-cn": "新加坡",
    ja: "シンガポール",
    pt: "Singapura",
    it: "Singapore",
  },
  IN: {
    en: "India",
    es: "India",
    de: "Indien",
    fr: "Inde",
    "zh-cn": "印度",
    ja: "インド",
    pt: "Índia",
    it: "India",
  },
  BR: {
    en: "Brazil",
    es: "Brasil",
    de: "Brasilien",
    fr: "Brésil",
    "zh-cn": "巴西",
    ja: "ブラジル",
    pt: "Brasil",
    it: "Brasile",
  },
  MX: {
    en: "Mexico",
    es: "México",
    de: "Mexiko",
    fr: "Mexique",
    "zh-cn": "墨西哥",
    ja: "メキシコ",
    pt: "México",
    it: "Messico",
  },
  CL: {
    en: "Chile",
    es: "Chile",
    de: "Chile",
    fr: "Chili",
    "zh-cn": "智利",
    ja: "チリ",
    pt: "Chile",
    it: "Cile",
  },
  ZA: {
    en: "South Africa",
    es: "Sudáfrica",
    de: "Südafrika",
    fr: "Afrique du Sud",
    "zh-cn": "南非",
    ja: "南アフリカ",
    pt: "África do Sul",
    it: "Sudafrica",
  },
  SE: {
    en: "Sweden",
    es: "Suecia",
    de: "Schweden",
    fr: "Suède",
    "zh-cn": "瑞典",
    ja: "スウェーデン",
    pt: "Suécia",
    it: "Svezia",
  },
  NO: {
    en: "Norway",
    es: "Noruega",
    de: "Norwegen",
    fr: "Norvège",
    "zh-cn": "挪威",
    ja: "ノルウェー",
    pt: "Noruega",
    it: "Norvegia",
  },
  DK: {
    en: "Denmark",
    es: "Dinamarca",
    de: "Dänemark",
    fr: "Danemark",
    "zh-cn": "丹麦",
    ja: "デンマーク",
    pt: "Dinamarca",
    it: "Danimarca",
  },
  FI: {
    en: "Finland",
    es: "Finlandia",
    de: "Finnland",
    fr: "Finlande",
    "zh-cn": "芬兰",
    ja: "フィンランド",
    pt: "Finlândia",
    it: "Finlandia",
  },
  CH: {
    en: "Switzerland",
    es: "Suiza",
    de: "Schweiz",
    fr: "Suisse",
    "zh-cn": "瑞士",
    ja: "スイス",
    pt: "Suíça",
    it: "Svizzera",
  },
  IT: {
    en: "Italy",
    es: "Italia",
    de: "Italien",
    fr: "Italie",
    "zh-cn": "意大利",
    ja: "イタリア",
    pt: "Itália",
    it: "Italia",
  },
  ES: {
    en: "Spain",
    es: "España",
    de: "Spanien",
    fr: "Espagne",
    "zh-cn": "西班牙",
    ja: "スペイン",
    pt: "Espanha",
    it: "Spagna",
  },
  PT: {
    en: "Portugal",
    es: "Portugal",
    de: "Portugal",
    fr: "Portugal",
    "zh-cn": "葡萄牙",
    ja: "ポルトガル",
    pt: "Portugal",
    it: "Portogallo",
  },
  AT: {
    en: "Austria",
    es: "Austria",
    de: "Österreich",
    fr: "Autriche",
    "zh-cn": "奥地利",
    ja: "オーストリア",
    pt: "Áustria",
    it: "Austria",
  },
  BE: {
    en: "Belgium",
    es: "Bélgica",
    de: "Belgien",
    fr: "Belgique",
    "zh-cn": "比利时",
    ja: "ベルギー",
    pt: "Bélgica",
    it: "Belgio",
  },
  IE: {
    en: "Ireland",
    es: "Irlanda",
    de: "Irland",
    fr: "Irlande",
    "zh-cn": "爱尔兰",
    ja: "アイルランド",
    pt: "Irlanda",
    it: "Irlanda",
  },
  PL: {
    en: "Poland",
    es: "Polonia",
    de: "Polen",
    fr: "Pologne",
    "zh-cn": "波兰",
    ja: "ポーランド",
    pt: "Polônia",
    it: "Polonia",
  },
  CZ: {
    en: "Czech Republic",
    es: "República Checa",
    de: "Tschechien",
    fr: "Tchéquie",
    "zh-cn": "捷克",
    ja: "チェコ",
    pt: "República Checa",
    it: "Repubblica Ceca",
  },
};

/**
 * Resolve the country name for a given locale, falling back to the
 * provided English fallback (typically the canonical name from
 * `ALL_COUNTRY_MAP[code].name`).
 */
export function localizedCountryName(
  code: string,
  locale: LocaleCode,
  fallback: string,
): string {
  return COUNTRY_NAMES[code]?.[locale] ?? fallback;
}

// ---------------------------------------------------------------------------
// Country registry: iso codes, URL slug and grammar forms in every locale.
// ---------------------------------------------------------------------------

export interface CountryForm {
  /** Nominative name, e.g. "Germany". */
  readonly name: string;
  /** Locative phrase, e.g. "in Germany", "en Alemania". */
  readonly in: string;
  /** Possessive phrase, e.g. "of Germany", "de Alemania". */
  readonly of: string;
}

export interface Country {
  readonly iso2: string;
  readonly iso3: string;
  /** English kebab-case name; the URL segment for the country. */
  readonly slug: string;
  /**
   * `curated`: `in`/`of` are reviewed grammar phrases ("in Germany").
   * `neutral`: no grammar is known; `in`/`of` repeat the name and callers must
   * use grammar-free templates (`{country}` only).
   */
  readonly grammar: "curated" | "neutral";
  readonly forms: Readonly<Record<LocaleCode, CountryForm>>;
}

/** One row of country-table.generated.json (built by scripts/country-table/build.mjs). */
interface TableRow {
  readonly iso2: string;
  readonly iso3: string;
  readonly slug: string;
  readonly names: Readonly<Record<LocaleCode, string>>;
}

type LatinLocale = "en" | "es" | "de" | "fr" | "pt" | "it";

function buildForms(row: TableRow, meta: CountryMeta | undefined): Country["forms"] {
  const curated = COUNTRY_NAMES[row.iso2] ?? {};
  const name = (l: LocaleCode): string => curated[l] ?? row.names[l] ?? row.names.en;
  const derived = derivePhrases(row.iso2, {
    es: name("es"),
    de: name("de"),
    fr: name("fr"),
    pt: name("pt"),
    it: name("it"),
  });
  const latin = (l: LatinLocale): CountryForm => {
    const rule = l === "en" ? undefined : derived[l];
    return {
      name: name(l),
      in: meta?.phrases[l].in ?? rule?.in ?? name(l),
      of: meta?.phrases[l].of ?? rule?.of ?? name(l),
    };
  };
  return {
    en: latin("en"),
    es: latin("es"),
    de: latin("de"),
    fr: latin("fr"),
    pt: latin("pt"),
    it: latin("it"),
    ja: { name: name("ja"), in: `${name("ja")}で`, of: `${name("ja")}の` },
    "zh-cn": {
      name: name("zh-cn"),
      in: `在${name("zh-cn")}`,
      of: `${name("zh-cn")}的`,
    },
  };
}

export const COUNTRIES: readonly Country[] = (countryTable as readonly TableRow[]).map(
  (row) => {
    const meta = COUNTRY_META[row.iso2];
    return {
      iso2: row.iso2,
      iso3: row.iso3,
      slug: meta?.slug ?? row.slug,
      grammar: meta ? "curated" : "neutral",
      forms: buildForms(row, meta),
    };
  },
);

const BY_ISO2: ReadonlyMap<string, Country> = new Map(
  COUNTRIES.map((c) => [c.iso2, c]),
);
const BY_SLUG: ReadonlyMap<string, Country> = new Map(
  COUNTRIES.map((c) => [c.slug, c]),
);

export function getCountryByIso2(iso2: string): Country | undefined {
  return BY_ISO2.get(iso2.toUpperCase());
}

export function getCountryBySlug(slug: string): Country | undefined {
  return BY_SLUG.get(slug);
}
