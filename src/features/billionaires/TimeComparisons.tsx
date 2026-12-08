"use client";

import {
  getRelevantComparisons,
  type ComparisonResult,
} from "./time-comparisons";
import { funnyYearsLine } from "./funny";
import { useLanguage } from "@/components/LanguageProvider";
import { formatNumber } from "@/lib/format";

interface TimeComparisonsProps {
  readonly yearsToMatch: number;
  readonly billionaireName: string;
}

const CATEGORY_ACCENT: Record<string, string> = {
  historical: "text-accent-text",
  scientific: "text-accent-text",
  religious: "text-accent-text",
  human: "text-accent-text",
  comedic: "text-accent-text",
  pop_culture: "text-accent-text",
};

const CATEGORY_BORDER: Record<string, string> = {
  historical: "border-hairline",
  scientific: "border-hairline",
  religious: "border-hairline",
  human: "border-hairline",
  comedic: "border-hairline",
  pop_culture: "border-hairline",
};

function LifetimeHighlight({
  comparison,
  comedicQuote,
}: {
  readonly comparison: ComparisonResult;
  readonly comedicQuote: string;
}) {
  return (
    <div className="bg-surface-raised border border-hairline rounded-2xl p-8 sm:p-10 text-center">
      <span className="text-4xl sm:text-5xl mb-4 block" aria-hidden="true">
        {comparison.ref.emoji}
      </span>
      <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-accent-text mb-3">
        {comparison.formatted}
      </p>
      <p className="text-fg-muted text-sm sm:text-base">
        {comparison.ref.label} ({comparison.ref.years} years)
      </p>
      {comedicQuote && (
        <p className="text-fg-muted text-sm italic mt-5 pt-5 border-t border-hairline max-w-lg mx-auto">
          {comedicQuote}
        </p>
      )}
    </div>
  );
}

function ComparisonCard({
  comparison,
}: {
  readonly comparison: ComparisonResult;
}) {
  const accent = CATEGORY_ACCENT[comparison.ref.category] ?? "text-fg";
  const border = CATEGORY_BORDER[comparison.ref.category] ?? "border-hairline";

  return (
    <div className={`bg-surface-raised border ${border} rounded-2xl p-5 sm:p-6 text-center`}>
      <span className="text-3xl sm:text-4xl mb-3 block" aria-hidden="true">
        {comparison.ref.emoji}
      </span>
      <p className={`text-lg sm:text-xl font-bold ${accent} mb-2`}>
        {comparison.formatted}
      </p>
      <p className="text-fg-muted text-xs sm:text-sm">
        {comparison.ref.label}
      </p>
    </div>
  );
}

export default function TimeComparisons({
  yearsToMatch,
  billionaireName,
}: TimeComparisonsProps) {
  const { locale } = useLanguage();
  const comparisons = getRelevantComparisons(yearsToMatch, billionaireName);

  const lifetimeComparison = comparisons.find(
    (c) => c.ref.id === "human-lifetime",
  );

  const gridCards = comparisons
    .filter((c) => c.ref.id !== "human-lifetime")
    .slice(0, 6);

  const comedicQuote = funnyYearsLine(
    locale,
    yearsToMatch,
    billionaireName,
    formatNumber(yearsToMatch),
  );

  if (comparisons.length === 0) {
    return null;
  }

  return (
    <div className="space-y-8">
      {lifetimeComparison && (
        <LifetimeHighlight
          comparison={lifetimeComparison}
          comedicQuote={comedicQuote}
        />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {gridCards.map((comparison) => (
          <ComparisonCard
            key={comparison.ref.id}
            comparison={comparison}
          />
        ))}
      </div>
    </div>
  );
}
