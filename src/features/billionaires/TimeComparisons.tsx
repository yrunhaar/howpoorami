"use client";

import { Reveal } from "@family/ui/motion/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import { formatNumber } from "@/lib/format";
import { funnyYearsLine } from "./funny";
import { getRelevantComparisons } from "./time-comparisons";

interface TimeComparisonsProps {
  readonly yearsToMatch: number;
  readonly billionaireName: string;
}

/** One lifetime headline, then a hairline-ruled grid of witty comparisons. No boxes, no emoji. */
export default function TimeComparisons({ yearsToMatch, billionaireName }: TimeComparisonsProps) {
  const { locale } = useLanguage();
  const comparisons = getRelevantComparisons(yearsToMatch, billionaireName, locale);
  if (comparisons.length === 0) return null;

  const lifetime = comparisons.find((c) => c.ref.id === "human-lifetime");
  const grid = comparisons.filter((c) => c.ref.id !== "human-lifetime").slice(0, 6);
  const quip = funnyYearsLine(locale, yearsToMatch, billionaireName, formatNumber(yearsToMatch));

  return (
    <Reveal className="space-y-10">
      {lifetime ? (
        <div className="border-t border-fg pt-6">
          <p className="m-0 max-w-[28ch] font-display text-3xl font-light leading-[1.1] tracking-[-0.02em] text-accent-text text-balance sm:text-4xl">
            {lifetime.formatted}
          </p>
          {quip ? <p className="mt-5 max-w-[46ch] font-display text-lg italic leading-snug text-fg-muted">{quip}</p> : null}
        </div>
      ) : null}
      <ul className="m-0 grid list-none gap-x-8 border-t border-hairline p-0 sm:grid-cols-2 lg:grid-cols-3">
        {grid.map((c) => (
          <li key={c.ref.id} className="border-b border-hairline py-5">
            <p className="m-0 font-display text-xl leading-[1.25] text-fg text-pretty">{c.formatted}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
