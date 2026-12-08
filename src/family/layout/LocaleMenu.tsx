"use client";

import { useEffect, useRef, useState } from "react";
import { Languages } from "../icons";
import { LOCALES, LOCALE_CODES, type LocaleCode } from "../i18n/locales";

interface LocaleMenuProps {
  readonly locale: LocaleCode;
  readonly label: string;
  readonly onSelect: (next: LocaleCode) => void;
  /** Open the list upwards (footer placement). */
  readonly up?: boolean;
}

/** Popover list of the 8 locales by native name. Closes on Escape or outside click. */
export function LocaleMenu({ locale, label, onSelect, up = false }: LocaleMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={label}
        title={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-11 items-center gap-1.5 rounded-sm px-2 text-sm font-medium text-fg-muted hover:text-fg"
      >
        <Languages size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        <span className="uppercase">{locale === "zh-cn" ? "中" : locale}</span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className={`animate-dropdown-in absolute z-[var(--z-popover)] ${up ? "bottom-full left-0 mb-1" : "right-0 top-full mt-1"} w-44 overflow-hidden rounded-md border border-hairline bg-surface-raised py-1 shadow-2`}
        >
          {LOCALE_CODES.map((code) => (
            <li key={code} role="option" aria-selected={code === locale}>
              <button
                type="button"
                lang={LOCALES[code].bcp47}
                onClick={() => {
                  setOpen(false);
                  if (code !== locale) onSelect(code);
                }}
                className={`flex min-h-11 w-full items-center px-3 text-left text-sm hover:bg-surface-sunken ${
                  code === locale ? "font-semibold text-accent-text" : "text-fg"
                }`}
              >
                {LOCALES[code].nativeName}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
