/** Build-time insights loader: content/insights/<slug>.md -> validated posts. A second collection next to guides. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { readingMinutes } from "../guides/loader";
import { HTTP_URL_SRC, httpUrlRe } from "../urlPattern";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export const InsightFrontMatterSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  title: z.string().min(10).max(120),
  description: z.string().min(30).max(200),
  type: z.literal("BlogPosting").default("BlogPosting"),
  dataYear: z.union([z.number(), z.string()]).optional(),
  bindings: z.string().optional(),
  /** Internal paths ("/how-rich-am-i") or bare external hosts ("howgreenami.org/insights/x"). */
  links: z.array(z.string()).default([]),
  date: isoDate.default("2026-12-08"),
  reviewed: isoDate.optional(),
  draft: z.boolean().default(false),
});

export interface InsightFaq { readonly q: string; readonly a: string }
export interface InsightSource { readonly text: string; readonly url: string }
export interface Insight extends z.infer<typeof InsightFrontMatterSchema> {
  readonly locale: string;
  /** Body without H1, FAQ and Sources sections. */
  readonly body: string;
  readonly inShort: string;
  readonly faq: readonly InsightFaq[];
  readonly sources: readonly InsightSource[];
  readonly minutes: number;
}

const section = (body: string, name: string): { rest: string; text: string } => {
  const re = new RegExp(`^## ${name}\\s*$`, "m");
  const m = re.exec(body);
  if (!m) return { rest: body, text: "" };
  const after = body.slice(m.index + m[0].length);
  const next = /^## /m.exec(after);
  const text = next ? after.slice(0, next.index) : after;
  return { rest: body.slice(0, m.index) + (next ? after.slice(next.index) : ""), text: text.trim() };
};

export function parseInsight(raw: string, locale = "en"): Insight {
  const { data, content } = matter(raw);
  const fm = InsightFrontMatterSchema.safeParse(data);
  if (!fm.success) throw new Error(`insight ${String(data.slug)}: ${fm.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
  let body = content.replace(/^\s*# .*\n/, "").trim();
  const faqS = section(body, "FAQ"); body = faqS.rest;
  const srcS = section(body, "Sources"); body = srcS.rest.trim();
  const faq = [...faqS.text.matchAll(/\*\*(.+?\?)\*\*\s+([\s\S]+?)(?=\n\s*\n\*\*|$)/g)].map((m) => ({ q: m[1].trim(), a: m[2].replace(/\s+/g, " ").trim() }));
  const sources = srcS.text.split("\n").map((l) => l.replace(/^\d+\.\s*/, "").trim()).filter(Boolean).flatMap((text) => {
    const u = httpUrlRe().exec(text);
    return u ? [{ text: text.replace(new RegExp(`,?\\s*${HTTP_URL_SRC}`), "").replace(/\s+\(accessed/, " (accessed"), url: u[0].replace(/[.,;]+$/, "") }] : [];
  });
  if (sources.length === 0) throw new Error(`insight ${fm.data.slug}: needs a Sources section with at least one https URL`);
  const inShortM = /^\*\*In short:\*\*\s*([\s\S]+?)(?=\n\s*\n)/m.exec(body);
  const inShort = inShortM ? inShortM[1].replace(/\s+/g, " ").trim() : fm.data.description;
  if (inShortM) body = body.replace(inShortM[0], "").trim();
  return { ...fm.data, locale, body, inShort, faq, sources, minutes: readingMinutes(inShort, body, faq.map((f) => f.a).join(" ")) };
}

export function loadInsights(root: string = process.cwd(), includeDrafts = process.env.GUIDES_DRAFTS === "1"): Insight[] {
  const dir = join(root, "content", "insights");
  if (!existsSync(dir)) return [];
  const all = readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
    const post = parseInsight(readFileSync(join(dir, f), "utf8"));
    if (`${post.slug}.md` !== f) throw new Error(`insight ${f}: slug "${post.slug}" must match the file name`);
    return post;
  });
  return all.filter((p) => includeDrafts || !p.draft).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export const insightReviewed = (p: Insight): string => p.reviewed ?? p.date;
