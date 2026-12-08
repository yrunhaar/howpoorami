import Link from "next/link";
import { JsonLd } from "../ui/JsonLd";
import { breadcrumbList } from "../seo/jsonld";
import type { Guide } from "./loader";
import type { GuideChrome } from "./GuideArticle";

export function GuideHub({ guides, chrome, title, intro }: { guides: readonly Guide[]; chrome: GuideChrome; title: string; intro: string }) {
  return (
    <main className="bg-surface text-fg pt-10 sm:pt-16 pb-24 px-4">
      <JsonLd blocks={[breadcrumbList([{ name: chrome.labels.home, url: chrome.siteUrl }, { name: title, url: `${chrome.siteUrl}/guides` }])]} />
      <div className="mx-auto max-w-3xl">
        <h1 className="font-[family-name:var(--family-display)] text-4xl sm:text-5xl">{title}</h1>
        <p className="mt-4 text-fg/80 leading-relaxed">{intro}</p>
        <ul className="mt-10 grid gap-4">
          {guides.map((g) => (
            <li key={g.slug} className="rounded-xl border border-hairline bg-surface-raised p-5">
              <p className="text-xs uppercase tracking-widest text-[color:var(--accent)]">{g.topic}</p>
              <Link href={`/guides/${g.slug}`} className="mt-1 block font-[family-name:var(--family-display)] text-xl hover:underline">{g.title}</Link>
              <p className="mt-2 text-sm text-fg/80">{g.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
