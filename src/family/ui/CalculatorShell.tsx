import type { ReactNode } from "react";
import { Lock } from "../icons";

export interface CalculatorShellProps {
  readonly eyebrow: string;
  readonly privacy: string;
  readonly children: ReactNode;
}

/** The hero calculator frame: raised surface, hairline, generous padding, privacy line. */
export function CalculatorShell({ eyebrow, privacy, children }: CalculatorShellProps) {
  return (
    <div data-calculator className="rounded-lg border border-hairline bg-surface-raised p-5 shadow-1 sm:p-8">
      <p className="text-label mb-5 text-fg-muted">{eyebrow}</p>
      {children}
      <p className="mt-6 flex items-center gap-2 text-xs text-fg-muted">
        <Lock size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        {privacy}
      </p>
    </div>
  );
}
