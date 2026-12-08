/** Intent landing pages (English). Titles and URLs follow content/keywords.md; figures are bound to the generated WID data. */
import type { IntentLink, IntentSection } from "@family/ui/IntentLanding";
import { countOf, medianMean, money, pct, pick, topOneRows, WEALTH_YEAR } from "@/lib/landing-data";

export interface Landing {
  readonly slug: string;
  readonly title: string;
  readonly seoTitle: string;
  readonly description: string;
  readonly category: "FinanceApplication" | "EducationalApplication";
  readonly updated: string;
  readonly mode: "wealth" | "income";
  /** Calculator preset: starting country (ISO2) and whether to show the world distribution. */
  readonly preset?: { readonly country?: string; readonly world?: boolean };
  readonly answer: string;
  readonly sections: readonly IntentSection[];
  readonly faq: readonly { readonly question: string; readonly answer: string }[];
  readonly related: readonly IntentLink[];
  readonly words: number;
}

export const BIG = ["US", "DE", "FR", "GB", "JP", "CN", "IN", "BR", "ZA"] as const;
const share = (iso: string) => pick([iso])[0];
export const us = share("US");
export const SISTERS: readonly IntentLink[] = [
  { href: "https://howaffordable.org", label: "Can I afford a home? howaffordable.org", external: true },
  { href: "https://howgreenami.org", label: "How green am I? howgreenami.org", external: true },
];
export const common: readonly IntentLink[] = [
  { href: "/", label: "The full calculator" },
  { href: "/guides/income-vs-wealth", label: "Guide: income vs wealth" },
  { href: "/united-states", label: "United States: distribution and data" },
  { href: "/germany", label: "Germany: distribution and data" },
  { href: "/south-africa", label: "South Africa: distribution and data" },
];
const wc = (secs: readonly IntentSection[], faq: Landing["faq"], answer: string) =>
  [answer, ...secs.flatMap((s) => s.paragraphs), ...faq.flatMap((f) => [f.question, f.answer])].join(" ").split(/\s+/).length;

export function make(l: Omit<Landing, "words" | "updated" | "category"> & { category?: Landing["category"] }): Landing {
  return { category: "EducationalApplication", updated: "2026-12-08", ...l, words: wc(l.sections, l.faq, l.answer) };
}

export const wealthTable = (codes: readonly string[]) => ({
  head: ["Country", "Top 1%", "Top 10%", "Bottom 50%"],
  rows: pick(codes).map((r) => [r.name, pct(r.wealth.top1), pct(r.wealth.top10), pct(r.wealth.bottom50)]),
});

