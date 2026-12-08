import { describe, expect, it } from "vitest";
import { getDictionary, interpolate } from "@/lib/i18n";
import { COMMON } from "@/lib/landings-i18n/common";
import { CALLOUT_COPY } from "@/lib/i18n/content/country-callouts";
import { fill } from "@/lib/landings-i18n/income-calc";
import { UI_COPY } from "@family/i18n/ui-copy";
import { fillTemplate } from "@family/i18n/country-phrases";
import { getCountryByIso2 } from "@family/i18n/countries";
import { getPercentileLineFor } from "@/lib/i18n/content/comedic";

const EXPECTED = {
  de: { US: "den Vereinigten Staaten", NL: "den Niederlanden", GB: "Vereinigten Königreich", DE: "Deutschland", FR: "Frankreich" },
  fr: { US: "aux États-Unis", NL: "aux Pays-Bas", GB: "au Royaume-Uni", DE: "en Allemagne", FR: "en France" },
} as const;
const VARS = { top1: "30%", top10: "70%", bottom50: "2%", year: "2024", bottom: "2%", from: "20%", to: "30%" };

describe.each(["de", "fr"] as const)("country phrases in %s templates", (locale) => {
  const dict = getDictionary(locale);
  const strings = (iso: keyof (typeof EXPECTED)["de"]) => {
    const name = getCountryByIso2(iso)?.forms[locale].name ?? iso;
    const vars = { country: name, ...VARS };
    return [
      fill(COMMON[locale].dataSentence, vars),
      fill(COMMON[locale].dataSentenceIncome, vars),
      fill(CALLOUT_COPY[locale].held, vars),
      fill(CALLOUT_COPY[locale].trend, vars),
      fillTemplate(UI_COPY[locale].medianExplain, vars),
      interpolate(dict.meta.countryTitleTemplate, { country: name, inCountry: getCountryByIso2(iso)?.forms[locale].in ?? name }),
      getPercentileLineFor(locale, 50, name),
    ];
  };

  it.each(Object.keys(EXPECTED[locale]) as (keyof (typeof EXPECTED)["de"])[])("renders %s with the right preposition form", (iso) => {
    const out = strings(iso).join("\n");
    expect(out).not.toMatch(/\{[@\w]/);
    expect(out).toContain(EXPECTED[locale][iso]);
    // the bare nominative name never follows the preposition for articled countries
    if (locale === "de" && iso === "US") expect(out).not.toMatch(/[Ii]n Vereinigte Staaten/);
    if (locale === "fr" && iso !== "DE" && iso !== "FR") expect(out).not.toMatch(/en (États-Unis|Pays-Bas|Royaume-Uni)/);
  });
});
