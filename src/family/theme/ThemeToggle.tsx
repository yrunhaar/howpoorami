"use client";

import { Moon, Sun } from "../icons";
import { useTheme } from "../ui/ThemeProvider";

export interface ThemeToggleLabels {
  readonly group: string;
  readonly system: string;
  readonly light: string;
  readonly dark: string;
}

/** One round button that flips light/dark (Broadsheet). Persists via ThemeProvider. */
export function ThemeToggle({ labels }: Readonly<{ labels: ThemeToggleLabels }>) {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "dark" ? labels.light : labels.dark;
  return (
    <button
      type="button"
      data-theme-toggle
      aria-label={next}
      title={next}
      onClick={toggleTheme}
      className="inline-grid size-[38px] place-items-center rounded-pill border border-hairline text-fg transition-colors duration-[var(--dur-fast)] hover:border-fg"
    >
      {theme === "dark" ? (
        <Moon size={18} strokeWidth={1.8} absoluteStrokeWidth aria-hidden="true" />
      ) : (
        <Sun size={18} strokeWidth={1.8} absoluteStrokeWidth aria-hidden="true" />
      )}
    </button>
  );
}
