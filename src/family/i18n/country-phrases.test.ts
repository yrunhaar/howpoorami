import { describe, expect, it } from "vitest";
import { COUNTRIES, getCountryByIso2 } from "./countries";
import { fillWithCountries } from "./country-phrases";
import type { LocaleCode } from "./locales";

const render = (tpl: string, locale: LocaleCode, iso: string) =>
  fillWithCountries(tpl, locale, { country: getCountryByIso2(iso)?.forms[locale].name ?? iso });

describe("country phrases in sentences", () => {
  const de = (iso: string) => render("In {country} halten die oberen 10 %.", "de", iso);
  const fr = (iso: string) => render("La moitié des adultes en {country} gagne moins.", "fr", iso);

  it("de uses the dative article", () => {
    expect(de("US")).toBe("In den Vereinigten Staaten halten die oberen 10 %.");
    expect(de("NL")).toContain("In den Niederlanden");
    expect(de("GB")).toContain("Im Vereinigten Königreich");
    expect(de("DE")).toContain("In Deutschland");
    expect(de("FR")).toContain("In Frankreich");
  });

  it("fr uses au/aux/en", () => {
    expect(fr("US")).toContain("aux États-Unis");
    expect(fr("NL")).toContain("aux Pays-Bas");
    expect(fr("GB")).toContain("au Royaume-Uni");
    expect(fr("FR")).toContain("en France");
    expect(fr("DE")).toContain("en Allemagne");
  });

  it("derives phrases for countries without a reviewed entry", () => {
    expect(render("In {country}", "de", "AE")).toBe("In den Vereinigten Arabischen Emiraten");
    expect(render("en {country}", "fr", "BR")).toBe("au Brésil");
    expect(render("en {country}", "fr", "PH")).toBe("aux Philippines");
    expect(render("In {country}", "it", "PH")).toBe("Nelle Filippine");
    expect(render("em {country}", "pt", "AR")).toBe("na Argentina");
  });

  it("leaves unknown values and plain placeholders alone", () => {
    expect(fillWithCountries("In {country}", "de", { country: "Global" })).toBe("In Global");
    expect(fillWithCountries("in {year}", "de", { year: 2024 })).toBe("in 2024");
  });

  it("every country has a phrase containing its name in every latin locale", () => {
    for (const c of COUNTRIES) {
      for (const l of ["es", "de", "fr", "pt", "it"] as const) {
        const f = c.forms[l];
        if (c.grammar === "curated") continue;
        const stem = l === "de" ? f.name.slice(0, 6) : f.name;
        expect(f.in.includes(stem), `${c.iso2} ${l}`).toBe(true);
        expect(f.in.length, `${c.iso2} ${l}`).toBeGreaterThan(f.name.length);
        expect(f.of.includes(stem), `${c.iso2} ${l} of`).toBe(true);
      }
    }
  });
});
