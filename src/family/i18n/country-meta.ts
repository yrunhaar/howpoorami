/**
 * Grammar forms for every published country, 8 locales.
 * `in` and `of` are complete prepositional phrases ("in Germany",
 * "de Alemania"); `name` comes from COUNTRY_NAMES in countries.ts.
 * Generated once from a reviewed table; edit by hand from here on.
 */

export interface CountryPhrase {
  readonly in: string;
  readonly of: string;
}

export type CountryPhrases = Readonly<Record<string, CountryPhrase>>;

export interface CountryMeta {
  readonly iso3: string;
  readonly slug: string;
  readonly phrases: Readonly<Record<"en" | "es" | "de" | "fr" | "pt" | "it", CountryPhrase>>;
}

export const COUNTRY_META: Readonly<Record<string, CountryMeta>> = {
  US: {
    iso3: "USA",
    slug: "united-states",
    phrases: {
      en: { in: "in the United States", of: "of the United States" },
      es: { in: "en Estados Unidos", of: "de Estados Unidos" },
      de: { in: "in den Vereinigten Staaten", of: "von den Vereinigten Staaten" },
      fr: { in: "aux États-Unis", of: "des États-Unis" },
      pt: { in: "nos Estados Unidos", of: "dos Estados Unidos" },
      it: { in: "negli Stati Uniti", of: "degli Stati Uniti" },
    },
  },
  GB: {
    iso3: "GBR",
    slug: "united-kingdom",
    phrases: {
      en: { in: "in the United Kingdom", of: "of the United Kingdom" },
      es: { in: "en el Reino Unido", of: "del Reino Unido" },
      de: { in: "im Vereinigten Königreich", of: "vom Vereinigten Königreich" },
      fr: { in: "au Royaume-Uni", of: "du Royaume-Uni" },
      pt: { in: "no Reino Unido", of: "do Reino Unido" },
      it: { in: "nel Regno Unito", of: "del Regno Unito" },
    },
  },
  FR: {
    iso3: "FRA",
    slug: "france",
    phrases: {
      en: { in: "in France", of: "of France" },
      es: { in: "en Francia", of: "de Francia" },
      de: { in: "in Frankreich", of: "von Frankreich" },
      fr: { in: "en France", of: "de France" },
      pt: { in: "na França", of: "da França" },
      it: { in: "in Francia", of: "di Francia" },
    },
  },
  DE: {
    iso3: "DEU",
    slug: "germany",
    phrases: {
      en: { in: "in Germany", of: "of Germany" },
      es: { in: "en Alemania", of: "de Alemania" },
      de: { in: "in Deutschland", of: "von Deutschland" },
      fr: { in: "en Allemagne", of: "d'Allemagne" },
      pt: { in: "na Alemanha", of: "da Alemanha" },
      it: { in: "in Germania", of: "di Germania" },
    },
  },
  NL: {
    iso3: "NLD",
    slug: "netherlands",
    phrases: {
      en: { in: "in the Netherlands", of: "of the Netherlands" },
      es: { in: "en los Países Bajos", of: "de los Países Bajos" },
      de: { in: "in den Niederlanden", of: "von den Niederlanden" },
      fr: { in: "aux Pays-Bas", of: "des Pays-Bas" },
      pt: { in: "nos Países Baixos", of: "dos Países Baixos" },
      it: { in: "nei Paesi Bassi", of: "dei Paesi Bassi" },
    },
  },
  CA: {
    iso3: "CAN",
    slug: "canada",
    phrases: {
      en: { in: "in Canada", of: "of Canada" },
      es: { in: "en Canadá", of: "de Canadá" },
      de: { in: "in Kanada", of: "von Kanada" },
      fr: { in: "au Canada", of: "du Canada" },
      pt: { in: "no Canadá", of: "do Canadá" },
      it: { in: "in Canada", of: "del Canada" },
    },
  },
  AU: {
    iso3: "AUS",
    slug: "australia",
    phrases: {
      en: { in: "in Australia", of: "of Australia" },
      es: { in: "en Australia", of: "de Australia" },
      de: { in: "in Australien", of: "von Australien" },
      fr: { in: "en Australie", of: "d'Australie" },
      pt: { in: "na Austrália", of: "da Austrália" },
      it: { in: "in Australia", of: "di Australia" },
    },
  },
  NZ: {
    iso3: "NZL",
    slug: "new-zealand",
    phrases: {
      en: { in: "in New Zealand", of: "of New Zealand" },
      es: { in: "en Nueva Zelanda", of: "de Nueva Zelanda" },
      de: { in: "in Neuseeland", of: "von Neuseeland" },
      fr: { in: "en Nouvelle-Zélande", of: "de Nouvelle-Zélande" },
      pt: { in: "na Nova Zelândia", of: "da Nova Zelândia" },
      it: { in: "in Nuova Zelanda", of: "di Nuova Zelanda" },
    },
  },
  JP: {
    iso3: "JPN",
    slug: "japan",
    phrases: {
      en: { in: "in Japan", of: "of Japan" },
      es: { in: "en Japón", of: "de Japón" },
      de: { in: "in Japan", of: "von Japan" },
      fr: { in: "au Japon", of: "du Japon" },
      pt: { in: "no Japão", of: "do Japão" },
      it: { in: "in Giappone", of: "del Giappone" },
    },
  },
  KR: {
    iso3: "KOR",
    slug: "south-korea",
    phrases: {
      en: { in: "in South Korea", of: "of South Korea" },
      es: { in: "en Corea del Sur", of: "de Corea del Sur" },
      de: { in: "in Südkorea", of: "von Südkorea" },
      fr: { in: "en Corée du Sud", of: "de Corée du Sud" },
      pt: { in: "na Coreia do Sul", of: "da Coreia do Sul" },
      it: { in: "in Corea del Sud", of: "di Corea del Sud" },
    },
  },
  CN: {
    iso3: "CHN",
    slug: "china",
    phrases: {
      en: { in: "in China", of: "of China" },
      es: { in: "en China", of: "de China" },
      de: { in: "in China", of: "von China" },
      fr: { in: "en Chine", of: "de Chine" },
      pt: { in: "na China", of: "da China" },
      it: { in: "in Cina", of: "della Cina" },
    },
  },
  SG: {
    iso3: "SGP",
    slug: "singapore",
    phrases: {
      en: { in: "in Singapore", of: "of Singapore" },
      es: { in: "en Singapur", of: "de Singapur" },
      de: { in: "in Singapur", of: "von Singapur" },
      fr: { in: "à Singapour", of: "de Singapour" },
      pt: { in: "em Singapura", of: "de Singapura" },
      it: { in: "a Singapore", of: "di Singapore" },
    },
  },
  IN: {
    iso3: "IND",
    slug: "india",
    phrases: {
      en: { in: "in India", of: "of India" },
      es: { in: "en India", of: "de India" },
      de: { in: "in Indien", of: "von Indien" },
      fr: { in: "en Inde", of: "d'Inde" },
      pt: { in: "na Índia", of: "da Índia" },
      it: { in: "in India", of: "dell'India" },
    },
  },
  BR: {
    iso3: "BRA",
    slug: "brazil",
    phrases: {
      en: { in: "in Brazil", of: "of Brazil" },
      es: { in: "en Brasil", of: "de Brasil" },
      de: { in: "in Brasilien", of: "von Brasilien" },
      fr: { in: "au Brésil", of: "du Brésil" },
      pt: { in: "no Brasil", of: "do Brasil" },
      it: { in: "in Brasile", of: "del Brasile" },
    },
  },
  MX: {
    iso3: "MEX",
    slug: "mexico",
    phrases: {
      en: { in: "in Mexico", of: "of Mexico" },
      es: { in: "en México", of: "de México" },
      de: { in: "in Mexiko", of: "von Mexiko" },
      fr: { in: "au Mexique", of: "du Mexique" },
      pt: { in: "no México", of: "do México" },
      it: { in: "in Messico", of: "del Messico" },
    },
  },
  CL: {
    iso3: "CHL",
    slug: "chile",
    phrases: {
      en: { in: "in Chile", of: "of Chile" },
      es: { in: "en Chile", of: "de Chile" },
      de: { in: "in Chile", of: "von Chile" },
      fr: { in: "au Chili", of: "du Chili" },
      pt: { in: "no Chile", of: "do Chile" },
      it: { in: "in Cile", of: "del Cile" },
    },
  },
  ZA: {
    iso3: "ZAF",
    slug: "south-africa",
    phrases: {
      en: { in: "in South Africa", of: "of South Africa" },
      es: { in: "en Sudáfrica", of: "de Sudáfrica" },
      de: { in: "in Südafrika", of: "von Südafrika" },
      fr: { in: "en Afrique du Sud", of: "d'Afrique du Sud" },
      pt: { in: "na África do Sul", of: "da África do Sul" },
      it: { in: "in Sudafrica", of: "del Sudafrica" },
    },
  },
  SE: {
    iso3: "SWE",
    slug: "sweden",
    phrases: {
      en: { in: "in Sweden", of: "of Sweden" },
      es: { in: "en Suecia", of: "de Suecia" },
      de: { in: "in Schweden", of: "von Schweden" },
      fr: { in: "en Suède", of: "de Suède" },
      pt: { in: "na Suécia", of: "da Suécia" },
      it: { in: "in Svezia", of: "di Svezia" },
    },
  },
  NO: {
    iso3: "NOR",
    slug: "norway",
    phrases: {
      en: { in: "in Norway", of: "of Norway" },
      es: { in: "en Noruega", of: "de Noruega" },
      de: { in: "in Norwegen", of: "von Norwegen" },
      fr: { in: "en Norvège", of: "de Norvège" },
      pt: { in: "na Noruega", of: "da Noruega" },
      it: { in: "in Norvegia", of: "di Norvegia" },
    },
  },
  DK: {
    iso3: "DNK",
    slug: "denmark",
    phrases: {
      en: { in: "in Denmark", of: "of Denmark" },
      es: { in: "en Dinamarca", of: "de Dinamarca" },
      de: { in: "in Dänemark", of: "von Dänemark" },
      fr: { in: "au Danemark", of: "du Danemark" },
      pt: { in: "na Dinamarca", of: "da Dinamarca" },
      it: { in: "in Danimarca", of: "di Danimarca" },
    },
  },
  FI: {
    iso3: "FIN",
    slug: "finland",
    phrases: {
      en: { in: "in Finland", of: "of Finland" },
      es: { in: "en Finlandia", of: "de Finlandia" },
      de: { in: "in Finnland", of: "von Finnland" },
      fr: { in: "en Finlande", of: "de Finlande" },
      pt: { in: "na Finlândia", of: "da Finlândia" },
      it: { in: "in Finlandia", of: "di Finlandia" },
    },
  },
  CH: {
    iso3: "CHE",
    slug: "switzerland",
    phrases: {
      en: { in: "in Switzerland", of: "of Switzerland" },
      es: { in: "en Suiza", of: "de Suiza" },
      de: { in: "in der Schweiz", of: "von der Schweiz" },
      fr: { in: "en Suisse", of: "de Suisse" },
      pt: { in: "na Suíça", of: "da Suíça" },
      it: { in: "in Svizzera", of: "di Svizzera" },
    },
  },
  IT: {
    iso3: "ITA",
    slug: "italy",
    phrases: {
      en: { in: "in Italy", of: "of Italy" },
      es: { in: "en Italia", of: "de Italia" },
      de: { in: "in Italien", of: "von Italien" },
      fr: { in: "en Italie", of: "d'Italie" },
      pt: { in: "na Itália", of: "da Itália" },
      it: { in: "in Italia", of: "d'Italia" },
    },
  },
  ES: {
    iso3: "ESP",
    slug: "spain",
    phrases: {
      en: { in: "in Spain", of: "of Spain" },
      es: { in: "en España", of: "de España" },
      de: { in: "in Spanien", of: "von Spanien" },
      fr: { in: "en Espagne", of: "d'Espagne" },
      pt: { in: "na Espanha", of: "da Espanha" },
      it: { in: "in Spagna", of: "di Spagna" },
    },
  },
  PT: {
    iso3: "PRT",
    slug: "portugal",
    phrases: {
      en: { in: "in Portugal", of: "of Portugal" },
      es: { in: "en Portugal", of: "de Portugal" },
      de: { in: "in Portugal", of: "von Portugal" },
      fr: { in: "au Portugal", of: "du Portugal" },
      pt: { in: "em Portugal", of: "de Portugal" },
      it: { in: "in Portogallo", of: "del Portogallo" },
    },
  },
  AT: {
    iso3: "AUT",
    slug: "austria",
    phrases: {
      en: { in: "in Austria", of: "of Austria" },
      es: { in: "en Austria", of: "de Austria" },
      de: { in: "in Österreich", of: "von Österreich" },
      fr: { in: "en Autriche", of: "d'Autriche" },
      pt: { in: "na Áustria", of: "da Áustria" },
      it: { in: "in Austria", of: "d'Austria" },
    },
  },
  BE: {
    iso3: "BEL",
    slug: "belgium",
    phrases: {
      en: { in: "in Belgium", of: "of Belgium" },
      es: { in: "en Bélgica", of: "de Bélgica" },
      de: { in: "in Belgien", of: "von Belgien" },
      fr: { in: "en Belgique", of: "de Belgique" },
      pt: { in: "na Bélgica", of: "da Bélgica" },
      it: { in: "in Belgio", of: "del Belgio" },
    },
  },
  IE: {
    iso3: "IRL",
    slug: "ireland",
    phrases: {
      en: { in: "in Ireland", of: "of Ireland" },
      es: { in: "en Irlanda", of: "de Irlanda" },
      de: { in: "in Irland", of: "von Irland" },
      fr: { in: "en Irlande", of: "d'Irlande" },
      pt: { in: "na Irlanda", of: "da Irlanda" },
      it: { in: "in Irlanda", of: "d'Irlanda" },
    },
  },
  PL: {
    iso3: "POL",
    slug: "poland",
    phrases: {
      en: { in: "in Poland", of: "of Poland" },
      es: { in: "en Polonia", of: "de Polonia" },
      de: { in: "in Polen", of: "von Polen" },
      fr: { in: "en Pologne", of: "de Pologne" },
      pt: { in: "na Polônia", of: "da Polônia" },
      it: { in: "in Polonia", of: "di Polonia" },
    },
  },
  CZ: {
    iso3: "CZE",
    slug: "czech-republic",
    phrases: {
      en: { in: "in the Czech Republic", of: "of the Czech Republic" },
      es: { in: "en la República Checa", of: "de la República Checa" },
      de: { in: "in Tschechien", of: "von Tschechien" },
      fr: { in: "en Tchéquie", of: "de Tchéquie" },
      pt: { in: "na República Checa", of: "da República Checa" },
      it: { in: "nella Repubblica Ceca", of: "della Repubblica Ceca" },
    },
  },
};
