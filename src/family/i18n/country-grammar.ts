/**
 * Rule-based "in X" / "of X" phrases for the countries that have no hand-reviewed
 * entry in country-meta.ts, in es, de, fr, pt, it. The class lists below carry the grammatical
 * gender or number; the rules turn a localized name into the phrase ("aux Philippines",
 * "im Libanon"). Hand-reviewed COUNTRY_META entries always win over these.
 */

export type DerivedLocale = "es" | "de" | "fr" | "pt" | "it";
export interface DerivedPhrase {
  readonly in: string;
  readonly of: string;
}

const set = (s: string): ReadonlySet<string> => new Set(s.split(/\s+/).filter(Boolean));

// Gender / number classes (French, Portuguese and Spanish share them unless overridden below).
const PLURAL_M = set("AE PS");
const PLURAL_F = set("BS BM FO KM MH MV PH SB SC TC VG WS TO FJ");
const FEMININE = set(
  "AL AM AR BA BG BO BY CF CI CO DM DO DZ EE EG ER ET GE GM GN GQ GR HR HT HU ID IS JM JO KP LT LV LY MD MK MN MR MY NA NC PF PG RO RS RU SA SI SK SL SO SY TH TN TR TZ UA ZM",
);
const FEMININE_ARTICLE = set("BB GD"); // fr "à la Barbade"
const ZERO = set("AG AW BH CU CY DJ HK KI KN LC MG MO MT MU NR OM ST TT TW VC");
// everything else in the table is masculine singular (au / no / el)

const PT_ZERO = set("AG AO BF CU CV CY FJ GD HK IL KI MA MG MO MT MU MZ NR OM SV ST SZ TL TO TT TW WS");
const PT_FEM = set("CR GW");
const PT_PLURAL_M = set("AE PS CM");

const it = {
  pluralM: { AE: ["negli", "degli"], PS: ["nei", "dei"] } as Record<string, readonly [string, string]>,
  pluralF: ["nelle", "delle"] as const,
  articled: { GB: 0 } as Record<string, number>,
};

const VOWEL_FR = /^[AEIOUYÀÂÄÉÈÊËÎÏÔÖÙÛÜ]/i;
const startsVowelFr = (iso: string, name: string): boolean => iso === "HT" || VOWEL_FR.test(name);

// German
const DE_FEM = set("CF DO MD MN SK TR UA");
const DE_MASC = set("IQ IR LB YE SD SS NE TD SN XK");
const DE_PLURAL = set("AE PS PH MV BS KM SC SB MH TC VG FO");
const DE_ON = set("CU MT CY JM HT MG MU LK FJ DM GD TT BM BB LC KN VC PH MV BS KM SC SB MH TC VG FO");

// Spanish articles come from the name or this list.
const ES_EL = set("LB YE SD TD NE");

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const join = (art: string, name: string): string => (art.endsWith("'") ? `${art}${name}` : `${art} ${name}`);

function fr(iso: string, name: string): DerivedPhrase {
  const vowel = startsVowelFr(iso, name);
  if (PLURAL_M.has(iso) || PLURAL_F.has(iso)) return { in: join("aux", name), of: join("des", name) };
  if (FEMININE_ARTICLE.has(iso)) return { in: join("à la", name), of: join("de la", name) };
  if (ZERO.has(iso)) return { in: join("à", name), of: join(vowel ? "d'" : "de", name) };
  if (FEMININE.has(iso)) return { in: join("en", name), of: join(vowel ? "d'" : "de", name) };
  return vowel ? { in: join("en", name), of: join("d'", name) } : { in: join("au", name), of: join("du", name) };
}

function pt(iso: string, name: string): DerivedPhrase {
  if (PT_ZERO.has(iso) || (ZERO.has(iso) && !PLURAL_F.has(iso))) return { in: join("em", name), of: join("de", name) };
  if (PT_PLURAL_M.has(iso)) return { in: join("nos", name), of: join("dos", name) };
  if (PLURAL_M.has(iso)) return { in: join("nos", name), of: join("dos", name) };
  if (PLURAL_F.has(iso)) return { in: join("nas", name), of: join("das", name) };
  if (FEMININE.has(iso) || FEMININE_ARTICLE.has(iso) || PT_FEM.has(iso)) return { in: join("na", name), of: join("da", name) };
  return { in: join("no", name), of: join("do", name) };
}

function itPhrase(iso: string, name: string): DerivedPhrase {
  const pm = it.pluralM[iso];
  if (pm) return { in: join(pm[0], name), of: join(pm[1], name) };
  if (PLURAL_F.has(iso) && !ZERO.has(iso) && !["FJ", "WS", "TO", "BM"].includes(iso)) {
    return { in: join(it.pluralF[0], name), of: join(it.pluralF[1], name) };
  }
  if (["CU", "CY", "HK", "MO", "MT", "TW", "MU", "MG", "BM", "FJ", "WS", "TO", "KI", "NR", "AW", "DJ", "ST", "TT", "AG", "KN", "LC", "VC", "BH", "OM", "BB", "GD"].includes(iso)) {
    return { in: join("a", name), of: join("di", name) };
  }
  return { in: join("in", name), of: join("di", name) };
}

const DE_DATIVE: Readonly<Record<string, string>> = {
  AE: "Vereinigten Arabischen Emiraten",
  PS: "Palästinensischen Autonomiegebieten",
  VG: "Britischen Jungferninseln",
  CF: "Zentralafrikanischen Republik",
  DO: "Dominikanischen Republik",
};

function de(iso: string, plain: string): DerivedPhrase {
  const name = DE_DATIVE[iso] ?? plain;
  if (DE_PLURAL.has(iso)) {
    const prep = DE_ON.has(iso) ? "auf den" : "in den";
    return { in: join(prep, name), of: join("von den", name) };
  }
  if (DE_ON.has(iso)) return { in: join("auf", name), of: join("von", name) };
  if (DE_FEM.has(iso)) return { in: join("in der", name), of: join("von der", name) };
  if (DE_MASC.has(iso)) return { in: join("im", name), of: join("vom", name) };
  return { in: join("in", name), of: join("von", name) };
}

function es(iso: string, name: string): DerivedPhrase {
  if (ES_EL.has(iso)) return { in: join("en el", name), of: join("del", name) };
  const lead = name.split(" ")[0] ?? "";
  if (/^(República|Polinesia)$/.test(lead)) return { in: join("en la", name), of: join("de la", name) };
  if (/^(Islas)$/.test(lead)) return { in: join("en las", name), of: join("de las", name) };
  if (/^(Emiratos|Territorios)$/.test(lead)) return { in: join("en los", name), of: join("de los", name) };
  if (PLURAL_F.has(iso) && /s$/.test(name) && !/^Bermudas$/.test(name)) return { in: join("en las", name), of: join("de las", name) };
  if (iso === "BM") return { in: join("en las", name), of: join("de las", name) };
  return { in: join("en", name), of: join("de", name) };
}

/** Derived phrases for one country; `names` are the localized names. */
export function derivePhrases(iso: string, names: Readonly<Record<DerivedLocale, string>>): Readonly<Record<DerivedLocale, DerivedPhrase>> {
  return {
    es: es(iso, names.es),
    de: de(iso, names.de),
    fr: fr(iso, names.fr),
    pt: pt(iso, names.pt),
    it: itPhrase(iso, names.it),
  };
}

export { cap as capitalizePhrase };
