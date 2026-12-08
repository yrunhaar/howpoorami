/**
 * Builds src/family/i18n/country-table.generated.json: every ISO country any of
 * the three how* sites can publish (union of WID/PIP coverage in the snapshots
 * and scripts/country-table/extra-iso3.txt). Names come from Intl.DisplayNames
 * (CLDR) and are snapshotted so the output is deterministic. Run by hand:
 *   node scripts/country-table/build.mjs
 * ISO2/ISO3 pairs come from the committed World Bank country list.
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const LOCALES = { en: "en", es: "es", de: "de", fr: "fr", pt: "pt", it: "it", ja: "ja", "zh-cn": "zh-CN" };
const GEO_ALIAS = { KS: "XK" }; // WID writes Kosovo as KS
const NAME_EN_OVERRIDE = {
  HK: "Hong Kong", MO: "Macao", PS: "Palestine", CD: "DR Congo", CG: "Republic of the Congo",
  MM: "Myanmar", CZ: "Czech Republic", TR: "Turkey", CI: "Ivory Coast", FM: "Micronesia",
  VG: "British Virgin Islands", VI: "US Virgin Islands", KP: "North Korea", KR: "South Korea",
  LA: "Laos", SZ: "Eswatini", CV: "Cape Verde", TL: "East Timor", FK: "Falkland Islands",
  BA: "Bosnia and Herzegovina", SX: "Sint Maarten", MF: "Saint Martin", CW: "Curacao",
  US: "United States", GB: "United Kingdom", NL: "Netherlands", BS: "Bahamas", GM: "Gambia",
  AE: "United Arab Emirates", MK: "North Macedonia", VA: "Vatican City", XK: "Kosovo",
  RU: "Russia", SY: "Syria", IR: "Iran", VE: "Venezuela", TZ: "Tanzania", BO: "Bolivia",
  MD: "Moldova", BN: "Brunei", VN: "Vietnam", ST: "Sao Tome and Principe", LC: "Saint Lucia",
  VC: "Saint Vincent and the Grenadines", KN: "Saint Kitts and Nevis",
};
// Slugs already published before this change must not move (legacy URLs, redirects).
const CURATED = JSON.parse(readFileSync(join(root, "scripts/country-table/curated-slugs.json"), "utf8"));

const wb = JSON.parse(readFileSync(join(root, "scripts/country-table/wb-countries.json"), "utf8"))[1]
  .filter((c) => c.region.id !== "NA");
const byIso3 = new Map(wb.map((c) => [c.id, c.iso2Code]));
const iso3ByIso2 = new Map(wb.map((c) => [c.iso2Code, c.id]));
iso3ByIso2.set("XK", "XKX"); byIso3.set("XKX", "XK");
iso3ByIso2.set("TW", "TWN"); byIso3.set("TWN", "TW");

const geos = new Set();
for (const ds of ["wid-income", "wid-wealth", "pip-dist"]) {
  const dir = join(root, "data/snapshots", ds);
  for (const f of readdirSync(dir)) {
    for (const r of JSON.parse(readFileSync(join(dir, f), "utf8")).rows) geos.add(GEO_ALIAS[r.geo] ?? r.geo);
  }
}
for (const l of readFileSync(join(root, "scripts/country-table/extra-iso3.txt"), "utf8").split("\n")) {
  const c = l.trim();
  if (c && !c.startsWith("#")) {
    const iso2 = byIso3.get(c);
    if (!iso2) throw new Error(`unknown ISO3 ${c}`);
    geos.add(iso2);
  }
}
geos.delete("WO");
const names = Object.fromEntries(Object.entries(LOCALES).map(([k, v]) => [k, new Intl.DisplayNames([v], { type: "region" })]));
const slugOf = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/&/g, "and")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const table = [...geos].sort().filter((g) => iso3ByIso2.has(g)).map((iso2) => {
  const n = Object.fromEntries(Object.keys(LOCALES).map((k) => [k, names[k].of(iso2)]));
  if (NAME_EN_OVERRIDE[iso2]) n.en = NAME_EN_OVERRIDE[iso2];
  return { iso2, iso3: iso3ByIso2.get(iso2), slug: CURATED[iso2] ?? slugOf(n.en), names: n };
});
const dropped = [...geos].filter((g) => !iso3ByIso2.has(g));
writeFileSync(join(root, "src/family/i18n/country-table.generated.json"), `${JSON.stringify(table, null, 1)}\n`);
console.log(`country table: ${table.length} countries; dropped (no ISO3): ${dropped.join(",") || "none"}`);
