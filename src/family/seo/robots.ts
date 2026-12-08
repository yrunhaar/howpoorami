/** robots.txt: search allowed, AI input allowed, AI training allowed (user has not objected). */
export function buildRobots(siteUrl: string): string {
  return [
    "User-agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=yes",
    "Allow: /",
    "",
    `Sitemap: ${siteUrl}/sitemap.xml`,
    "",
  ].join("\n");
}
