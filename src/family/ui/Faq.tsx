import { ChevronDown } from "../icons";

export interface FaqItem { readonly question: string; readonly answer: string }

/** details/summary accordion: works without JS and stays indexable. FAQPage JSON-LD is emitted by the caller from the same items. */
export function Faq({ items }: { readonly items: readonly FaqItem[] }) {
  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg font-medium text-fg [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" className="shrink-0 text-fg-muted transition-transform duration-[var(--dur-base)] group-open:rotate-180" />
          </summary>
          <p className="max-w-[62ch] pb-5 leading-relaxed text-fg/80">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
