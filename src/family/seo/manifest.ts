/** Route manifest: the one list of public paths, derived from the router. */
import type { Router } from "../i18n/routes";

export interface RouteManifest {
  readonly paths: readonly string[];
}

export function buildRouteManifest(router: Router): RouteManifest {
  return { paths: router.routes().map((r) => r.url) };
}
