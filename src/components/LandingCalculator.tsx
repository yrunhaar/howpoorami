"use client";

import { useState } from "react";
import { ALL_COUNTRY_MAP, GLOBAL_COUNTRY, type AllCountryCode } from "@/data/countries-extended";
import CountrySelector from "@/components/CountrySelector";
import WealthInput from "@/components/WealthInput";
import IncomeLandingCalculator from "@/components/IncomeLandingCalculator";
import { CalculatorShell } from "@family/ui/CalculatorShell";
import { UI_COPY } from "@family/i18n/ui-copy";
import type { LocaleCode } from "@family/i18n/locales";

interface Props {
  readonly mode: "wealth" | "income";
  readonly preset?: { readonly country?: string; readonly world?: boolean };
  readonly locale?: LocaleCode;
}

/** Calculator preset for intent landings: wealth runs the wealth calculator (country or world), income runs the in-page income calculator. */
export default function LandingCalculator({ mode, preset, locale = "en" }: Props) {
  const [iso, setIso] = useState<AllCountryCode>(preset?.country && ALL_COUNTRY_MAP[preset.country] ? preset.country : "US");
  const ui = UI_COPY[locale];
  if (mode === "income") {
    return (
      <CalculatorShell eyebrow={`1 · ${ui.stepCountry}  /  2 · ${ui.stepAmount}`} privacy={ui.privacy}>
        <IncomeLandingCalculator country={preset?.country ?? "US"} locale={locale} />
      </CalculatorShell>
    );
  }
  return (
    <CalculatorShell eyebrow={preset?.world ? ui.stepAmount : `1 · ${ui.stepCountry}  /  2 · ${ui.stepAmount}`} privacy={ui.privacy}>
      {preset?.world ? null : <div className="mb-6"><CountrySelector selected={iso} onSelect={setIso} /></div>}
      <WealthInput country={preset?.world ? GLOBAL_COUNTRY : ALL_COUNTRY_MAP[iso]} onPercentileChange={() => undefined} />
    </CalculatorShell>
  );
}
