import Link from "../ui/Link";
import { JsonLd } from "../ui/JsonLd";
import { blog, breadcrumbList } from "../seo/jsonld";
import { LOCALES, type LocaleCode } from "../i18n/locales";
import { localePath } from "../i18n/urls";
import type { Insight } from "./loader";
import type { InsightChrome } from "./InsightArticle";

export function InsightHub({ posts, chrome, title, intro, description, locale = "en" }: { posts: readonly Insight[]; chrome: InsightChrome; title: string; intro: string; description: string; locale?: LocaleCode }) {
  const l = chrome.labels;
  const url = `${chrome.siteUrl}${localePath(locale, "/insights")}`;
  return (
    <main className="container-page bg-surface pt-10 pb-24 text-fg sm:pt-16">
      <JsonLd blocks={[
        blog({ name: title, url, description, inLanguage: LOCALES[locale].bcp47, posts: posts.map((p) => ({ title: p.title, url: `${chrome.siteUrl}${localePath(locale, `/insights/${p.slug}`)}` })) }),
        breadcrumbList([{ name: l.home, url: `${chrome.siteUrl}${localePath(locale, "/")}` }, { name: l.insights, url }]),
      ]} />
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-4xl sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-[62ch] leading-relaxed text-fg/80">{intro}</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug} className="rounded-xl border border-hairline bg-surface-raised p-5">
              <Link href={localePath(locale, `/insights/${p.slug}`)} className="font-display text-xl hover:underline">{p.title}</Link>
              <p className="mt-2 text-sm text-fg/80">{p.description}</p>
              <p className="mt-3 text-xs text-fg-muted"><time dateTime={p.date}>{p.date}</time> · {p.minutes} {l.minRead}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm"><a href={localePath(locale, "/insights/rss.xml")} className="text-[color:var(--accent)] underline underline-offset-2">RSS</a></p>
      </div>
    </main>
  );
}
