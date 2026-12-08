"use client";

import { fillTemplate } from "@family/i18n/country-phrases";
import type { ReactNode } from "react";
import { ChevronRight } from "@family/icons";
import { BigNumber } from "@family/ui/BigNumber";
import type { UiCopy } from "@family/i18n/ui-copy";

export interface MedianCardProps {
  readonly ui: UiCopy;
  readonly countryName: string;
  /** Formatted median figure. */
  readonly medianValue: string;
  readonly source: ReactNode;
  /** When set, the user's own result replaces the median explanation. */
  readonly result?: { readonly value: string; readonly sentence: ReactNode; readonly actions?: ReactNode; readonly extra?: ReactNode } | null;
  /** CSS selector of the input the primary button should focus. */
  readonly inputSelector?: string;
}

const focusInput = (selector: string): void => {
  const el = document.querySelector<HTMLInputElement>(selector);
  el?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  el?.focus({ preventScroll: true });
};

/** Right-hand card next to the calculator: median context first, the user's result once they enter a figure. */
export function MedianCard({ ui, countryName, medianValue, source, result, inputSelector = "[data-calculator] input" }: MedianCardProps) {
  const explain = fillTemplate(ui.medianExplain, { country: countryName });
  return (
    <div className="rounded-lg border border-hairline bg-surface-raised p-6 sm:p-8" aria-live="polite">
      {result ? (
        <BigNumber size="card" eyebrow={ui.you} value={result.value} sentence={result.sentence} source={source} actions={result.actions}>
          {result.extra}
        </BigNumber>
      ) : (
        <BigNumber size="card" eyebrow={ui.median} value={medianValue} sentence={explain} source={source}>
          <p className="max-w-[44ch] text-base text-fg-muted">{ui.medianContext}</p>
          <button
            type="button"
            onClick={() => focusInput(inputSelector)}
            className="mt-2 inline-flex min-h-11 items-center gap-2 self-start rounded-sm bg-accent px-5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
          >
            {ui.ctaIncome}
            <ChevronRight size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
          </button>
        </BigNumber>
      )}
    </div>
  );
}
