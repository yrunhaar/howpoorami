import type { ReactNode } from "react";

export interface BigNumberProps {
  readonly eyebrow: string;
  readonly value: ReactNode;
  readonly unit?: string;
  readonly sentence: ReactNode;
  readonly source?: ReactNode;
  readonly size?: "hero" | "card";
  readonly actions?: ReactNode;
  readonly children?: ReactNode;
}

/** The headline figure: eyebrow, serif number in the accent colour, one plain sentence, source. */
export function BigNumber({ eyebrow, value, unit, sentence, source, size = "hero", actions, children }: BigNumberProps) {
  return (
    <section data-big-number className="flex flex-col gap-3">
      <p className="text-label text-fg-muted">{eyebrow}</p>
      <p className={`${size === "hero" ? "text-hero-number" : "font-display text-3xl sm:text-4xl font-semibold leading-none"} num text-accent-text`}>
        {value}
        {unit ? <span className="ml-2 align-baseline text-[0.5em] font-medium text-fg-muted">{unit}</span> : null}
      </p>
      <p className="text-lg leading-snug text-fg max-w-[34ch] text-balance">{sentence}</p>
      {children}
      {source ? <div className="mt-1">{source}</div> : null}
      {actions ? <div className="mt-3 flex flex-wrap items-center gap-3">{actions}</div> : null}
    </section>
  );
}
