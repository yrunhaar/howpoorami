"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "../brand/Wordmark";
import { CHROME } from "../i18n/chrome";
import type { LocaleCode } from "../i18n/locales";
import { Menu, X } from "../icons";
import type { SiteId } from "../sites";
import { ThemeToggle } from "../theme/ThemeToggle";
import { LocaleMenu } from "./LocaleMenu";

export interface NavItem {
  readonly href: string;
  readonly label: string;
  readonly active: boolean;
}

export interface SiteHeaderProps {
  readonly siteId: SiteId;
  readonly locale: LocaleCode;
  /** Locale-aware home href, e.g. "/" or "/es". */
  readonly homeHref: string;
  /** Kept for API compatibility (v0.1 family strip); unused since v0.2. */
  readonly siblingPath?: string;
  /** At most four links; the rest live in the footer. */
  readonly nav: readonly NavItem[];
  readonly onLocaleChange: (next: LocaleCode) => void;
}

/**
 * Broadsheet masthead: wordmark, four underline-draw links, theme toggle, on a
 * hairline. No family strip (sister sites live in the footer). Mobile: wordmark,
 * theme toggle and a menu button opening a full-height sheet with the language menu.
 */
export function SiteHeader({ siteId, locale, homeHref, nav, onLocaleChange }: SiteHeaderProps) {
  const t = CHROME[locale];
  const [open, setOpen] = useState(false);
  const [sheetTop, setSheetTop] = useState(68);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const themeLabels = { group: t.themeGroup, system: t.themeSystem, light: t.themeLight, dark: t.themeDark };
  const links = nav.slice(0, 4);

  return (
    <header ref={headerRef} data-site-header className="relative z-[var(--z-header)] border-b border-hairline bg-surface">
      <div className="container-page flex h-[68px] items-center gap-8">
        <Link href={homeHref} className="inline-flex min-h-11 items-center text-[1.35rem] leading-none no-underline" onClick={() => setOpen(false)}>
          <Wordmark siteId={siteId} />
        </Link>
        <nav aria-label={t.mainNav} className="ml-auto hidden items-center gap-6 text-sm font-medium md:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`link-draw whitespace-nowrap ${item.active ? "text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <ThemeToggle labels={themeLabels} />
          <button
            type="button"
            aria-label={open ? t.menuClose : t.menuOpen}
            aria-expanded={open}
            aria-controls="site-menu-sheet"
            onClick={() => {
              setSheetTop(headerRef.current?.getBoundingClientRect().bottom ?? 68);
              setOpen((o) => !o);
            }}
            className="inline-flex size-11 items-center justify-center text-fg md:hidden"
          >
            {open ? (
              <X size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      {open && (
        <div id="site-menu-sheet" style={{ top: sheetTop }} className="fixed inset-x-0 bottom-0 z-[var(--z-sheet)] overflow-y-auto bg-surface md:hidden">
          <nav aria-label={t.mainNav} className="container-page flex flex-col py-4">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`flex min-h-14 items-center border-b border-hairline font-display text-2xl no-underline ${item.active ? "text-accent-text" : "text-fg"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="container-page py-4">
            <LocaleMenu
              locale={locale}
              label={t.language}
              onSelect={(next) => {
                setOpen(false);
                onLocaleChange(next);
              }}
            />
          </div>
        </div>
      )}
    </header>
  );
}
