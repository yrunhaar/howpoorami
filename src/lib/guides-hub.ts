/** Guides hub copy per locale (kept free of component imports so build scripts can read it). */
import type { LocaleCode } from "@family/i18n/locales";

export interface GuidesHubCopy { readonly title: string; readonly description: string; readonly intro: string }

export const GUIDES_HUB: Readonly<Record<LocaleCode, GuidesHubCopy>> = {
  en: { title: "Guides", description: "Plain-language guides to how income and wealth inequality are measured, with numbered sources.", intro: "Plain-language explainers on how income and wealth are measured. Every claim cites a numbered source." },
  es: { title: "Guías", description: "Guías en lenguaje claro sobre cómo se mide la desigualdad de ingresos y riqueza, con fuentes numeradas.", intro: "Explicaciones sencillas sobre cómo se miden los ingresos y la riqueza. Cada afirmación cita una fuente numerada." },
  de: { title: "Ratgeber", description: "Verständliche Ratgeber dazu, wie Einkommens- und Vermögensungleichheit gemessen werden, mit nummerierten Quellen.", intro: "Verständliche Erklärungen dazu, wie Einkommen und Vermögen gemessen werden. Jede Aussage nennt eine nummerierte Quelle." },
  fr: { title: "Guides", description: "Des guides en langage clair sur la mesure des inégalités de revenu et de patrimoine, avec sources numérotées.", intro: "Des explications simples sur la mesure du revenu et du patrimoine. Chaque affirmation cite une source numérotée." },
  "zh-cn": { title: "指南", description: "用通俗语言讲解收入与财富不平等是如何测算的，并附编号来源。", intro: "用通俗语言讲解收入与财富是如何测算的。每一项论断都标注了编号来源。" },
  ja: { title: "ガイド", description: "所得と資産の不平等がどのように測定されるかを、番号付きの出典とともにやさしく解説します。", intro: "所得と資産の測り方をやさしく解説します。主張にはすべて番号付きの出典を示しています。" },
  pt: { title: "Guias", description: "Guias em linguagem simples sobre como se mede a desigualdade de rendimento e riqueza, com fontes numeradas.", intro: "Explicações simples sobre como se medem o rendimento e a riqueza. Cada afirmação cita uma fonte numerada." },
  it: { title: "Guide", description: "Guide in linguaggio semplice su come si misurano le disuguaglianze di reddito e ricchezza, con fonti numerate.", intro: "Spiegazioni semplici su come si misurano reddito e ricchezza. Ogni affermazione cita una fonte numerata." },
};

/** English copy, kept for build scripts that predate localisation. */
export const guidesHub = GUIDES_HUB.en;
