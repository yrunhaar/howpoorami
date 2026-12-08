/** Build-time guide loader: content/guides/<slug>.mdx -> validated Guide objects. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { FrontMatterSchema, type GuideFrontMatter } from "./schema";
import { checkReferences } from "./references";

export interface Guide extends GuideFrontMatter {
  readonly slug: string;
  readonly body: string;
  readonly toc: readonly TocEntry[];
  readonly minutes: number;
}
export interface TocEntry { readonly id: string; readonly text: string }

export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** Table of contents from H2 headings (fenced code ignored). */
export function tocOf(body: string): TocEntry[] {
  const lines = body.replace(/```[\s\S]*?```/g, "").split("\n");
  return lines.flatMap((l) => {
    const m = /^##\s+(.+?)\s*$/.exec(l);
    return m ? [{ id: slugify(m[1]), text: m[1] }] : [];
  });
}

export function readingMinutes(...parts: readonly string[]): number {
  const words = parts.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function parseGuide(slug: string, raw: string): Guide {
  const parsed = matter(raw);
  const fm = FrontMatterSchema.safeParse(parsed.data);
  if (!fm.success) {
    throw new Error(`guide ${slug}: invalid front matter: ${fm.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
  }
  const refErrors = checkReferences(parsed.content, fm.data.sources);
  if (refErrors.length > 0) throw new Error(`guide ${slug}: ${refErrors.join("; ")}`);
  const toc = tocOf(parsed.content);
  if (toc.length < 2) throw new Error(`guide ${slug}: needs at least 2 H2 sections for the table of contents`);
  const faqText = fm.data.faq.map((f) => `${f.q} ${f.a}`).join(" ");
  return { ...fm.data, slug, body: parsed.content, toc, minutes: readingMinutes(fm.data.inShort, parsed.content, faqText) };
}

export function loadGuides(root: string = process.cwd(), includeDrafts = process.env.GUIDES_DRAFTS === "1"): Guide[] {
  const dir = join(root, "content", "guides");
  if (!existsSync(dir)) return [];
  const guides = readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => parseGuide(f.replace(/\.mdx$/, ""), readFileSync(join(dir, f), "utf8")))
    .filter((g) => includeDrafts || !g.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  const slugs = new Set(guides.map((g) => g.slug));
  for (const g of guides) {
    const missing = g.related.filter((r) => !slugs.has(r));
    if (missing.length > 0) throw new Error(`guide ${g.slug}: related guides not found: ${missing.join(", ")}`);
  }
  return guides;
}

export function relatedGuides(all: readonly Guide[], guide: Guide, max = 3): Guide[] {
  const explicit = guide.related.flatMap((s) => all.filter((g) => g.slug === s));
  const rest = all.filter((g) => g.slug !== guide.slug && !guide.related.includes(g.slug));
  return [...explicit, ...rest].slice(0, max);
}
