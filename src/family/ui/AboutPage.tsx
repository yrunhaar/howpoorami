import type { ReactNode } from "react";
import { JsonLd } from "./JsonLd";
import { aboutPage, breadcrumbList, organization } from "../seo/jsonld";
import { LOCALES, type LocaleCode } from "../i18n/locales";
import { localePath } from "../i18n/urls";

export interface AboutSection {
  /** Anchor id: what-we-believe, editorial-standards, sources, corrections, privacy, cite ... */
  readonly id: string;
  readonly heading: string;
  readonly paragraphs?: readonly string[];
  readonly bullets?: readonly string[];
  /** Pre-formatted block (citation, links). */
  readonly extra?: ReactNode;
}

export interface AboutPageProps {
  readonly locale: LocaleCode;
  readonly siteUrl: string;
  readonly brand: string;
  readonly homeLabel: string;
  readonly title: string;
  readonly description: string;
  readonly inShort: string;
  readonly sections: readonly AboutSection[];
  readonly logo: string;
  readonly sameAs: readonly string[];
}

/** About template: AboutPage + Organization JSON-LD, anchored sections, one render path for every locale. */
export function AboutPage(p: AboutPageProps) {
  const url = `${p.siteUrl}${localePath(p.locale, "/about")}`;
  return (
    <main className="container-page bg-surface pt-10 pb-24 text-fg sm:pt-16">
      <JsonLd blocks={[
        aboutPage({ name: p.title, url, description: p.description, inLanguage: LOCALES[p.locale].bcp47, organization: organization({ name: p.brand, url: p.siteUrl, logo: p.logo, sameAs: p.sameAs }) }),
        breadcrumbList([{ name: p.homeLabel, url: `${p.siteUrl}${localePath(p.locale, "/")}` }, { name: p.title, url }]),
      ]} />
      <div className="mx-auto max-w-[62ch]">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">{p.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-fg/90">{p.inShort}</p>
        {p.sections.map((s) => (
          <section key={s.id} id={s.id} className="mt-12 scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold">{s.heading}</h2>
            {s.paragraphs?.map((t) => (<p key={t.slice(0, 40)} className="mt-3 leading-relaxed text-fg/80">{t}</p>))}
            {s.bullets && (<ul className="mt-3 list-disc space-y-2 pl-6 text-fg/80">{s.bullets.map((b) => (<li key={b.slice(0, 40)}>{b}</li>))}</ul>)}
            {s.extra}
          </section>
        ))}
      </div>
    </main>
  );
}
