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
      className="bg-surface-sunken text-label text-fg-muted"
    >
      <ul className="container-page flex h-8 items-center gap-x-5 overflow-x-auto whitespace-nowrap">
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
              <span className="normal-case tracking-normal">{site.domain.replace(/\.org$/, "")}</span>
            </>
          );
          return (
            <li key={id}>
              {isCurrent ? (
                <span
                  aria-current="page"
                  className="inline-flex items-center gap-1.5 border-b-2 border-accent py-1 text-fg"
                >
                  {inner}
                </span>
              ) : (
                <a
                  href={`${site.url}${siblingPath === "/" ? "" : siblingPath}`}
                  className="inline-flex items-center gap-1.5 border-b-2 border-transparent py-1 hover:text-fg"
                >
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
