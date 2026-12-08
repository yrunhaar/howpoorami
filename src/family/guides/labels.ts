/** Localized UI chrome for guides (labels only; guide text lives in content/guides). */
import type { LocaleCode } from "../i18n/locales";

export interface GuideLabels {
  readonly home: string; readonly guides: string; readonly inShort: string; readonly contents: string; readonly faq: string;
  readonly sources: string; readonly related: string; readonly reviewed: string; readonly minRead: string; readonly accessed: string;
  /** Heading above the list of guides on a country page. */
  readonly countryGuides: string;
}

export interface GuidesHubCopy { readonly title: string; readonly description: string; readonly intro: string }

export const GUIDE_LABELS: Readonly<Record<LocaleCode, GuideLabels>> = {
  en: { home: "Home", guides: "Guides", inShort: "In short", contents: "Contents", faq: "Frequently asked questions", sources: "Sources", related: "Related guides", reviewed: "Reviewed", minRead: "min read", accessed: "Accessed", countryGuides: "Guides" },
  es: { home: "Inicio", guides: "Guías", inShort: "En resumen", contents: "Contenido", faq: "Preguntas frecuentes", sources: "Fuentes", related: "Guías relacionadas", reviewed: "Revisado", minRead: "min de lectura", accessed: "Consultado", countryGuides: "Guías" },
  de: { home: "Startseite", guides: "Ratgeber", inShort: "Kurz gesagt", contents: "Inhalt", faq: "Häufige Fragen", sources: "Quellen", related: "Verwandte Ratgeber", reviewed: "Geprüft", minRead: "Min. Lesezeit", accessed: "Abgerufen", countryGuides: "Ratgeber" },
  fr: { home: "Accueil", guides: "Guides", inShort: "En bref", contents: "Sommaire", faq: "Questions fréquentes", sources: "Sources", related: "Guides associés", reviewed: "Vérifié", minRead: "min de lecture", accessed: "Consulté", countryGuides: "Guides" },
  "zh-cn": { home: "首页", guides: "指南", inShort: "要点", contents: "目录", faq: "常见问题", sources: "来源", related: "相关指南", reviewed: "审核于", minRead: "分钟阅读", accessed: "访问于", countryGuides: "指南" },
  ja: { home: "ホーム", guides: "ガイド", inShort: "要点", contents: "目次", faq: "よくある質問", sources: "出典", related: "関連ガイド", reviewed: "確認日", minRead: "分で読めます", accessed: "閲覧日", countryGuides: "ガイド" },
  pt: { home: "Início", guides: "Guias", inShort: "Em resumo", contents: "Conteúdo", faq: "Perguntas frequentes", sources: "Fontes", related: "Guias relacionados", reviewed: "Revisado", minRead: "min de leitura", accessed: "Consultado", countryGuides: "Guias" },
  it: { home: "Home", guides: "Guide", inShort: "In breve", contents: "Indice", faq: "Domande frequenti", sources: "Fonti", related: "Guide correlate", reviewed: "Verificato", minRead: "min di lettura", accessed: "Consultato", countryGuides: "Guide" },
};
