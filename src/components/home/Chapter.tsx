import type { ReactNode } from "react";
import { Reveal } from "@family/ui/motion/Reveal";

export interface ChapterProps {
  readonly no: string;
  readonly title: string;
  readonly id?: string;
  readonly children: ReactNode;
}

/** Broadsheet chapter: ink rule, accent chapter number in a 64px gutter, serif H2, body indented to the column. */
export function Chapter({ no, title, id, children }: ChapterProps) {
  const hid = `ch-${no}`;
  return (
    <Reveal as="section" id={id} className="container-page scroll-mt-24 pt-24" aria-labelledby={hid}>
      <header className="grid gap-x-6 border-t border-fg pt-6 md:grid-cols-[64px_minmax(0,1fr)]">
        <span className="num text-sm font-semibold leading-[1.9] text-accent-text">{no}</span>
        <h2 id={hid} className="m-0 font-display text-3xl font-medium">{title}</h2>
      </header>
      <div className="mt-8 md:pl-[88px]">{children}</div>
    </Reveal>
  );
}
