/**
 * The page manifest (`routes.json`): the one list of public pages. Sitemaps,
 * llms.txt, OG rendering, IndexNow and the family index all read it.
 */
import type { Router } from "../i18n/routes";
import type { LocaleCode } from "../i18n/locales";

export type PageKind = "core" | "country" | "data" | "changelog" | "guide" | "guides-hub" | "insight" | "insights-hub" | "landing";

export interface ManifestEntry {
  readonly key: string;
  readonly kind: PageKind;
  /** English path, e.g. "/germany". */
  readonly path: string;
  readonly locales: readonly LocaleCode[];
  readonly indexable: boolean;
  /** ISO date; derived from dataset provenance or a guide's reviewed date, never the build time. */
  readonly lastmod: string;
  /** "own": render /og/en/{key}.png; otherwise the key of the parent entry whose image is reused. */
  readonly og: "own" | string;
  readonly title: string;
  readonly description: string;
  readonly datasets: readonly string[];
  readonly facts: number;
  readonly words: number;
  readonly links: number;
}

export interface RouteManifest {
  readonly paths: readonly string[];
}

export function buildRouteManifest(router: Router): RouteManifest {
  return { paths: router.routes().map((r) => r.url) };
}
