import Link from "../ui/Link";
import { JsonLd } from "../ui/JsonLd";
import { breadcrumbList } from "../seo/jsonld";
import type { Guide } from "./loader";
import type { GuideChrome } from "./GuideArticle";
import { localePath } from "../i18n/urls";
import type { LocaleCode } from "../i18n/locales";

export function GuideHub({ guides, chrome, title, intro, locale = "en" }: { guides: readonly Guide[]; chrome: GuideChrome; title: string; intro: string; locale?: LocaleCode }) {
  return (
    <main className="container-page bg-surface text-fg pt-10 sm:pt-16 pb-24 text-base sm:text-[1.0625rem]">
      <JsonLd blocks={[breadcrumbList([{ name: chrome.labels.home, url: `${chrome.siteUrl}${localePath(locale, "/")}` }, { name: title, url: `${chrome.siteUrl}${localePath(locale, "/guides")}` }])]} />
      <div className="max-w-3xl">
        <h1 className="font-display text-4xl sm:text-5xl">{title}</h1>
        <p className="mt-4 text-fg/80 leading-relaxed">{intro}</p>
        <ul className="mt-10 grid gap-4">
          {guides.map((g) => (
            <li key={g.slug} className="rounded-xl border border-hairline bg-surface-raised p-5">
              <p className="text-xs uppercase tracking-widest text-[color:var(--accent)]">{g.topic}</p>
              <Link href={localePath(locale, `/guides/${g.slug}`)} className="mt-1 block font-display text-xl hover:underline">{g.title}</Link>
              <p className="mt-2 text-sm text-fg/80">{g.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
