import type { ReactNode } from "react";
import { Wordmark } from "../brand/Wordmark";
import { CHROME } from "../i18n/chrome";
import type { LocaleCode } from "../i18n/locales";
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
  /** Plain links. Since v0.2 they render as one flat row (titles are used as aria-labels). */
  readonly columns: readonly FooterColumn[];
  /** Source names (and optional links) shown in the bottom line. */
  readonly sources: readonly FooterLink[];
  /** Slot for "Data updated <date>"; the site passes a formatted <time>. */
  readonly dataUpdated?: ReactNode;
  /** Extra bottom-line content, e.g. build date or licence. */
  readonly extra?: ReactNode;
  /** Language switcher slot (the header no longer carries one on desktop). */
  readonly language?: ReactNode;
}

const LENS_KEY = { poor: "lensPoor", green: "lensGreen", afford: "lensAfford" } as const;
const SITE_COLOR = { poor: "var(--how-poor)", green: "var(--how-green)", afford: "var(--how-afford)" } as const;

function FooterAnchor({ link, className = "" }: Readonly<{ link: FooterLink; className?: string }>) {
  return (
    <a
      href={link.href}
      className={`link-draw hover:text-fg ${className}`}
      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {link.label}
    </a>
  );
}

/** Broadsheet footer: a heavy rule, the three sister sites on hairlines, one row of plain links, then sources. */
export function SiteFooter({ siteId, locale, siblingPath, columns, sources, dataUpdated, extra, language }: SiteFooterProps) {
  const t = CHROME[locale];
  const suffix = siblingPath === "/" ? "" : siblingPath;
  const links = columns.flatMap((c) => c.links);
  return (
    <footer className="mt-24 border-t-[3px] border-fg py-12 sm:mt-36">
      <div className="container-page">
        <ul aria-label={t.familyAria} className="grid md:grid-cols-3">
          {SITE_ORDER.map((id, i) => {
            const site = SITES[id];
            const current = id === siteId;
            const color = SITE_COLOR[site.glyph];
            const body = (
              <>
                <span className="text-xs font-semibold" style={{ color }}>
                  {t[LENS_KEY[site.glyph]]}
                </span>
                <Wordmark siteId={id} color={color} className="text-xl leading-tight sm:text-2xl" />
                {current ? <span className="text-xs text-fg-subtle">{t.youAreHere}</span> : null}
              </>
            );
            const cell = `grid h-full content-start gap-1.5 py-4 pr-6 no-underline md:pb-6 ${
              i > 0 ? "border-t border-hairline md:border-l md:border-t-0 md:pl-6" : ""
            }`;
            return (
              <li key={id}>
                {current ? (
                  <div aria-current="page" className={cell}>
                    {body}
                  </div>
                ) : (
                  <a href={`${site.url}${suffix}`} className={`${cell} group`}>
                    {body}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-12 flex flex-wrap items-start justify-between gap-6 border-t border-hairline pt-6 text-sm text-fg-muted">
          <nav aria-label={columns.map((c) => c.title).join(", ")} className="flex max-w-[60rem] flex-wrap gap-x-6 gap-y-2">
            {links.map((link) => (
              <FooterAnchor key={`${link.href}-${link.label}`} link={link} />
            ))}
          </nav>
          {language}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-fg-subtle">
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
