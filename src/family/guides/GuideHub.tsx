import Link from "next/link";
import { JsonLd } from "../ui/JsonLd";
import { breadcrumbList } from "../seo/jsonld";
import type { Guide } from "./loader";
import type { GuideChrome } from "./GuideArticle";

export function GuideHub({ guides, chrome, title, intro }: { guides: readonly Guide[]; chrome: GuideChrome; title: string; intro: string }) {
  return (
    <main className="bg-bg-primary text-text-primary min-h-screen pt-20 pb-16 px-4">
      <JsonLd blocks={[breadcrumbList([{ name: chrome.labels.home, url: chrome.siteUrl }, { name: title, url: `${chrome.siteUrl}/guides` }])]} />
      <div className="mx-auto max-w-3xl">
        <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl">{title}</h1>
        <p className="mt-4 text-text-secondary leading-relaxed">{intro}</p>
        <ul className="mt-10 grid gap-4">
          {guides.map((g) => (
            <li key={g.slug} className="rounded-xl border border-border-subtle bg-bg-card p-5">
              <p className="text-xs uppercase tracking-widest text-[color:var(--accent)]">{g.topic}</p>
              <Link href={`/guides/${g.slug}`} className="mt-1 block font-[family-name:var(--font-heading)] text-xl hover:underline">{g.title}</Link>
              <p className="mt-2 text-sm text-text-secondary">{g.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
