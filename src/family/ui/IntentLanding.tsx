import Link from "next/link";
import type { ReactNode } from "react";
import { Faq, type FaqItem } from "./Faq";
import { JsonLd } from "./JsonLd";
import { breadcrumbList, faqPage, webApplication } from "../seo/jsonld";
import { LOCALES, type LocaleCode } from "../i18n/locales";
import { localePath } from "../i18n/urls";

export interface IntentSection { readonly heading: string; readonly paragraphs: readonly string[]; readonly table?: { readonly head: readonly string[]; readonly rows: readonly (readonly string[])[] } }
export interface IntentLink { readonly href: string; readonly label: string; readonly external?: boolean }
export interface IntentLandingProps {
  readonly locale: LocaleCode;
  readonly siteUrl: string;
  /** Canonical path without locale prefix, e.g. "/how-rich-am-i". */
  readonly path: string;
  readonly brand: string;
  readonly homeLabel: string;
  readonly title: string;
  readonly description: string;
  readonly category: "FinanceApplication" | "EducationalApplication";
  /** Answer-first paragraph, built from data. */
  readonly answer: string;
  /** Calculator preset (the real tool view). */
  readonly calculator: ReactNode;
  readonly sections: readonly IntentSection[];
  readonly faqHeading: string;
  readonly faq: readonly FaqItem[];
  readonly relatedHeading: string;
  readonly related: readonly IntentLink[];
  /** Optional extra block (pull quote, source badge) rendered after the sections. */
  readonly footer?: ReactNode;
}

/** Intent landing template: a real calculator preset plus unique copy, FAQ, related links and WebApplication + FAQPage JSON-LD. */
export function IntentLanding(p: IntentLandingProps) {
  const url = `${p.siteUrl}${localePath(p.locale, p.path)}`;
  return (
    <main className="container-page bg-surface pt-10 pb-24 text-fg sm:pt-16">
      <JsonLd blocks={[
        webApplication({ name: p.title, url, description: p.description, category: p.category, inLanguage: LOCALES[p.locale].bcp47 }),
        faqPage(p.faq.map((f) => ({ q: f.question, a: f.answer }))),
        breadcrumbList([{ name: p.homeLabel, url: `${p.siteUrl}${localePath(p.locale, "/")}` }, { name: p.title, url }]),
      ]} />
      <div className="mx-auto max-w-5xl">
        <h1 className="font-display text-4xl font-semibold sm:text-5xl">{p.title}</h1>
        <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-fg/90">{p.answer}</p>
        <div className="mt-8">{p.calculator}</div>
        {p.sections.map((s) => (
          <section key={s.heading} className="mt-12 max-w-[62ch]">
            <h2 className="font-display text-2xl font-semibold">{s.heading}</h2>
            {s.paragraphs.map((t) => (<p key={t.slice(0, 40)} className="mt-3 leading-relaxed text-fg/80">{t}</p>))}
            {s.table && (
              <div className="mt-4 overflow-x-auto"><table className="w-full text-sm">
                <thead><tr>{s.table.head.map((h) => (<th key={h} scope="col" className="border-b border-hairline px-3 py-2 text-left font-medium">{h}</th>))}</tr></thead>
                <tbody>{s.table.rows.map((r) => (<tr key={r.join("|")}>{r.map((c, i) => (<td key={i} className="border-b border-hairline px-3 py-2 tabular-nums text-fg/80">{c}</td>))}</tr>))}</tbody>
              </table></div>
            )}
          </section>
        ))}
        {p.footer}
        <section className="mt-14 max-w-[62ch]"><h2 className="font-display mb-4 text-2xl font-semibold">{p.faqHeading}</h2><Faq items={p.faq} /></section>
        <section className="mt-14">
          <h2 className="font-display mb-4 text-2xl font-semibold">{p.relatedHeading}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {p.related.map((r) => (
              <li key={r.href} className="rounded-xl border border-hairline bg-surface-raised p-4">
                {r.external ? <a href={r.href} rel="noopener" className="font-medium hover:underline">{r.label}</a> : <Link href={localePath(p.locale, r.href)} className="font-medium hover:underline">{r.label}</Link>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
