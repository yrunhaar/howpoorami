import type { ReactNode } from "react";
import { CircleAlert, Search } from "../icons";

export interface StateBlockProps {
  readonly kind: "empty" | "error";
  readonly title: string;
  readonly body: string;
  readonly action?: ReactNode;
  /** Broadsheet hairline rules above and below instead of a raised card. */
  readonly plain?: boolean;
}

/** Empty / error state: icon, title, one sentence, one action. */
export function StateBlock({ kind, title, body, action, plain = false }: StateBlockProps) {
  const Icon = kind === "error" ? CircleAlert : Search;
  return (
    <div role={kind === "error" ? "alert" : "status"} className={`flex flex-col items-center gap-3 px-6 py-12 text-center ${plain ? "border-y border-hairline" : "rounded-lg border border-hairline bg-surface-raised"}`}>
      <Icon size={32} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" className={kind === "error" ? "text-negative" : "text-fg-subtle"} />
      <h2 className="font-display text-xl font-medium text-fg">{title}</h2>
      <p className="max-w-[40ch] text-fg-muted">{body}</p>
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}

/** Skeleton block with the final geometry; shimmer is disabled by the global reduced-motion rule. */
export function Skeleton({ className = "h-24" }: { readonly className?: string }) {
  return <div aria-hidden="true" className={`skeleton rounded-md bg-surface-sunken ${className}`} />;
}
