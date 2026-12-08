import type { ReactNode } from "react";
import { InkWords } from "./motion/InkWords";
import { Reveal } from "./motion/Reveal";

export interface PullQuoteProps {
  /** Verbatim text, without quotation marks. */
  readonly text: string;
  /** "Name, role/institution, document". */
  readonly attribution: string;
  readonly year: number | string;
  readonly sourceUrl: string;
  readonly sourceLabel?: string;
}

/** Broadsheet pull quote: Newsreader Light italic, a hanging accent quote mark, words ink in on scroll. */
export function PullQuote({ text, attribution, year, sourceUrl, sourceLabel }: PullQuoteProps) {
  return (
    <Reveal as="figure" fade={false} className="container-page section-y-sm">
      <div className="relative pt-16 md:pl-[88px] md:pt-0">
        <span aria-hidden="true" className="absolute left-0 top-[-0.12em] font-display text-[7rem] leading-none text-accent md:text-[9rem]">
          {"“"}
        </span>
        <blockquote cite={sourceUrl} className="m-0">
          <p className="max-w-[20ch] font-display text-4xl font-light italic leading-[1.08] tracking-[-0.02em] text-fg [font-variation-settings:'opsz'_72] text-balance">
            <InkWords text={text} />
          </p>
        </blockquote>
        <figcaption className="mt-6 text-sm text-fg-subtle">
          {attribution}, {year}.{" "}
          <a href={sourceUrl} rel="noopener noreferrer" target="_blank" className="link-draw text-fg-muted hover:text-fg">
            {sourceLabel ?? "Source"}
          </a>
        </figcaption>
      </div>
    </Reveal>
  );
}

export interface DataCalloutProps {
  /** The one number, already formatted for the locale. */
  readonly figure: string;
  /** One comparison sentence. */
  readonly children: ReactNode;
  /** Source badge, normally a `SourceBadge`. */
  readonly badge: ReactNode;
}

/** One number, one comparison, source and year, on a hairline rule (no box). */
export function DataCallout({ figure, children, badge }: DataCalloutProps) {
  return (
    <aside className="my-12 border-t border-fg pt-6" role="note">
      <p className="num font-display text-6xl font-light leading-none tracking-[-0.04em] text-accent-text [font-variation-settings:'opsz'_72]">{figure}</p>
      <p className="mt-3 max-w-[52ch] text-lg leading-snug text-fg">{children}</p>
      <div className="text-sm text-fg-muted">{badge}</div>
    </aside>
  );
}
