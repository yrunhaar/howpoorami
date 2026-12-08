import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "../icons";

export interface CountryCardProps {
  readonly iso2: string;
  readonly name: string;
  readonly href: string;
  readonly stat: ReactNode;
  readonly context?: string;
  readonly cta: string;
}

/** Flag, name, one serif statistic. The whole card is the link. */
export function CountryCard({ iso2, name, href, stat, context, cta }: CountryCardProps) {
  return (
    <li>
      <Link
        href={href}
        aria-label={`${cta}: ${name}`}
        className="group flex h-full items-center gap-4 rounded-md border border-hairline bg-surface-raised p-4 transition-[box-shadow,border-color] duration-[var(--dur-fast)] hover:border-hairline-strong hover:shadow-1"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static 1-3 KB SVG flag */}
        <img src={`/family/flags/${iso2.toLowerCase()}.svg`} alt="" width={28} height={28} loading="lazy" className="size-7 shrink-0 rounded-full" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-base font-medium text-fg">{name}</span>
          <span className="block font-display text-xl num text-accent-text">{stat}</span>
          {context ? <span className="block truncate text-xs text-fg-muted">{context}</span> : null}
        </span>
        <ChevronRight size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" className="shrink-0 text-fg-subtle transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
      </Link>
    </li>
  );
}

export function CountryGrid({ children, label }: { readonly children: ReactNode; readonly label: string }) {
  return (
    <ul aria-label={label} className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(16rem,1fr))]">
      {children}
    </ul>
  );
}
