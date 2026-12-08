/** Build-time guide loader: content/guides/<slug>.mdx -> validated Guide objects. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { FrontMatterSchema, type GuideFrontMatter } from "./schema";
import { checkReferences } from "./references";

export interface Guide extends GuideFrontMatter {
  readonly slug: string;
  readonly locale: string;
  readonly body: string;
  readonly toc: readonly TocEntry[];
  readonly minutes: number;
}
export interface TocEntry { readonly id: string; readonly text: string }

export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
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

/**
 * Parse one guide. A translation (`content/guides/<locale>/<slug>.mdx`) passes the English
 * guide as `base`: its front matter overrides the translated fields, while sources, dates
 * and related guides are inherited, so URLs and citations can never drift between locales.
 */
export function parseGuide(slug: string, raw: string, base?: Guide, locale = "en"): Guide {
  const parsed = matter(raw);
  const inherited = base ? { ...base, slug: undefined, locale: undefined, body: undefined, toc: undefined, minutes: undefined } : {};
  const fm = FrontMatterSchema.safeParse({ ...inherited, ...parsed.data });
  if (!fm.success) {
    throw new Error(`guide ${slug}: invalid front matter: ${fm.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
  }
  const refErrors = checkReferences(parsed.content, fm.data.sources);
  if (refErrors.length > 0) throw new Error(`guide ${slug}: ${refErrors.join("; ")}`);
  const toc = tocOf(parsed.content);
  if (base && toc.length !== base.toc.length) throw new Error(`guide ${locale}/${slug}: ${toc.length} sections, English has ${base.toc.length}`);
  if (toc.length < 2) throw new Error(`guide ${slug}: needs at least 2 H2 sections for the table of contents`);
  const faqText = fm.data.faq.map((f) => `${f.q} ${f.a}`).join(" ");
  return { ...fm.data, slug, locale, body: parsed.content, toc, minutes: readingMinutes(fm.data.inShort, parsed.content, faqText) };
}

function readDir(dir: string, ctx: (slug: string, raw: string) => Guide): Guide[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith(".mdx")).map((f) => ctx(f.replace(/\.mdx$/, ""), readFileSync(join(dir, f), "utf8")));
}

/** Guides for one locale (English by default). Translations without an English original are an error. */
export function loadGuides(root: string = process.cwd(), includeDrafts = process.env.GUIDES_DRAFTS === "1", locale = "en"): Guide[] {
  const english = readDir(join(root, "content", "guides"), (slug, raw) => parseGuide(slug, raw));
  const all = locale === "en" ? english : readDir(join(root, "content", "guides", locale), (slug, raw) => {
    const base = english.find((g) => g.slug === slug);
    if (!base) throw new Error(`guide ${locale}/${slug}: no English original`);
    return parseGuide(slug, raw, base, locale);
  });
  const guides = all
    .filter((g) => includeDrafts || !g.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  const slugs = new Set(english.map((g) => g.slug));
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
