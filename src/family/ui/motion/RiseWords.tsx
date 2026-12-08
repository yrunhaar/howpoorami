"use client";

import { Fragment, type ReactNode } from "react";
import { useInView } from "./useInView";

export interface RiseWord {
  readonly text: string;
  /** Set the word in accent italic (the lens word). */
  readonly em?: boolean;
}

/** Split a plain heading into words; `lens` (case-insensitive) becomes the accent italic word. */
export function toRiseWords(text: string, lens?: string): readonly RiseWord[] {
  const needle = lens?.toLowerCase();
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => ({ text: w, em: needle ? w.toLowerCase().replace(/[^\p{L}]/gu, "") === needle : false }));
}

/** H1 whose words rise from a mask, staggered 70ms. CJK headings (no spaces) rise as one unit. */
export function RiseWords({ words, className = "" }: Readonly<{ words: readonly RiseWord[]; className?: string }>) {
  const [ref, inView] = useInView<HTMLHeadingElement>(0);
  const body: ReactNode = words.map((w, i) => (
    <Fragment key={`${w.text}-${i}`}>
      {i > 0 ? " " : null}
      <span className="rise-w">
        <span style={{ ["--i" as string]: i }}>{w.em ? <em>{w.text}</em> : w.text}</span>
      </span>
    </Fragment>
  ));
  return (
    <h1 ref={ref} data-rise="" className={`${className} ${inView ? "in" : ""}`.trim()}>
      {body}
    </h1>
  );
}
