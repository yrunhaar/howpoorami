"use client";

import type { ElementType, ReactNode } from "react";
import { useInView } from "./useInView";

export interface RevealProps {
  readonly as?: ElementType;
  readonly className?: string;
  readonly children: ReactNode;
  /** Fade and rise the block itself (default). False only toggles `.in` for children (draw-in, ink-in). */
  readonly fade?: boolean;
  readonly id?: string;
  readonly "aria-label"?: string;
  readonly "aria-labelledby"?: string;
}

/** Adds `.in` once scrolled into view; motion.css animates descendants keyed on it. */
export function Reveal({ as: Tag = "div", className = "", children, fade = true, ...rest }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag ref={ref} data-reveal={fade ? "" : undefined} className={`${className} ${inView ? "in" : ""}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