export const CORE_LANDINGS: readonly Landing[] = [
  make({
    slug: "how-rich-am-i", mode: "wealth", title: "How rich am I?", seoTitle: "How rich am I? Your wealth compared with adults in your country",
    description: `Enter what you own and see which share of adults in your country, and in the world, hold less. WID data for ${WEALTH_YEAR}, calculated in your browser.`,
    answer: `Being rich is a position, not a feeling: you are richer than a given share of adults if you own more than they do. In the United States the richest 10% of adults hold ${pct(us.wealth.top10)} of private wealth and the richest 1% hold ${pct(us.wealth.top1)} (WID, ${WEALTH_YEAR}). Enter your net wealth above to see where you fall.`,
    sections: [
      { heading: "What rich means in the data", paragraphs: [
        "Researchers do not define rich by a single amount. They line up every adult from the least wealthy to the most wealthy and ask where you sit. The top 10% is a common marker of being well off, and the top 1% marks the very wealthy. Both thresholds differ widely between countries, because wealth levels, prices and housing markets differ.",
        "Wealth here means net wealth: what you own, such as a home, savings, pensions and shares, minus what you owe. Someone with a valuable home and a large mortgage can have little net wealth, while someone with modest savings and no debt can rank higher than expected. That is why a feeling of being comfortable and a position in the distribution often disagree."] },
      { heading: "How the top compares across countries", paragraphs: [
        `The table shows how much of all private wealth the richest and poorest groups hold in nine large countries, for ${WEALTH_YEAR}. In every country the top 10% hold the largest share, but the size of that share varies a great deal.`], table: wealthTable(BIG) },
      { heading: "Why you may not feel rich", paragraphs: [
        "Most people compare themselves with neighbours, colleagues and friends, not with the whole country. Many people in the top 10% describe themselves as middle class, because the people they see every day are similar. The distribution shows a wider picture, and the very top is further away than most of us imagine.",
        "One limit to keep in mind: household surveys tend to miss the very richest households, so WID combines surveys with tax records and national accounts. Its estimates are among the most careful available, but they remain estimates. For how your wealth compares by income instead, see the income percentile calculator."] },
    ],
    faq: [
      { question: "Am I rich?", answer: "That depends on your net wealth and your country. Enter it in the calculator: if you are in the top 10% of adults you are well off by comparison, and in the top 1% you are very wealthy." },
      { question: "What counts as rich in my country?", answer: "There is no official line. We show the share of adults who hold less than you, and the shares of all wealth held by the top 10% and the top 1%, so you can judge for yourself." },
      { question: "How rich am I compared with the world?", answer: "Choose the world view in the calculator. Global wealth is far more concentrated than wealth inside most single countries, so a position that looks ordinary at home can rank high globally." },
      { question: "Is income or wealth the better measure?", answer: "They answer different questions. Income is what you receive in a year, wealth is what you hold. Wealth is much more unequally shared than income." },
      { question: "Why do I not feel rich?", answer: "People usually compare themselves with those around them, and wealth is mostly tied up in homes and pensions rather than cash. Feeling and position are different things." },
      { question: "How accurate is this?", answer: "It is an estimate from World Inequality Database data for the year shown, not financial advice. Your own result is calculated in your browser and is never sent anywhere." },
    ],
    related: [{ href: "/net-worth-percentile", label: "Net worth percentile calculator" }, { href: "/top-1-percent", label: "How much to be in the top 1%?" }, ...common, SISTERS[0]],
  }),
  make({
    slug: "net-worth-percentile", mode: "wealth", preset: { country: "GB" }, title: "Net worth percentile calculator", seoTitle: "Net worth percentile calculator: where does your net worth rank?",
    description: `Find the percentile of your net worth among adults in your country. Median versus mean wealth and a percentile ladder, from WID data for ${WEALTH_YEAR}.`,
    answer: `Your net worth percentile is the share of adults who own less than you. In the United States the typical adult has ${money(medianMean(["US"])[0].median, "USD")} while the average is ${money(medianMean(["US"])[0].mean, "USD")} (WID, ${WEALTH_YEAR}), so comparing yourself with the average would put almost everyone below it.`,
    sections: [
      { heading: "How to add up your net worth", paragraphs: [
        "Add what you own: the value of your home, savings and investments, pension pots you can access later, and the value of a business. Then subtract what you owe: mortgages, loans, credit cards and student debt. The result is your net worth, and it can be negative if debts exceed assets.",
        "Use today's estimated value for each item, and count only what is yours. WID measures wealth per adult, so for a couple that owns everything jointly, split the total in two before entering it."] },
      { heading: "Median versus mean: why the average misleads", paragraphs: [
        "The median is the amount that half of adults are below and half above. The mean divides total wealth by the number of adults. Because a small group holds very large fortunes, the mean sits far above the median. For ranking yourself, the median and the percentile are the honest comparison."],
        table: { head: ["Country", "Median per adult", "Mean per adult"], rows: medianMean(["US", "DE", "FR", "GB", "JP", "BR"]).map((m) => [m.name, money(m.median, m.currency), money(m.mean, m.currency)]) } },
      { heading: "Reading the percentile ladder", paragraphs: [
        "Moving up the ladder is not even. In most countries the gap between the 10th and 50th percentile is a matter of tens of thousands, while the gap between the 90th and 99th is far larger. Percentiles describe rank, not distance, so check the shares as well: the bottom half of adults together hold only a few per cent of wealth in most places."] },
    ],
    faq: [
      { question: "What is net worth?", answer: "Everything you own minus everything you owe. It can be negative." },
      { question: "What is a good net worth for my age?", answer: "Net worth normally rises with age, peaking around retirement. Compare yourself with the typical adult first, then see our guide on how wealth is measured for age effects." },
      { question: "Does my home count?", answer: "Yes. For most households the home is the largest asset, net of the mortgage." },
      { question: "Do pensions count?", answer: "Private pension funds count. State pension entitlements do not in WID's wealth measure." },
      { question: "Can net worth be negative?", answer: "Yes. If debts exceed assets, net worth is below zero. Some countries, such as South Africa, even have a negative combined wealth share for the bottom half." },
      { question: "Is this per adult or per household?", answer: "WID measures wealth per adult, splitting household wealth equally between adult members." },
    ],
    related: [{ href: "/how-rich-am-i", label: "How rich am I?" }, { href: "/insights/average-vs-typical-wealth", label: "Why the average is richer than most" }, ...common, SISTERS[0]],
  }),
  make({
    slug: "income-percentile-calculator", mode: "income", preset: { country: "US" }, title: "Income percentile calculator", seoTitle: "Income percentile calculator: where does your income rank?",
    description: "See which percentile your income puts you in, in your country and the world. Pre-tax income shares from WID, calculated in your browser.",
    answer: `Your income percentile is the share of adults who earn less than you. In the United States the top 10% receive ${pct(us.income.top10)} of all pre-tax income and the bottom half receive ${pct(us.income.bottom50)} (WID, income year 2025).`,
    sections: [
      { heading: "How income percentiles work", paragraphs: [
        "Line up every adult by income from lowest to highest. Your percentile is the point on that line. If you are at the 70th percentile, 70% of adults earn less than you and 30% earn more. WID publishes pre-tax national income by percentile, which includes wages, self-employment and capital income, before taxes and transfers.",
        "Pre-tax and disposable (after-tax) income give different answers, because taxes and benefits narrow the gap. We state which one each figure uses, and show the data year beside every number."] },
      { heading: "Top, middle and bottom shares", paragraphs: [
        "A second way to see the same data is by group: what share of total income goes to the top 10%, the middle 40% and the bottom 50%. It shows how far the top has pulled away, which a single percentile cannot."],
        table: { head: ["Country", "Top 10%", "Middle 40%", "Bottom 50%"], rows: pick(BIG).map((r) => [r.name, pct(r.income.top10), pct(r.income.middle40), pct(r.income.bottom50)]) } },
      { heading: "Why results differ from other calculators", paragraphs: [
        "Other calculators may use household income, after-tax income, a different year, or a survey that misses the top. Ours uses WID per-adult income, uprated to the latest year, and links the source. If two tools disagree, compare the definitions first: individual or household, gross or net, and which year."] },
    ],
    faq: [
      { question: "Pre-tax or after-tax?", answer: "The percentiles use pre-tax national income from WID. Disposable income is shown on country pages where a source exists." },
      { question: "Individual or household?", answer: "WID income is per adult. Enter your own income, not the household total." },
      { question: "What income is the top 10% in my country?", answer: "It differs by country and year. Select your country in the calculator, or open its country page for the threshold." },
      { question: "Why does my percentile differ from other calculators?", answer: "Different definitions and data years. See the section above for what to compare." },
      { question: "Does it adjust for cost of living?", answer: "Country results use local currency. Cross-country comparisons use purchasing power parity from the World Bank; our PPP guide explains how." },
    ],
    related: [{ href: "/am-i-middle-class", label: "Am I middle class?" }, { href: "/guides/pre-tax-vs-disposable-income", label: "Guide: pre-tax vs disposable income" }, { href: "/guides/ppp-explained", label: "Guide: PPP explained" }, ...common, SISTERS[0]],
  }),
  make({
    slug: "am-i-middle-class", mode: "income", preset: { country: "GB" }, title: "Am I middle class?", seoTitle: "Am I middle class? Where the middle 40% actually sits",
    description: "Check whether your income falls in the lower, middle or upper band, using the middle 40% definition. Shares of income and wealth from WID.",
    answer: `A common statistical definition of middle class is the middle 40% of adults: above the bottom half, below the top 10%. In the United States that group receives ${pct(us.income.middle40)} of income but holds ${pct(us.wealth.middle40)} of wealth (WID, ${WEALTH_YEAR}).`,
    sections: [
      { heading: "Two ways to define the middle", paragraphs: [
        "Researchers use two main definitions. One takes the middle 40% of the distribution, between the 50th and 90th percentiles. The other, used by the OECD, counts households with 75% to 200% of the median income. Neither is a judgement about lifestyle or status, only a position.",
        "Many people in the top 10% describe themselves as middle class, because they compare themselves with people near them. The calculator shows which band you actually fall in."] },
      { heading: "The middle in income and in wealth", paragraphs: [
        "The middle 40% usually receive a comfortable share of income but a smaller share of wealth, because wealth accumulates at the top. The table puts the two side by side."],
        table: { head: ["Country", "Middle 40%: income", "Middle 40%: wealth"], rows: pick(BIG).map((r) => [r.name, pct(r.income.middle40), pct(r.wealth.middle40)]) } },
      { heading: "Is the middle class shrinking?", paragraphs: [
        "In many countries the middle has held a shrinking share of national income and wealth since the 1980s, while the top has gained. That is a statement about shares, not about whether people in the middle are worse off in absolute terms. Both can be true at once."] },
    ],
    faq: [
      { question: "What is middle class?", answer: "There is no single definition. We use the middle 40% of adults by income, and mention the OECD range of 75% to 200% of median income." },
      { question: "What is a middle-class income in my country?", answer: "It depends on the country. Choose it in the calculator to see the band between the 50th and 90th percentiles." },
      { question: "Why do so many people think they are middle class?", answer: "People compare themselves with their peers, and few see the whole distribution." },
      { question: "Is the middle class shrinking?", answer: "Its share of income and wealth has shrunk in many countries since the 1980s. See the trend on country pages." },
      { question: "Does household size matter?", answer: "Yes. WID measures per adult. A household with several earners or dependants needs a different comparison." },
    ],
    related: [{ href: "/income-percentile-calculator", label: "Income percentile calculator" }, { href: "/how-rich-am-i", label: "How rich am I?" }, ...common, SISTERS[0]],
  }),
  make({
    slug: "top-1-percent", mode: "wealth", preset: { country: "DE" }, title: "How much do you need to be in the top 1%?", seoTitle: "Top 1%: how much wealth and income puts you in the top 1%?",
    description: `Where the top 1% starts and how much of all wealth they hold, country by country. WID data for ${WEALTH_YEAR}, with a calculator for your own position.`,
    answer: `The top 1% of adults hold ${pct(us.wealth.top1)} of private wealth in the United States, and across ${countOf()} countries in our data they hold between ${pct(topOneRows().at(-1)?.wealth.top1 ?? 0)} and ${pct(topOneRows()[0].wealth.top1)} (WID, ${WEALTH_YEAR}).`,
    sections: [
      { heading: "Top 1% by country", paragraphs: [
        `The table lists the ten countries where the richest 1% hold the largest share of wealth, with the share of income for comparison. Wealth is nearly always more concentrated than income.`],
        table: { head: ["Country", "Wealth: top 1%", "Income: top 1%"], rows: topOneRows().slice(0, 10).map((r) => [r.name, pct(r.wealth.top1), pct(r.income.top1)]) } },
      { heading: "Income or wealth top 1%?", paragraphs: [
        "Being in the top 1% of income and in the top 1% of wealth are different things. A high earner may own little yet, and a retired person may hold large wealth on a modest income. Use the calculator for both and compare.",
        "Thresholds also depend on the country, the year and the definition, so we show shares from a single source (WID) and avoid single worldwide dollar figures that would hide those differences."] },
      { heading: "Has the share grown?", paragraphs: [
        "In many countries the top 1%'s wealth share rose from the 1980s. Researchers connect that to tax, labour and asset-price policy. Country pages show the trend since 1980 with the source and year for every figure. Survey data miss the very top, so true shares may be higher.",
        "How you use this page matters too. The shares answer \"how much is held at the top\", while the calculator answers \"where am I\". Put your own figure into the calculator above for your country, then compare it with the table: the distance between your position and the top 1% is often larger than people expect, and it is the gap, not the rank, that the research focuses on."] },
    ],
    faq: [
      { question: "How much do I need to be in the top 1% in my country?", answer: "It depends on the country. The calculator estimates your position; country pages show shares held." },
      { question: "What is the global top 1%?", answer: "Choose the world view in the calculator. The global top 1% is far higher than the national top 1% in most poorer countries." },
      { question: "Income or wealth top 1%?", answer: "They differ. This page shows both shares for each country." },
      { question: "How much do the top 1% own?", answer: `Between ${pct(topOneRows().at(-1)?.wealth.top1 ?? 0)} and ${pct(topOneRows()[0].wealth.top1)} of private wealth across the countries in our data (WID, ${WEALTH_YEAR}).` },
      { question: "Has the top 1% share grown?", answer: "In many countries yes, since the 1980s. See each country page for the series." },
    ],
    related: [{ href: "/how-rich-am-i", label: "How rich am I?" }, { href: "/insights/who-owns-what", label: "Who owns what? The top 1% and the bottom half" }, ...common, SISTERS[0]],
  }),
];
