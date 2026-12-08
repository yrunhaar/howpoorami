"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./useInView";

export interface CountUpProps {
  readonly value: number;
  readonly format: (n: number) => string;
  readonly durationMs?: number;
  readonly className?: string;
}

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/** One rAF count-up from the previous value to `value`. Reduced motion: final value at once. */
export function CountUp({ value, format, durationMs = 1100, className }: CountUpProps) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = from.current;
    if (start === value) return;
    if (prefersReducedMotion()) {
      from.current = value;
      const id = requestAnimationFrame(() => setShown(value));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / durationMs);
      const v = start + (value - start) * ease(t);
      from.current = v;
      setShown(v);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, durationMs]);
  return <span className={className}>{format(shown)}</span>;
}
