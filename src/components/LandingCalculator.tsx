"use client";

import { useState } from "react";
import Link from "next/link";
import { ALL_COUNTRY_MAP, type AllCountryCode } from "@/data/countries-extended";
import CountrySelector from "@/components/CountrySelector";
import WealthInput from "@/components/WealthInput";
import { CalculatorShell } from "@family/ui/CalculatorShell";
import { getCountryByIso2 } from "@family/i18n/countries";
import { UI_COPY } from "@family/i18n/ui-copy";
import { getIncomePage } from "@/lib/income-page";

/** Calculator preset for intent landings. Wealth presets run the wealth calculator; income presets send the country to its income page. */
export default function LandingCalculator({ mode }: { readonly mode: "wealth" | "income" }) {
  const [iso, setIso] = useState<AllCountryCode>("US");
  const ui = UI_COPY.en;
  const country = ALL_COUNTRY_MAP[iso];
  const c = getCountryByIso2(iso);
  const hasIncome = Boolean(getIncomePage(iso));
  return (
    <CalculatorShell eyebrow={`1 · ${ui.stepCountry}  /  2 · ${ui.stepAmount}`} privacy={ui.privacy}>
      <div className="mb-6"><CountrySelector selected={iso} onSelect={setIso} /></div>
      {mode === "wealth" ? (
        <WealthInput country={country} onPercentileChange={() => undefined} />
      ) : (
        <p className="leading-relaxed text-fg/80">
          {hasIncome && c ? (
            <Link href={`/${c.slug}`} className="font-medium text-accent-text underline underline-offset-2">Open the {c.forms.en.name} income distribution</Link>
          ) : "No sourced income distribution for this country."}
          {" "}Enter your income there to see your percentile.
        </p>
      )}
    </CalculatorShell>
  );
}
