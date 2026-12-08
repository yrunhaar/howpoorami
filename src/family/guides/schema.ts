/** Guide front matter: validated at build time; any error fails the build. */
import { z } from "zod";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "expected YYYY-MM-DD");
const httpsUrl = z.string().url().refine((u) => u.startsWith("https://"), "sources must be https");

export const SourceSchema = z.object({
  title: z.string().min(3),
  publisher: z.string().min(2),
  url: httpsUrl,
  accessed: isoDate,
});
export type GuideSource = z.infer<typeof SourceSchema>;

export const FrontMatterSchema = z.object({
  title: z.string().min(10).max(110),
  seoTitle: z.string().min(10).max(65),
  description: z.string().min(70).max(160),
  /** Breadcrumb and card label. */
  short: z.string().min(3).max(40),
  topic: z.string().min(3),
  /** Answer-first summary shown in the "In short" callout. Plain text. */
  inShort: z.string().min(40).max(400),
  date: isoDate,
  /** Last review date; becomes dateModified and the sitemap lastmod. */
  reviewed: isoDate,
  draft: z.boolean().default(false),
  related: z.array(z.string()).default([]),
  faq: z.array(z.object({ q: z.string().min(5), a: z.string().min(20) })).min(2),
  sources: z.array(SourceSchema).min(1),
  cta: z.object({ label: z.string().min(3), href: z.string().startsWith("/") }),
});
export type GuideFrontMatter = z.infer<typeof FrontMatterSchema>;
