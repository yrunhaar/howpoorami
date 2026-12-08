/** Localized UI chrome for the insights blog (labels only; posts are English until translated). */
import type { LocaleCode } from "../i18n/locales";

export interface InsightLabels {
  readonly home: string; readonly insights: string; readonly inShort: string; readonly faq: string; readonly sources: string;
  readonly related: string; readonly published: string; readonly minRead: string; readonly tryIt: string; readonly englishOnly: string;
}

export interface InsightsHubCopy { readonly title: string; readonly description: string; readonly intro: string }

export const INSIGHT_LABELS: Readonly<Record<LocaleCode, InsightLabels>> = {
  en: { home: "Home", insights: "Insights", inShort: "In short", faq: "Frequently asked questions", sources: "Sources", related: "Keep exploring", published: "Published", minRead: "min read", tryIt: "Try it with your own numbers", englishOnly: "This article is available in English." },
  es: { home: "Inicio", insights: "Análisis", inShort: "En resumen", faq: "Preguntas frecuentes", sources: "Fuentes", related: "Sigue explorando", published: "Publicado", minRead: "min de lectura", tryIt: "Pruébalo con tus propias cifras", englishOnly: "Este artículo está disponible en inglés." },
  de: { home: "Start", insights: "Analysen", inShort: "Kurz gesagt", faq: "Häufige Fragen", sources: "Quellen", related: "Weiterlesen", published: "Veröffentlicht", minRead: "Min. Lesezeit", tryIt: "Mit eigenen Zahlen ausprobieren", englishOnly: "Dieser Beitrag ist auf Englisch verfügbar." },
  fr: { home: "Accueil", insights: "Analyses", inShort: "En bref", faq: "Questions fréquentes", sources: "Sources", related: "Pour aller plus loin", published: "Publié", minRead: "min de lecture", tryIt: "Essayez avec vos propres chiffres", englishOnly: "Cet article est disponible en anglais." },
  "zh-cn": { home: "首页", insights: "洞察", inShort: "简而言之", faq: "常见问题", sources: "资料来源", related: "继续探索", published: "发布于", minRead: "分钟阅读", tryIt: "用你自己的数字试试", englishOnly: "本文目前仅提供英文版。" },
  ja: { home: "ホーム", insights: "インサイト", inShort: "要点", faq: "よくある質問", sources: "出典", related: "さらに見る", published: "公開日", minRead: "分で読めます", tryIt: "ご自身の数字で試す", englishOnly: "この記事は英語版のみです。" },
  pt: { home: "Início", insights: "Análises", inShort: "Em resumo", faq: "Perguntas frequentes", sources: "Fontes", related: "Continue explorando", published: "Publicado", minRead: "min de leitura", tryIt: "Experimente com os seus números", englishOnly: "Este artigo está disponível em inglês." },
  it: { home: "Home", insights: "Approfondimenti", inShort: "In breve", faq: "Domande frequenti", sources: "Fonti", related: "Continua a esplorare", published: "Pubblicato", minRead: "min di lettura", tryIt: "Provalo con i tuoi numeri", englishOnly: "Questo articolo è disponibile in inglese." },
};
