"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FamilyBar } from "../brand/FamilyBar";
import { Glyph } from "../brand/Glyph";
import { Wordmark } from "../brand/Wordmark";
import { CHROME } from "../i18n/chrome";
import type { LocaleCode } from "../i18n/locales";
import { Menu, X } from "../icons";
import { SITES, type SiteId } from "../sites";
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
  /** Path appended to sibling domains in the family bar (locale prefix only). */
  readonly siblingPath: string;
  readonly nav: readonly NavItem[];
  readonly onLocaleChange: (next: LocaleCode) => void;
}

/**
 * FamilyBar (scrolls away) + sticky NavBar. Desktop: wordmark, links, locale,
 * theme. Mobile: wordmark + menu button opening a full-height sheet.
 */
export function SiteHeader({
  siteId,
  locale,
  homeHref,
  siblingPath,
  nav,
  onLocaleChange,
}: SiteHeaderProps) {
  const t = CHROME[locale];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sheetTop, setSheetTop] = useState(56);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const themeLabels = {
    group: t.themeGroup,
    system: t.themeSystem,
    light: t.themeLight,
    dark: t.themeDark,
  };

  return (
    <>
      <FamilyBar
        current={siteId}
        siblingPath={siblingPath}
        ariaLabel={t.familyAria}
      />
      <header
        ref={headerRef}
        data-site-header
        // The blur lives on a pseudo-element: backdrop-filter on the header itself
        // would become the containing block of the fixed mobile sheet.
        className={`sticky top-0 z-[var(--z-header)] h-14 border-b transition-colors duration-[var(--dur-base)] before:absolute before:inset-0 before:-z-10 before:bg-surface/90 before:backdrop-blur-md before:content-[''] ${
          scrolled ? "border-hairline" : "border-transparent"
        }`}
      >
        <div className="container-page flex h-full items-center justify-between gap-3">
          <Link
            href={homeHref}
            className="inline-flex min-h-11 items-center gap-2 text-xl no-underline"
            onClick={() => setOpen(false)}
          >
            <Glyph
              kind={SITES[siteId].glyph}
              size={28}
              className="text-accent min-[360px]:hidden"
            />
            <Wordmark siteId={siteId} className="hidden min-[360px]:inline" />
          </Link>

          <nav
            aria-label={t.mainNav}
            className="hidden items-center gap-1 md:flex"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={`inline-flex h-14 items-center border-b-2 px-3 text-sm font-medium no-underline whitespace-nowrap transition-colors duration-[var(--dur-fast)] ${
                  item.active
                    ? "border-accent text-fg"
                    : "border-transparent text-fg-muted hover:text-fg"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <div className="hidden md:flex md:items-center md:gap-2">
              <LocaleMenu
                locale={locale}
                label={t.language}
                onSelect={onLocaleChange}
              />
              <ThemeToggle labels={themeLabels} />
            </div>
            <button
              type="button"
              aria-label={open ? t.menuClose : t.menuOpen}
              aria-expanded={open}
              aria-controls="site-menu-sheet"
              onClick={() => {
                setSheetTop(headerRef.current?.getBoundingClientRect().bottom ?? 56);
                setOpen((o) => !o);
              }}
              className="inline-flex size-11 items-center justify-center rounded-sm text-fg md:hidden"
            >
              {open ? (
                <X
                  size={20}
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              ) : (
                <Menu
                  size={20}
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>

        {open && (
          <div
            id="site-menu-sheet"
            style={{ top: sheetTop }}
            className="fixed inset-x-0 bottom-0 z-[var(--z-sheet)] overflow-y-auto bg-surface md:hidden"
          >
            <nav
              aria-label={t.mainNav}
              className="container-page flex flex-col py-4"
            >
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-12 items-center border-b border-hairline text-lg no-underline ${
                    item.active ? "font-semibold text-accent-text" : "text-fg"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="container-page flex flex-wrap items-center justify-between gap-4 py-4">
              <LocaleMenu
                locale={locale}
                label={t.language}
                onSelect={(next) => {
                  setOpen(false);
                  onLocaleChange(next);
                }}
              />
              <ThemeToggle labels={themeLabels} />
            </div>
          </div>
        )}
      </header>
    </>
  );
}
