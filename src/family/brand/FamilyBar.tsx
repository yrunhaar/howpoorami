import { SITE_ORDER, SITES, type SiteId } from "../sites";

export interface FamilyBarProps {
  readonly current: SiteId;
  /** Locale-prefixed path appended to sibling domains, e.g. "/es" or "/". */
  readonly siblingPath: string;
  readonly ariaLabel: string;
}

const DOT_CLASS: Readonly<Record<SiteId, string>> = {
  howpoorami: "bg-how-poor",
  howgreenami: "bg-how-green",
  howaffordable: "bg-how-afford",
};

/** 32px strip: the three sites, current one underlined, others are external links. */
export function FamilyBar({ current, siblingPath, ariaLabel }: FamilyBarProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className="relative bg-surface-sunken text-label text-fg-muted"
    >
      <ul className="container-page flex h-11 items-stretch gap-x-1 overflow-x-auto whitespace-nowrap pr-10 sm:h-9 sm:gap-x-3 sm:pr-0 [scrollbar-width:none]">
        {SITE_ORDER.map((id) => {
          const site = SITES[id];
          const isCurrent = id === current;
          const inner = (
            <>
              <span
                aria-hidden="true"
                className={`inline-block size-2 rounded-pill ${DOT_CLASS[id]}`}
              />
              <span>{site.lens}</span>
              <span className="hidden normal-case tracking-normal md:inline">{site.domain.replace(/\.org$/, "")}</span>
            </>
          );
          return (
            <li key={id}>
              {isCurrent ? (
                <span
                  aria-current="page"
                  className="inline-flex min-h-11 items-center gap-1.5 border-b-2 border-accent px-2 font-semibold text-fg sm:min-h-0"
                >
                  {inner}
                </span>
              ) : (
                <a
                  href={`${site.url}${siblingPath === "/" ? "" : siblingPath}`}
                  className="inline-flex min-h-11 items-center gap-1.5 border-b-2 border-transparent px-2 hover:text-fg sm:min-h-0"
                >
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[var(--color-surface-sunken)] to-transparent sm:hidden" />
    </nav>
  );
}
