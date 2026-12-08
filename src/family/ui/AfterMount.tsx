"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => {};

/** False on the server and during hydration, true once the client has hydrated. */
export function useAfterMount(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

/**
 * Renders its children only after hydration. Used on the static 404, whose HTML is built for
 * "/_not-found" but is served at any URL: URL-derived chrome (locale, active link) would differ
 * from the server HTML on the first client render.
 */
export function AfterMount({ children }: { readonly children: ReactNode }) {
  return useAfterMount() ? <>{children}</> : null;
}
