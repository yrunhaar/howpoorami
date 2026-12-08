/**
 * JSON-LD builders shared by the how* sites. Pure functions returning plain
 * objects; `validateBlock` + `assertOnePerType` guard what a page emits.
 * No HowTo anywhere (Google ended HowTo rich results in 2023).
 */
import { z } from "zod";

const CTX = "https://schema.org";

export interface Crumb {
  readonly name: string;
  /** Absolute URL. */
  readonly url: string;
}

export interface JsonLdBlock {
  readonly "@context": typeof CTX;
  readonly "@type": string;
  readonly [key: string]: unknown;
}

const LICENCE_URLS: Readonly<Record<string, string>> = {
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
};

/** schema.org `license` prefers a URL; fall back to the licence text. */
export function licenceUrl(licence: string): string {
  const key = Object.keys(LICENCE_URLS).find((k) => licence.startsWith(k));
  return key ? LICENCE_URLS[key] : licence;
}

export function webSite(input: { name: string; url: string; inLanguage: string; description: string }): JsonLdBlock {
  return {
    "@context": CTX,
    "@type": "WebSite",
    name: input.name,
    url: input.url,
    description: input.description,
    inLanguage: input.inLanguage,
  };
}

export function organization(input: { name: string; url: string; logo: string; sameAs?: readonly string[] }): JsonLdBlock {
  return {
    "@context": CTX,
    "@type": "Organization",
    name: input.name,
    url: input.url,
    logo: input.logo,
    ...(input.sameAs && input.sameAs.length > 0 ? { sameAs: [...input.sameAs] } : {}),
  };
}

export function breadcrumbList(trail: readonly Crumb[]): JsonLdBlock {
  return {
    "@context": CTX,
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
  };
}

export interface DatasetInput {
  readonly name: string;
  readonly description: string;
  /** Page that describes the dataset on this site. */
  readonly url: string;
  /** Upstream landing page (isBasedOn). */
  readonly sourceUrl: string;
  readonly publisher: string;
  readonly licence: string;
  readonly citation: string;
  /** ISO date of the last refresh (provenance `updated_at`). */
  readonly dateModified: string;
  readonly temporalCoverage?: string;
  readonly spatialCoverage?: string;
  readonly inLanguage?: string;
  /** Only pass for datasets flagged redistributable. */
  readonly distribution?: readonly { readonly url: string; readonly format: string }[];
}

export function dataset(input: DatasetInput): JsonLdBlock {
  return {
    "@context": CTX,
    "@type": "Dataset",
    name: input.name,
    description: input.description,
    url: input.url,
    license: licenceUrl(input.licence),
    citation: input.citation,
    isBasedOn: input.sourceUrl,
    creator: { "@type": "Organization", name: input.publisher },
    dateModified: input.dateModified,
    ...(input.temporalCoverage ? { temporalCoverage: input.temporalCoverage } : {}),
    ...(input.spatialCoverage ? { spatialCoverage: input.spatialCoverage } : {}),
    ...(input.inLanguage ? { inLanguage: input.inLanguage } : {}),
    ...(input.distribution && input.distribution.length > 0
      ? { distribution: input.distribution.map((d) => ({ "@type": "DataDownload", contentUrl: d.url, encodingFormat: d.format })) }
      : {}),
  };
}

export function dataCatalog(input: { name: string; url: string; description: string; datasets: readonly DatasetInput[] }): JsonLdBlock {
  return {
    "@context": CTX,
    "@type": "DataCatalog",
    name: input.name,
    url: input.url,
    description: input.description,
    dataset: input.datasets.map((d) => ({ "@type": "Dataset", name: d.name, url: d.url, license: licenceUrl(d.licence) })),
  };
}

export interface ArticleInput {
  readonly headline: string;
  readonly description: string;
  readonly url: string;
  readonly image: string;
  readonly datePublished: string;
  readonly dateModified: string;
  readonly authorName: string;
  readonly publisherName: string;
  readonly publisherLogo: string;
  readonly inLanguage: string;
  readonly citations: readonly { readonly title: string; readonly url: string }[];
}

