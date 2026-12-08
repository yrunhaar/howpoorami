import type { ReactNode } from "react";

export interface PurposeBlockProps {
  readonly id?: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly learnHeading?: string;
  readonly learn?: readonly string[];
  /** Optional link under the text, e.g. to the About page's values section. */
  readonly footer?: ReactNode;
}

/** "Why this site exists": short purpose text plus a what-you-will-learn list. */
export function PurposeBlock({ id, heading, paragraphs, learnHeading, learn, footer }: PurposeBlockProps) {
  return (
    <section id={id} className="container-page mx-auto my-16 grid max-w-5xl gap-8 scroll-mt-24 lg:grid-cols-[minmax(0,62ch)_1fr]">
      <div>
        <h2 className="font-display text-3xl font-semibold text-fg sm:text-4xl">{heading}</h2>
        {paragraphs.map((p) => (
          <p key={p.slice(0, 40)} className="mt-4 leading-relaxed text-fg/80">{p}</p>
        ))}
        {footer ? <p className="mt-4 text-sm">{footer}</p> : null}
      </div>
      {learn && learn.length > 0 ? (
        <div className="self-start rounded-xl border border-hairline bg-surface-raised p-5">
          {learnHeading ? <p className="mb-2 text-xs uppercase tracking-widest text-[color:var(--accent)]">{learnHeading}</p> : null}
          <ul className="list-disc space-y-2 pl-5 text-fg/80">
            {learn.map((l) => (<li key={l}>{l}</li>))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
