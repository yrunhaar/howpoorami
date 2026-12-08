import Link from "next/link";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import type { ReactNode } from "react";
import { JsonLd } from "../ui/JsonLd";
import { article, breadcrumbList, faqPage } from "../seo/jsonld";
import { CITE_RE } from "./references";
import { slugify, type Guide } from "./loader";

export interface GuideChrome {
  readonly siteUrl: string;
  readonly brand: string;
  readonly ogImage: string;
  readonly logo: string;
  readonly labels: {
    readonly home: string; readonly guides: string; readonly inShort: string; readonly contents: string; readonly faq: string;
    readonly sources: string; readonly related: string; readonly reviewed: string; readonly minRead: string; readonly accessed: string;
  };
}

export const GUIDE_LABELS_EN: GuideChrome["labels"] = {
  home: "Home", guides: "Guides", inShort: "In short", contents: "Contents", faq: "Frequently asked questions",
  sources: "Sources", related: "Related guides", reviewed: "Reviewed", minRead: "min read", accessed: "Accessed",
};

function Cite({ n }: { n?: number }) {
  return (
    <sup className="ml-0.5 text-xs">
      <a href={`#ref-${n}`} aria-label={`Source ${n}`} className="text-[color:var(--accent)] hover:underline">[{n}]</a>
    </sup>
  );
}

const textOf = (c: ReactNode): string => (typeof c === "string" ? c : Array.isArray(c) ? c.map(textOf).join("") : "");

const components = {
  Cite,
  h2: ({ children }: { children?: ReactNode }) => (
    <h2 id={slugify(textOf(children))} className="font-[family-name:var(--font-heading)] text-2xl mt-12 mb-3 text-text-primary scroll-mt-24">{children}</h2>
  ),
  p: ({ children }: { children?: ReactNode }) => <p className="text-text-secondary leading-relaxed my-4">{children}</p>,
  ul: ({ children }: { children?: ReactNode }) => <ul className="list-disc pl-6 my-4 space-y-2 text-text-secondary">{children}</ul>,
  ol: ({ children }: { children?: ReactNode }) => <ol className="list-decimal pl-6 my-4 space-y-2 text-text-secondary">{children}</ol>,
  strong: ({ children }: { children?: ReactNode }) => <strong className="text-text-primary font-semibold">{children}</strong>,
  a: ({ href, children }: { href?: string; children?: ReactNode }) => {
    const external = Boolean(href?.startsWith("http"));
    return <a href={href} className="text-[color:var(--accent)] underline underline-offset-2" {...(external ? { rel: "noopener noreferrer", target: "_blank" } : {})}>{children}</a>;
  },
};

/** `[[n]]` -> `<Cite n={n} />` before MDX compilation. */
export const withCiteComponents = (body: string) => body.replace(CITE_RE, (_m, n: string) => `<Cite n={${n}} />`);

export function guideJsonLd(guide: Guide, chrome: GuideChrome) {
  const url = `${chrome.siteUrl}/guides/${guide.slug}`;
  return [
    article({
      headline: guide.title, description: guide.description, url, image: `${chrome.siteUrl}${chrome.ogImage}`,
      datePublished: guide.date, dateModified: guide.reviewed, authorName: chrome.brand, publisherName: chrome.brand,
      publisherLogo: chrome.logo, inLanguage: "en", citations: guide.sources.map((s) => ({ title: s.title, url: s.url })),
    }),
    faqPage(guide.faq),
    breadcrumbList([
      { name: chrome.labels.home, url: chrome.siteUrl },
      { name: chrome.labels.guides, url: `${chrome.siteUrl}/guides` },
      { name: guide.short, url },
    ]),
  ];
}

export function GuideArticle({ guide, related, chrome }: { guide: Guide; related: readonly Guide[]; chrome: GuideChrome }) {
  const l = chrome.labels;
  return (
    <main className="bg-bg-primary text-text-primary min-h-screen pt-20 pb-16 px-4">
      <JsonLd blocks={guideJsonLd(guide, chrome)} />
      <div className="mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="text-sm text-text-secondary mb-6">
          <Link href="/" className="hover:underline">{l.home}</Link> / <Link href="/guides" className="hover:underline">{l.guides}</Link> / <span>{guide.short}</span>
        </nav>
        <header className="max-w-[62ch]">
          <p className="text-xs uppercase tracking-widest text-[color:var(--accent)] mb-2">{guide.topic}</p>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl text-text-primary">{guide.title}</h1>
          <p className="mt-4 text-sm text-text-secondary">
            {l.reviewed} <time dateTime={guide.reviewed}>{guide.reviewed}</time> · {guide.minutes} {l.minRead}
          </p>
        </header>
        <div className="mt-8 grid gap-10 lg:grid-cols-[14rem_minmax(0,62ch)]">
          <aside className="lg:sticky lg:top-24 self-start text-sm">
            <p className="font-semibold mb-2">{l.contents}</p>
            <ol className="space-y-1.5 text-text-secondary">
              {guide.toc.map((t) => (
                <li key={t.id}><a href={`#${t.id}`} className="hover:text-text-primary">{t.text}</a></li>
              ))}
              <li><a href="#faq" className="hover:text-text-primary">{l.faq}</a></li>
              <li><a href="#sources" className="hover:text-text-primary">{l.sources}</a></li>
            </ol>
          </aside>
          <article>
            <div className="rounded-xl border border-border-subtle bg-bg-card p-5" role="note">
              <p className="text-xs uppercase tracking-widest text-[color:var(--accent)] mb-1">{l.inShort}</p>
              <p className="text-text-primary leading-relaxed">{guide.inShort}</p>
            </div>
            <MDXRemote source={withCiteComponents(guide.body)} components={components} />
            <section id="faq" className="mt-14 scroll-mt-24">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl mb-4">{l.faq}</h2>
              {guide.faq.map((f) => (
                <details key={f.q} className="border-b border-border-subtle py-3">
                  <summary className="cursor-pointer font-medium">{f.q}</summary>
                  <p className="mt-2 text-text-secondary leading-relaxed">{f.a}</p>
                </details>
              ))}
            </section>
            <section id="sources" className="mt-14 scroll-mt-24">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl mb-4">{l.sources}</h2>
              <ol className="space-y-3 text-sm">
                {guide.sources.map((s, i) => (
                  <li key={s.url} id={`ref-${i + 1}`} className="text-text-secondary">
                    <span className="text-text-primary">[{i + 1}]</span>{" "}
                    <a href={s.url} rel="noopener noreferrer" target="_blank" className="text-[color:var(--accent)] underline underline-offset-2">{s.title}</a>
                    {`, ${s.publisher}. ${l.accessed} ${s.accessed}.`}
                  </li>
                ))}
              </ol>
            </section>
            {related.length > 0 && (
              <section className="mt-14">
                <h2 className="font-[family-name:var(--font-heading)] text-2xl mb-4">{l.related}</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {related.map((r) => (
                    <li key={r.slug} className="rounded-xl border border-border-subtle bg-bg-card p-4">
                      <Link href={`/guides/${r.slug}`} className="font-medium hover:underline">{r.short}</Link>
                      <p className="text-sm text-text-secondary mt-1">{r.description}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <div className="mt-14 rounded-xl border border-border-subtle bg-bg-card p-6 text-center">
              <Link href={guide.cta.href} className="font-medium text-[color:var(--accent)] hover:underline">{guide.cta.label} →</Link>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
