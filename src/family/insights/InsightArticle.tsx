import Link from "../ui/Link";
import { JsonLd } from "../ui/JsonLd";
import { blogPosting, breadcrumbList, faqPage, type JsonLdBlock } from "../seo/jsonld";
import { InsightMarkdown } from "./markdown";
import { insightReviewed, type Insight } from "./loader";
import { LOCALES, type LocaleCode } from "../i18n/locales";
import { localePath } from "../i18n/urls";
import type { InsightLabels } from "./labels";

export interface InsightChrome { readonly siteUrl: string; readonly brand: string; readonly ogImage: string; readonly logo: string; readonly labels: InsightLabels }

export interface InsightLink { readonly href: string; readonly label: string }

/** Resolve a front-matter link into an internal path or an external URL. */
export function resolveInsightLink(link: string): { readonly href: string; readonly external: boolean } {
  return link.startsWith("/") ? { href: link, external: false } : { href: `https://${link}`, external: true };
}

export function insightJsonLd(p: Insight, chrome: InsightChrome, locale: LocaleCode): JsonLdBlock[] {
  const url = `${chrome.siteUrl}${localePath(locale, `/insights/${p.slug}`)}`;
  return [
    blogPosting({
      headline: p.title, description: p.description, url, image: `${chrome.siteUrl}${chrome.ogImage}`, datePublished: p.date, dateModified: insightReviewed(p),
      authorName: chrome.brand, publisherName: chrome.brand, publisherLogo: chrome.logo, inLanguage: LOCALES[locale].bcp47,
      citations: p.sources.map((s) => ({ title: s.text, url: s.url })),
    }),
    ...(p.faq.length >= 2 ? [faqPage(p.faq)] : []),
    breadcrumbList([
      { name: chrome.labels.home, url: `${chrome.siteUrl}${localePath(locale, "/")}` },
      { name: chrome.labels.insights, url: `${chrome.siteUrl}${localePath(locale, "/insights")}` },
      { name: p.title, url },
    ]),
  ];
}

export function InsightArticle({ post, chrome, linkLabels, locale = "en" }: { post: Insight; chrome: InsightChrome; linkLabels: Readonly<Record<string, string>>; locale?: LocaleCode }) {
  const l = chrome.labels;
  const lp = (path: string) => localePath(locale, path);
  return (
    <main className="container-page bg-surface pt-10 pb-24 text-base text-fg sm:pt-16 sm:text-[1.0625rem]">
      <JsonLd blocks={insightJsonLd(post, chrome, locale)} />
      <div className="mx-auto max-w-[62ch]">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-fg/80">
          <Link href={lp("/")} className="hover:underline">{l.home}</Link> / <Link href={lp("/insights")} className="hover:underline">{l.insights}</Link>
        </nav>
        <header>
          <h1 className="font-display text-4xl text-fg sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-sm text-fg/80">{l.published} <time dateTime={post.date}>{post.date}</time> · {post.minutes} {l.minRead}</p>
        </header>
        <article>
          <div className="mt-8 rounded-xl border border-hairline bg-surface-raised p-5" role="note">
            <p className="mb-1 text-xs uppercase tracking-widest text-[color:var(--accent)]">{l.inShort}</p>
            <p className="leading-relaxed text-fg">{post.inShort}</p>
          </div>
          <InsightMarkdown source={post.body} />
          {post.faq.length > 0 && (
            <section id="faq" className="mt-14 scroll-mt-24">
              <h2 className="font-display mb-4 text-2xl">{l.faq}</h2>
              {post.faq.map((f) => (
                <details key={f.q} className="border-b border-hairline py-3"><summary className="cursor-pointer font-medium">{f.q}</summary><p className="mt-2 leading-relaxed text-fg/80">{f.a}</p></details>
              ))}
            </section>
          )}
          <section id="sources" className="mt-14 scroll-mt-24">
            <h2 className="font-display mb-4 text-2xl">{l.sources}</h2>
            <ol className="space-y-3 text-sm">
              {post.sources.map((s, i) => (
                <li key={s.url} className="text-fg/80">[{i + 1}] <a href={s.url} rel="noopener noreferrer" target="_blank" className="text-[color:var(--accent)] underline underline-offset-2">{s.text}</a></li>
              ))}
            </ol>
          </section>
          {post.links.length > 0 && (
            <section className="mt-14">
              <h2 className="font-display mb-4 text-2xl">{l.related}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {post.links.map((raw) => {
                  const r = resolveInsightLink(raw);
                  const label = linkLabels[raw] ?? raw;
                  return (
                    <li key={raw} className="rounded-xl border border-hairline bg-surface-raised p-4">
                      {r.external ? <a href={r.href} rel="noopener" className="font-medium hover:underline">{label}</a> : <Link href={lp(r.href)} className="font-medium hover:underline">{label}</Link>}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </article>
      </div>
    </main>
  );
}
