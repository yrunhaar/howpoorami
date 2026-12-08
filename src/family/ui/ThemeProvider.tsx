"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

interface ThemeContextValue {
  /** What the user picked; "system" follows the OS. */
  readonly preference: ThemePreference;
  /** What is actually showing right now. */
  readonly theme: ResolvedTheme;
  readonly setPreference: (next: ThemePreference) => void;
  /** Flip between light and dark (kept for older call sites). */
  readonly toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  preference: "system",
  theme: "light",
  setPreference: () => {},
  toggleTheme: () => {},
});

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}

function systemTheme(): ResolvedTheme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readStoredPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

/** Apply a preference to <html>: explicit choices set data-theme, "system" clears it. */
function applyPreference(pref: ThemePreference): void {
  const root = document.documentElement;
  if (pref === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", pref);
}

// Tiny external stores so React reads localStorage / the OS setting without
// setState-in-effect, and server render stays on the "system" / light snapshot.
const prefListeners = new Set<() => void>();
function subscribePreference(cb: () => void): () => void {
  prefListeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    prefListeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}
function subscribeSystemDark(cb: () => void): () => void {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getSystemDark = (): boolean =>
  window.matchMedia("(prefers-color-scheme: dark)").matches;

/**
 * ThemeProvider mirrors the theme chosen before hydration by ThemeScript.
 * No flash: the script (and plain CSS light-dark()) paint the right theme first;
 * this provider only exposes the state and persists later changes.
 */
export function ThemeProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const preference = useSyncExternalStore<ThemePreference>(
    subscribePreference,
    readStoredPreference,
    () => "system",
  );
  const systemIsDark = useSyncExternalStore(
    subscribeSystemDark,
    getSystemDark,
    () => false,
  );

  const setPreference = useCallback((next: ThemePreference) => {
    applyPreference(next);
    try {
      if (next === "system") localStorage.removeItem(THEME_STORAGE_KEY);
      else localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // storage unavailable: the choice still applies for this page view
    }
    prefListeners.forEach((cb) => cb());
  }, []);

  const theme: ResolvedTheme =
    preference === "system" ? (systemIsDark ? "dark" : "light") : preference;

  const toggleTheme = useCallback(() => {
    setPreference(
      (preference === "system" ? systemTheme() : preference) === "dark"
        ? "light"
        : "dark",
    );
  }, [preference, setPreference]);

  const value = useMemo(
    () => ({ preference, theme, setPreference, toggleTheme }),
    [preference, theme, setPreference, toggleTheme],
  );

  return <ThemeContext value={value}>{children}</ThemeContext>;
}
