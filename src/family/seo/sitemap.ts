/** Sitemap index and per-kind sitemaps from the page manifest. Pure string builders. */
import { LOCALE_CODES, type LocaleCode } from "../i18n/locales";
import { buildHreflangAlternates, localePath } from "../i18n/urls";
import type { ManifestEntry, PageKind } from "./manifest";

export const MAX_URLS_PER_SITEMAP = 45_000;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export interface SitemapFile {
  readonly name: string;
  readonly xml: string;
  readonly lastmod: string;
  readonly urls: number;
}

function urlBlock(siteUrl: string, e: ManifestEntry, locale: LocaleCode): string {
  const alts = buildHreflangAlternates(siteUrl, e.path, e.locales);
  const links = Object.entries(alts)
    .map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${esc(lang)}" href="${esc(href)}"/>`)
    .join("");
  return `<url><loc>${esc(siteUrl + localePath(locale, e.path))}</loc><lastmod>${e.lastmod}</lastmod>${links}</url>`;
}

/** Only indexable entries; one file per (kind, locale), split at the URL cap. */
export function buildSitemaps(siteUrl: string, entries: readonly ManifestEntry[]): readonly SitemapFile[] {
  const files: SitemapFile[] = [];
  const kinds = [...new Set(entries.map((e) => e.kind))] as PageKind[];
  for (const kind of kinds) {
    for (const locale of LOCALE_CODES) {
      const subset = entries.filter((e) => e.kind === kind && e.indexable && e.locales.includes(locale));
      for (let i = 0; i * MAX_URLS_PER_SITEMAP < subset.length; i++) {
        const chunk = subset.slice(i * MAX_URLS_PER_SITEMAP, (i + 1) * MAX_URLS_PER_SITEMAP);
        const xml =
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">` +
          chunk.map((e) => urlBlock(siteUrl, e, locale)).join("") +
          `</urlset>\n`;
        files.push({
          name: `${kind}-${locale}${i > 0 ? `-${i + 1}` : ""}.xml`,
          xml,
          lastmod: chunk.map((e) => e.lastmod).sort().at(-1) ?? "",
          urls: chunk.length,
        });
      }
    }
  }
  return files;
}

export function buildSitemapIndex(siteUrl: string, files: readonly SitemapFile[]): string {
  const items = files
    .map((f) => `<sitemap><loc>${esc(`${siteUrl}/sitemaps/${f.name}`)}</loc><lastmod>${f.lastmod}</lastmod></sitemap>`)
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${items}</sitemapindex>\n`;
}

/**
 * lastmod = max(dataset updated_at, guide reviewed date, template-version date).
 * Never the build time.
 */
export function lastmodOf(datasetUpdates: readonly string[], templateVersion: string, reviewed?: string): string {
  return [...datasetUpdates, templateVersion, ...(reviewed ? [reviewed] : [])].sort().at(-1) ?? templateVersion;
}
