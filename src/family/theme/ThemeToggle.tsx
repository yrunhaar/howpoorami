"use client";

import { Monitor, Moon, Sun } from "../icons";
import { useTheme, type ThemePreference } from "../ui/ThemeProvider";

export interface ThemeToggleLabels {
  readonly group: string;
  readonly system: string;
  readonly light: string;
  readonly dark: string;
}

const OPTIONS = [
  { value: "system", Icon: Monitor },
  { value: "light", Icon: Sun },
  { value: "dark", Icon: Moon },
] as const satisfies readonly { value: ThemePreference; Icon: typeof Sun }[];

/** Three-way segmented control: system / light / dark. Persists via ThemeProvider. */
export function ThemeToggle({ labels }: Readonly<{ labels: ThemeToggleLabels }>) {
  const { preference, setPreference } = useTheme();
  return (
    <div
      role="radiogroup"
      aria-label={labels.group}
      className="inline-flex items-center rounded-pill border border-hairline p-0.5"
    >
      {OPTIONS.map(({ value, Icon }) => {
        const selected = preference === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={labels[value]}
            title={labels[value]}
            onClick={() => setPreference(value)}
            className={`inline-flex size-8 items-center justify-center rounded-pill transition-colors duration-[var(--dur-fast)] ${
              selected
                ? "bg-accent text-accent-fg"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            <Icon size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