export function article(input: ArticleInput): JsonLdBlock {
  return {
    "@context": CTX,
    "@type": "Article",
    "@id": `${input.url}#article`,
    headline: input.headline,
    description: input.description,
    mainEntityOfPage: input.url,
    image: input.image,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    inLanguage: input.inLanguage,
    author: { "@type": "Organization", name: input.authorName },
    publisher: { "@type": "Organization", name: input.publisherName, logo: { "@type": "ImageObject", url: input.publisherLogo } },
    citation: input.citations.map((c) => ({ "@type": "CreativeWork", name: c.title, url: c.url })),
  };
}

export function webApplication(input: { name: string; url: string; description: string; category: "FinanceApplication" | "EducationalApplication"; inLanguage: string }): JsonLdBlock {
  return {
    "@context": CTX, "@type": "WebApplication", "@id": `${input.url}#app`, name: input.name, url: input.url, description: input.description,
    applicationCategory: input.category, operatingSystem: "Any", browserRequirements: "Requires JavaScript", inLanguage: input.inLanguage,
    isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
}

export function aboutPage(input: { name: string; url: string; description: string; inLanguage: string; organization: JsonLdBlock }): JsonLdBlock {
  const { "@context": _ctx, ...org } = input.organization;
  return {
    "@context": CTX, "@type": "AboutPage", "@id": `${input.url}#about`, name: input.name, url: input.url, description: input.description,
    inLanguage: input.inLanguage, mainEntity: org,
  };
}

export interface BlogPostingInput extends ArticleInput { readonly about?: string }

export function blogPosting(input: BlogPostingInput): JsonLdBlock {
  const { "@type": _t, "@id": _i, ...rest } = article(input);
  return { ...rest, "@type": "BlogPosting", "@id": `${input.url}#post`, ...(input.about ? { about: input.about } : {}) } as JsonLdBlock;
}

export function blog(input: { name: string; url: string; description: string; inLanguage: string; posts: readonly { readonly title: string; readonly url: string }[] }): JsonLdBlock {
  return {
    "@context": CTX, "@type": "Blog", "@id": `${input.url}#blog`, name: input.name, url: input.url, description: input.description, inLanguage: input.inLanguage,
    blogPost: input.posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: p.url })),
  };
}

/** Build only from the FAQ that is visible on the page. */
export function faqPage(qa: readonly { readonly q: string; readonly a: string }[]): JsonLdBlock {
  return {
    "@context": CTX,
    "@type": "FAQPage",
    mainEntity: qa.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
  };
}

const Base = z.object({ "@context": z.literal(CTX), "@type": z.string().min(1) }).passthrough();
const SHAPES: Readonly<Record<string, z.ZodType>> = {
  Dataset: z.object({
    name: z.string().min(1), description: z.string().min(1), license: z.string().min(1), citation: z.string().min(1),
    isBasedOn: z.string().url(), dateModified: z.string().regex(/^\d{4}-\d{2}-\d{2}/), creator: z.object({ name: z.string().min(1) }).passthrough(),
  }).passthrough(),
  Article: z.object({
    headline: z.string().min(1), datePublished: z.string().min(1), dateModified: z.string().min(1),
    citation: z.array(z.object({ url: z.string().url() }).passthrough()).min(1),
  }).passthrough(),
  FAQPage: z.object({ mainEntity: z.array(z.object({ name: z.string().min(1) }).passthrough()).min(1) }).passthrough(),
  BreadcrumbList: z.object({ itemListElement: z.array(z.object({ position: z.number(), item: z.string().url() }).passthrough()).min(1) }).passthrough(),
};

/** Throws when a block fails the base or type-specific shape; HowTo is banned. */
export function validateBlock(block: unknown): JsonLdBlock {
  const base = Base.parse(block);
  const type = base["@type"];
  if (type === "HowTo") throw new Error("HowTo JSON-LD is not allowed");
  const shape = SHAPES[type];
  if (shape) shape.parse(block);
  return block as JsonLdBlock;
}

/** At most one block per @type on a page. */
export function assertOnePerType(blocks: readonly JsonLdBlock[]): void {
  const seen = new Set<string>();
  for (const b of blocks) {
    const t = b["@type"];
    if (seen.has(t)) throw new Error(`Duplicate JSON-LD block of type ${t}`);
    seen.add(t);
  }
}

export function renderBlocks(blocks: readonly JsonLdBlock[]): string[] {
  assertOnePerType(blocks);
  return blocks.map((b) => JSON.stringify(validateBlock(b)).replace(/</g, "\\u003c"));
}
