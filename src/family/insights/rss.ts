/** RSS 2.0 feed builder for the insights collection. Pure string builder. */
import type { Insight } from "./loader";
import { insightReviewed } from "./loader";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function buildInsightsRss(input: { siteUrl: string; title: string; description: string; language: string; posts: readonly Insight[] }): string {
  const items = input.posts.map((p) => {
    const url = `${input.siteUrl}/insights/${p.slug}`;
    return `<item><title>${esc(p.title)}</title><link>${esc(url)}</link><guid isPermaLink="true">${esc(url)}</guid><pubDate>${new Date(`${p.date}T00:00:00Z`).toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`;
  }).join("");
  const last = input.posts.map(insightReviewed).sort().at(-1) ?? "2026-12-08";
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(input.title)}</title><link>${esc(input.siteUrl)}/insights</link><description>${esc(input.description)}</description><language>${esc(input.language)}</language><lastBuildDate>${new Date(`${last}T00:00:00Z`).toUTCString()}</lastBuildDate><atom:link href="${esc(input.siteUrl)}/insights/rss.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>\n`;
}
