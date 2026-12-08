import type { ReactNode } from "react";
import { Glyph } from "../brand/Glyph";
import { CHROME } from "../i18n/chrome";
import type { LocaleCode } from "../i18n/locales";
import { ArrowUpRight } from "../icons";
import { SITE_ORDER, SITES, type SiteId } from "../sites";

export interface FooterLink {
  readonly href: string;
  readonly label: string;
  readonly external?: boolean;
}

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly FooterLink[];
}

export interface SiteFooterProps {
  readonly siteId: SiteId;
  readonly locale: LocaleCode;
  /** Path appended to sibling domains (locale prefix only). */
  readonly siblingPath: string;
  readonly columns: readonly FooterColumn[];
  /** Source names (and optional links) shown in the bottom line. */
  readonly sources: readonly FooterLink[];
  /** Slot for "Data updated <date>"; the site passes a formatted <time>. */
  readonly dataUpdated?: ReactNode;
  /** Extra bottom-line content, e.g. build date or licence. */
  readonly extra?: ReactNode;
}

const LENS_KEY = {
  poor: "lensPoor",
  green: "lensGreen",
  afford: "lensAfford",
} as const;

const LINK_CLASS = "text-fg-muted hover:text-accent-text";

function FooterAnchor({ link }: Readonly<{ link: FooterLink }>) {
  return (
    <a
      href={link.href}
      className={LINK_CLASS}
      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {link.label}
    </a>
  );
}

/** Family cards, link columns, then sources and data-updated slot. */
export function SiteFooter({
  siteId,
  locale,
  siblingPath,
  columns,
  sources,
  dataUpdated,
  extra,
}: SiteFooterProps) {
  const t = CHROME[locale];
  const suffix = siblingPath === "/" ? "" : siblingPath;
  return (
    <footer className="bg-surface-sunken section-y border-t border-hairline">
      <div className="container-page flex flex-col gap-10">
        <ul aria-label={t.familyAria} className="grid gap-4 md:grid-cols-3">
          {SITE_ORDER.map((id) => {
            const site = SITES[id];
            const current = id === siteId;
            const body = (
              <>
                <span className="flex items-center justify-between gap-2">
                  <Glyph kind={site.glyph} size={28} className="text-accent" />
                  {current ? (
                    <span className="text-label text-fg-muted">{t.youAreHere}</span>
                  ) : (
                    <ArrowUpRight size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
                  )}
                </span>
                <span className="font-display text-xl font-semibold text-fg">{site.brand}</span>
                <span className="text-sm text-fg-muted">{t[LENS_KEY[site.glyph]]}</span>
              </>
            );
            const cardClass =
              "flex h-full flex-col gap-2 rounded-md border bg-surface-raised p-5 no-underline";
            return (
              <li key={id}>
                {current ? (
                  <div aria-current="page" className={`${cardClass} border-accent-line`}>
                    {body}
                  </div>
                ) : (
                  <a
                    href={`${site.url}${suffix}`}
                    className={`${cardClass} border-hairline text-fg-muted transition-shadow hover:shadow-1`}
                  >
                    {body}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-label mb-3 text-fg">{col.title}</h2>
              <ul className="flex flex-col gap-2 text-sm">
                {col.links.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <FooterAnchor link={link} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="text-label flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-hairline pt-6 text-fg-muted">
          <span>{t.sources}:</span>
          {sources.map((s) => (
            <FooterAnchor key={s.label} link={s} />
          ))}
          {dataUpdated ? <span className="num">{dataUpdated}</span> : null}
          {extra}
        </div>
      </div>
    </footer>
  );
}
