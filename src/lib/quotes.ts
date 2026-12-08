/** Verified pull quotes (PASS in the quote-proof run, 2026-12-08). Texts are verbatim and stay in their original language. */
import type { PullQuoteProps } from "@family/ui/PullQuote";

export const QUOTES = {
  udhr: { text: "All human beings are born free and equal in dignity and rights.", attribution: "Universal Declaration of Human Rights, Article 1, United Nations", year: 1948, sourceUrl: "https://www.un.org/en/about-us/universal-declaration-of-human-rights" },
  wir2022: { text: "Inequality is a political choice, not an inevitability", attribution: "World Inequality Report 2022, World Inequality Lab", year: 2022, sourceUrl: "https://wir2022.wid.world/executive-summary/" },
  mandela: { text: "…overcoming poverty is not a gesture of charity. It is an act of justice.", attribution: "Nelson Mandela, Trafalgar Square, London (BBC transcript)", year: 2005, sourceUrl: "http://news.bbc.co.uk/2/hi/uk_news/politics/4232603.stm" },
  guterres: { text: "Inequality defines our time.", attribution: "António Guterres, UN Secretary-General, Nelson Mandela Annual Lecture", year: 2020, sourceUrl: "https://www.un.org/en/coronavirus/tackling-inequality-new-social-contract-new-era" },
  sdg10: { text: "Reduce inequality within and among countries", attribution: "UN Sustainable Development Goal 10", year: 2015, sourceUrl: "https://sdgs.un.org/goals/goal10" },
} as const satisfies Record<string, PullQuoteProps>;
