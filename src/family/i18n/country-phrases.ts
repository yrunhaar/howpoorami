/**
 * Grammar-aware country names inside sentences. Templates keep the preposition next to the
 * placeholder ("In {country} halten ..."). `tokenizeCountryTemplate` rewrites "<prep> {key}" to a
 * locale-tagged token `{@de:In:country}` once, when a dictionary or template table is loaded.
 * `fillTemplate` later resolves it: if the value of `key` is a country name in that locale it
 * becomes the country's full phrase ("In den Vereinigten Staaten"); otherwise the original
 * "<prep> <value>" text is produced. Plain `{key}` placeholders are filled as usual.
 */
import { COUNTRIES, type Country } from "./countries";
import type { LocaleCode } from "./locales";

type Kind = "in" | "of";
const PREPS: Readonly<Partial<Record<LocaleCode, Readonly<Record<string, Kind>>>>> = {
  de: { in: "in", von: "of" },
  fr: { en: "in", de: "of" },
  es: { en: "in", de: "of" },
  pt: { em: "in", de: "of" },
  it: { in: "in", di: "of" },
};

const indexes = new Map<LocaleCode, ReadonlyMap<string, Country>>();
function byName(locale: LocaleCode): ReadonlyMap<string, Country> {
  const hit = indexes.get(locale);
  if (hit) return hit;
  const map = new Map<string, Country>();
  for (const c of COUNTRIES) if (!map.has(c.forms[locale].name)) map.set(c.forms[locale].name, c);
  indexes.set(locale, map);
  return map;
}

const upperFirst = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const escapeRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const TOKEN = /\{@([\w-]+):([^:}]+):(\w+)\}/g;

/** Rewrite "<prep> {key}" into locale-tagged tokens. Idempotent; other locales are untouched. */
export function tokenizeCountryTemplate(locale: LocaleCode, template: string): string {
  const preps = PREPS[locale];
  if (!preps || !template.includes("{")) return template;
  const alt = Object.keys(preps).map(escapeRe).join("|");
  return template.replace(
    new RegExp(`(?<![\\p{L}\\p{N}'’])(${alt})\\s+\\{(\\w+)\\}`, "giu"),
    (_m, prep: string, key: string) => `{@${locale}:${prep}:${key}}`,
  );
}

/** Tokenize every string inside a (JSON-like) value. Returns a new value; the input is untouched. */
export function tokenizeDeep<T>(locale: LocaleCode, value: T): T {
  if (typeof value === "string") return tokenizeCountryTemplate(locale, value) as T;
  if (Array.isArray(value)) return value.map((v) => tokenizeDeep(locale, v)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, tokenizeDeep(locale, v)])) as T;
  }
  return value;
}

type Vars = Readonly<Record<string, string | number | undefined>>;

/** Resolve country tokens and plain `{key}` placeholders. Unknown keys stay as written. */
export function fillTemplate(template: string, vars: Vars): string {
  const resolved = template.replace(TOKEN, (_m, loc: string, prep: string, key: string) => {
    const value = vars[key];
    if (value === undefined) return `${prep} {${key}}`;
    const locale = loc as LocaleCode;
    const country = typeof value === "string" ? byName(locale).get(value) : undefined;
    const kind = PREPS[locale]?.[prep.toLowerCase()];
    if (!country || !kind) return `${prep} ${value}`;
    const phrase = country.forms[locale][kind];
    return prep.charAt(0) === prep.charAt(0).toUpperCase() ? upperFirst(phrase) : phrase;
  });
  return resolved.replace(/\{(\w+)\}/g, (m, key: string) => (vars[key] === undefined ? m : String(vars[key])));
}

export const fillWithCountries = (template: string, locale: LocaleCode, vars: Vars): string =>
  fillTemplate(tokenizeCountryTemplate(locale, template), vars);

/** Tokenize a table keyed by locale code (copy tables). Unknown keys pass through. */
export function tokenizeLocaleTable<T extends Readonly<Record<string, unknown>>>(table: T): T {
  return Object.fromEntries(
    Object.entries(table).map(([locale, value]) => [locale, tokenizeDeep(locale as LocaleCode, value)]),
  ) as T;
}
