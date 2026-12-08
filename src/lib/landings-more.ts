/** Extended intent landings. One distinct query per page; figures are bound to the generated WID data. */
import { BIG, common, make, SISTERS, us, type Landing } from "@/lib/landings-core";
import {
  countOf, giniRanked, GLOBAL_STATS, incomeThresholdRows, medianMean, money, pct, pick, topOneRows, usd, WEALTH_YEAR, wealthThresholdRows, worldThresholds,
} from "@/lib/landing-data";

const MID = ["US", "DE", "FR", "GB", "JP", "BR", "IN"] as const;
const wt = wealthThresholdRows(["US"])[0];
const world = worldThresholds();
const it = incomeThresholdRows(["US"])[0];
const insightLinks = { href: "/insights/who-owns-what", label: "Who owns what? The top 1% and the bottom half" } as const;

export const MORE_LANDINGS: readonly Landing[] = [
  make({
    slug: "how-much-am-i-worth", mode: "wealth", preset: { country: "GB" }, title: "How much am I worth?", seoTitle: "How much am I worth? Add up your net worth and see how it ranks",
    description: `Work out your net worth in minutes, then see how it compares with the typical adult in your country. Wealth thresholds from WID data for ${WEALTH_YEAR}.`,
    answer: `What you are worth is what you own minus what you owe. In the United States the typical adult is worth ${usd(wt.p50)}, the 90th percentile starts near ${usd(wt.p90)} and the 99th near ${usd(wt.p99)} (WID, ${WEALTH_YEAR}, estimated thresholds in US dollars).`,
    sections: [
      { heading: "A five-minute net worth tally", paragraphs: [
        "List your assets: the market value of your home, cash and savings, investments, the value of any pension you can draw on, and the worth of a business or vehicle you could sell. Then list your debts: mortgage, student loans, car finance, credit cards. Assets minus debts is your net worth.",
        "Be honest about value rather than hopeful. Use what an asset would sell for today, not what you paid or what you hope for. Leave out things you could not realistically sell, such as a state pension entitlement, and do not count what your partner owns alone."] },
      { heading: "Where typical net worth sits", paragraphs: ["The table gives the estimated median, top 10% and top 1% thresholds for a few large countries. Compare your total with the median first: it tells you whether you are above or below the typical adult."],
        table: { head: ["Country", "Median", "Top 10% starts", "Top 1% starts"], rows: wealthThresholdRows(["US", "GB", "DE", "FR", "JP", "BR"]).map((r) => [r.name, usd(r.p50), usd(r.p90), usd(r.p99)]) } },
      { heading: "Why the number moves around", paragraphs: [
        "Net worth swings with house prices, share markets and exchange rates, so a single reading is a snapshot. Young adults often sit near zero because debts match assets, then rise as mortgages shrink and pensions build. A negative result is common early in life and says little about the future.",
        "Thresholds here are estimates from the shape of the published distribution, expressed in US dollars at market rates. Use them to see which range you are in, not to read a precise rank off the page."] },
    ],
    faq: [
      { question: "How do I calculate my net worth?", answer: "Add up everything you own at today's sale value and subtract everything you owe. The result is your net worth." },
      { question: "Should I include my home?", answer: "Yes, at its market value minus the outstanding mortgage. For most households it is the largest single item." },
      { question: "What if my net worth is negative?", answer: "That is normal after a recent mortgage or student loans. Enter zero or the negative value and the calculator will place you near the bottom, where many young adults start." },
      { question: "Does this send my numbers anywhere?", answer: "No. The calculation runs in your browser and nothing you type is stored or transmitted." },
      { question: "Is this financial advice?", answer: "No. It compares you with published statistics and does not assess your finances or recommend anything." },
    ],
    related: [{ href: "/net-worth-percentile", label: "Net worth percentile calculator" }, { href: "/median-net-worth", label: "Median net worth by country" }, ...common, SISTERS[0]],
  }),
  make({
    slug: "how-much-money-to-be-rich", mode: "wealth", preset: { country: "US" }, title: "How much money do I need to be rich?", seoTitle: "How much money do you need to be rich? Wealth thresholds by country",
    description: `Where the top 10%, top 1% and top 0.1% of wealth begin, country by country, with a calculator for your own position. WID data for ${WEALTH_YEAR}.`,
    answer: `There is no official line, but the data gives clear markers. In the United States an adult needs roughly ${usd(wt.p90)} to be in the top 10% by wealth, ${usd(wt.p99)} for the top 1% and ${usd(wt.p999)} for the top 0.1% (WID, ${WEALTH_YEAR}, estimated thresholds).`,
    sections: [
      { heading: "Rich is a rank, and the bar depends on the country", paragraphs: [
        "A fixed sum cannot define rich, because the same amount buys very different lives and ranks very differently in different countries. A common approach is to pick a rank, such as the top 10%, and ask what it takes to reach it. That question has an answer in every country.",
        "The table shows the estimated entry points. The gaps between the steps are the point: the distance from the top 10% to the top 1% is far larger than from the median to the top 10%."] },
      { heading: "Entry points by country", paragraphs: ["Thresholds are in US dollars at market exchange rates, so they are comparable between rows but not a statement about local purchasing power."],
        table: { head: ["Country", "Top 10%", "Top 1%", "Top 0.1%"], rows: wealthThresholdRows(["US", "GB", "DE", "FR", "JP", "BR", "IN"]).map((r) => [r.name, usd(r.p90), usd(r.p99), usd(r.p999)]) } },
      { heading: "Being rich versus feeling rich", paragraphs: [
        "Most wealth sits in homes and pensions, which you cannot spend, so a household in the top 10% on paper may feel ordinary. People also compare themselves with the people around them. Rich by rank describes a position in a distribution, not a standard of living, and not a judgement.",
        "If your question is about income instead, the income percentile calculator answers that, and the two often disagree: a high earner early in a career can have little wealth, while a retired owner can have a lot of wealth and a modest income."] },
    ],
    faq: [
      { question: "How much do you need to be rich?", answer: "It depends on the country and on what rank you call rich. The table gives the entry points for the top 10%, 1% and 0.1%." },
      { question: "Is a million dollars rich?", answer: "In many countries net wealth of a million dollars is within the top 10% or higher, but in the highest-wealth countries it is closer to the top few deciles. Check the table for your country." },
      { question: "Are these figures exact?", answer: "No. They are estimates built from the published WID distribution, with the upper tail fitted by a standard Pareto curve." },
      { question: "Why do you use US dollars?", answer: "So countries can be compared in one table. The calculator accepts local currency and converts it." },
      { question: "Does it count property?", answer: "Yes. Wealth is net: property, savings, pensions and shares minus debts." },
    ],
    related: [{ href: "/top-1-percent", label: "How much do you need to be in the top 1%?" }, { href: "/top-10-percent", label: "Top 10% income by country" }, ...common, SISTERS[0]],
  }),
  make({
    slug: "top-10-percent", mode: "income", preset: { country: "US" }, title: "Am I in the top 10%?", seoTitle: "Top 10%: what income puts you in the top 10% of earners?",
    description: "The pre-tax income that marks the top 10% of adults in each country, with a calculator for your own income. WID data in US dollars.",
    answer: `In the United States the top 10% of adults start at about ${usd(it.p90)} a year before tax, the median adult earns ${usd(it.p50)}, and the top 1% start near ${usd(it.p99)} (WID, income year 2025, US dollars at market rates).`,
    sections: [
      { heading: "What the top 10% means for income", paragraphs: [
        "The top 10% is the group above the 90th percentile: nine in ten adults earn less. It is the usual boundary between comfortable and well off in distribution research, and it is much lower than the top 1%.",
        "The threshold is the lowest income inside the group, not the average. The average income of the top 10% is higher because the highest earners pull it up."] },
      { heading: "Thresholds by country", paragraphs: ["Annual pre-tax income per adult, in US dollars at market exchange rates. Local cost of living is not adjusted."],
        table: { head: ["Country", "Median", "Top 10% starts", "Top 1% starts"], rows: incomeThresholdRows(["US", "GB", "DE", "FR", "JP", "BR", "IN", "ZA"]).map((r) => [r.name, usd(r.p50), usd(r.p90), usd(r.p99)]) } },
      { heading: "Pre-tax, individual and household", paragraphs: [
        "These figures are per adult and before tax and transfers, so they will not match a household figure after tax. A couple with two earners in the top 10% each can sit well above the household threshold from a survey. If you earn less than the threshold, your household may still be above it when the incomes are added.",
        "To compare yourself fairly, use your own income before tax, in the same year as the data, and pick the country you live in."] },
    ],
    faq: [
      { question: "What income is the top 10%?", answer: "It depends on the country. Use the calculator or the table for the pre-tax threshold in US dollars." },
      { question: "Is it before or after tax?", answer: "Before tax. WID reports pre-tax national income per adult." },
      { question: "Is it individual or household income?", answer: "Per adult. Use your own income, not your household total." },
      { question: "How is this different from the top 1%?", answer: "The top 1% is a much higher bar. See the top 1% page for the wealth and income shares at that level." },
      { question: "How current is the data?", answer: "The income year is shown beside each figure. Values are in US dollars at market exchange rates for that year." },
    ],
    related: [{ href: "/income-percentile-calculator", label: "Income percentile calculator" }, { href: "/top-1-percent", label: "How much to be in the top 1%?" }, ...common, SISTERS[0]],
  }),
  make({
    slug: "median-net-worth", mode: "wealth", preset: { country: "DE" }, title: "Median net worth by country", seoTitle: "Median net worth by country: the typical adult versus the average",
    description: `The median and mean wealth per adult in 37 countries, and why they differ. WID data for ${WEALTH_YEAR}, with a calculator for your own net worth.`,
    answer: `The median net worth is what the adult in the exact middle holds. In the United States it is ${money(medianMean(["US"])[0].median, "USD")}, while the mean is ${money(medianMean(["US"])[0].mean, "USD")}, ${(medianMean(["US"])[0].mean / medianMean(["US"])[0].median).toFixed(1)} times higher (WID, ${WEALTH_YEAR}).`,
    sections: [
      { heading: "Median and mean, side by side", paragraphs: ["The mean divides total wealth by the number of adults, so a few very large fortunes raise it. The median does not move when the richest get richer, which makes it the better guide to the typical adult."],
        table: { head: ["Country", "Median per adult", "Mean per adult", "Mean / median"], rows: medianMean(MID).map((m) => [m.name, money(m.median, m.currency), money(m.mean, m.currency), `${(m.mean / m.median).toFixed(1)}x`]) } },
      { heading: "Why the gap matters", paragraphs: [
        "A mean far above the median means wealth is concentrated: the bigger the ratio, the more the average overstates what a typical person has. If a headline says the average household holds a large sum, check whether it is the mean or the median before concluding anything about your own position.",
        "Compare the ratios across rows. Countries with a modest ratio share wealth more evenly, while a large ratio signals that the top holds most of the total."] },
      { heading: "Using the median yourself", paragraphs: [
        "Enter your net worth in the calculator for your country. If you are above the median you hold more than half of adults. Remember that ages differ: the median adult in their twenties holds much less than the median adult in their fifties, so compare with your own age group when you can."] },
    ],
    faq: [
      { question: "What is median net worth?", answer: "The amount at which half of adults hold less and half hold more." },
      { question: "Why is the mean so much higher?", answer: "Because a small group holds very large fortunes, which raise the total divided by the number of adults." },
      { question: "Is net worth per adult or per household?", answer: "Per adult. WID divides household wealth equally between the adult members." },
      { question: "Are the amounts in local currency?", answer: "The table shows each country in its own currency, so compare the ratio, not the amounts." },
      { question: "Which is the better measure?", answer: "The median for the typical person, the mean for the size of the national total." },
    ],
    related: [{ href: "/net-worth-percentile", label: "Net worth percentile calculator" }, { href: "/insights/average-vs-typical-wealth", label: "Why the average is richer than most" }, ...common, SISTERS[0]],
  }),
  make({
    slug: "wealth-inequality-by-country", mode: "wealth", preset: { country: "ZA" }, title: "Wealth inequality by country", seoTitle: "Wealth inequality by country: Gini coefficient and top 1% share ranked",
    description: `Countries ranked by wealth inequality: Gini coefficient, top 1% share and bottom half share. WID data for ${WEALTH_YEAR}, with a calculator.`,
    answer: `Wealth is unequal everywhere, but by very different amounts. Across ${countOf()} countries the top 1% hold between ${pct(topOneRows().at(-1)?.wealth.top1 ?? 0)} and ${pct(topOneRows()[0].wealth.top1)} of private wealth, and the wealth Gini ranges up to ${giniRanked(1)[0].gini.toFixed(2)} (WID, ${WEALTH_YEAR}).`,
    sections: [
      { heading: "The most unequal countries", paragraphs: ["The table ranks the ten countries with the highest wealth Gini coefficient in our data. A Gini of 0 means everyone holds the same amount and 1 means one person holds everything."],
        table: { head: ["Country", "Wealth Gini", "Top 1% share", "Bottom 50% share"], rows: giniRanked(10).map((r) => [r.name, r.gini.toFixed(2), pct(r.top1), pct(r.bottom50)]) } },
      { heading: "How to read the Gini coefficient", paragraphs: [
        "The Gini summarises the whole distribution in one number, which makes ranking easy but hides where the gap sits. Two countries can share a Gini and differ in how much the top 1% hold versus the middle. The shares in the table show the shape that the single number hides.",
        "A very high wealth Gini does not mean a country is poor. It means wealth is concentrated, whatever the level."] },
      { heading: "Caveats", paragraphs: [
        "Surveys miss the very richest households, so WID combines surveys with tax records and national accounts. Estimates for countries with little tax data rest on more assumptions. Compare countries with the same data year, and treat small differences between neighbours as noise.",
        "Wealth is also measured per adult, not per household, and it is net of debt. A country with a large mortgage market can show a lower bottom-half share than its income suggests, which says more about how housing is financed than about how people live. Use the table to see the shape of each distribution, then open a country page for its trend since 1980 and the sources behind every figure."] },
    ],
    faq: [
      { question: "Which country has the highest wealth inequality?", answer: "Rank by Gini and by top 1% share can differ. The table lists the ten highest by Gini in our data." },
      { question: "What is a wealth Gini coefficient?", answer: "A number from 0 to 1 summarising how unevenly wealth is shared. Higher means more concentrated." },
      { question: "Is wealth more unequal than income?", answer: "Yes, in every country in our data. Wealth Ginis are much higher than income Ginis." },
      { question: "Where do these numbers come from?", answer: "The World Inequality Database, with the data year shown beside each figure." },
      { question: "Can I see my own country?", answer: "Choose it in the calculator, or open its country page for the full distribution and trend." },
    ],
    related: [{ href: "/top-1-percent", label: "How much to be in the top 1%?" }, insightLinks, ...common, SISTERS[0]],
  }),
  make({
    slug: "how-rich-am-i-compared-to-the-world", mode: "wealth", preset: { world: true }, title: "How rich am I compared to the world?", seoTitle: "How rich am I compared to the world? Your global wealth rank",
    description: `See where your net worth places you among all adults on Earth. Global wealth distribution from WID, ${WEALTH_YEAR}, calculated in your browser.`,
    answer: `Global wealth is far more concentrated than wealth inside most countries: the richest 1% of adults in the world hold ${pct(GLOBAL_STATS.globalTop1WealthShare)} of all private wealth and the bottom half hold ${pct(GLOBAL_STATS.globalBottom50WealthShare)}. A global top 10% adult needs about ${usd(world.p90)} (WID, ${WEALTH_YEAR}).`,
    sections: [
      { heading: "A world of adults, ranked", paragraphs: [
        "Here every adult on Earth is lined up from least to most wealthy, regardless of country. That mixes very different price levels and currencies, so the result is a statement about holdings at market exchange rates, not about living standards.",
        "Because wealth in rich countries is large compared with the rest of the world, an adult in the middle of a rich country's distribution is often in the global top 10%."] },
      { heading: "Global thresholds", paragraphs: ["The estimated entry points for the world distribution, in US dollars:"],
        table: { head: ["Rank", "Net worth needed"], rows: [["Median adult", usd(world.p50)], ["Top 10%", usd(world.p90)], ["Top 1%", usd(world.p99)], ["Top 0.1%", usd(world.p999)]] } },
      { heading: "Why the world view surprises people", paragraphs: [
        "A global comparison shows how much of the distance between people is a distance between countries. A modest nest egg in a high-income country can rank high globally, while the same real purchasing power in a low-income country looks much larger locally.",
        "That is not an argument that anyone should feel rich or guilty. It is a reason to look at both views: how you compare with your neighbours, and how you compare with everyone."] },
    ],
    faq: [
      { question: "How rich am I compared to the world?", answer: "Enter your net worth in the calculator above, which is set to the world distribution, and read your percentile." },
      { question: "What net worth puts me in the global top 10%?", answer: `Roughly ${usd(world.p90)} in net worth, estimated from the WID global distribution.` },
      { question: "Why is global wealth so concentrated?", answer: "Wealth is concentrated within countries and the richest countries hold most of the total." },
      { question: "Are currencies converted?", answer: "Yes, at market exchange rates. They do not adjust for local prices." },
      { question: "How is this different from the country view?", answer: "The country view ranks you among your compatriots. The world view ranks you among all adults." },
    ],
    related: [{ href: "/how-rich-am-i", label: "How rich am I in my country?" }, { href: "/guides/global-top-1-percent", label: "Guide: the global top 1%" }, ...common, SISTERS[0]],
  }),
  make({
    slug: "am-i-in-the-bottom-half", mode: "income", preset: { country: "IN" }, title: "Am I in the bottom half?", seoTitle: "Am I in the bottom half? Income and wealth of the bottom 50%",
    description: "Check whether your income falls in the bottom 50% of adults, and how little of national income and wealth that half holds. WID data, calculated in your browser.",
    answer: `The bottom half of adults receive ${pct(us.income.bottom50)} of pre-tax income in the United States but hold only ${pct(us.wealth.bottom50)} of private wealth (WID). If your income is below the median, about ${usd(it.p50)} a year in the US, you are in the bottom half for income.`,
    sections: [
      { heading: "What the bottom half is", paragraphs: [
        "The bottom 50% means every adult below the median. By definition it contains half of all adults, so being in it is common and says nothing about effort or character. What changes between countries is how much of the total this half receives.",
        "For income the bottom half typically receives well under a quarter of the total, and for wealth it holds only a few per cent."] },
      { heading: "How much the bottom half receives", paragraphs: ["Shares of national income and wealth held by the bottom 50% of adults:"],
        table: { head: ["Country", "Income share", "Wealth share"], rows: pick(BIG).map((r) => [r.name, pct(r.income.bottom50), pct(r.wealth.bottom50)]) } },
      { heading: "Why the wealth share can be negative", paragraphs: [
        "Wealth is assets minus debts. In a few countries the bottom half's total debts exceed their assets, so their combined wealth share is below zero. That comes mainly from mortgages and student loans held by people with few assets, and it can coexist with a high income later in life.",
        "A low rank today is a snapshot. Age matters a great deal, and many people move up the distribution over a career."] },
    ],
    faq: [
      { question: "Am I in the bottom 50%?", answer: "If your income is below the median of your country, yes. Use the calculator for your own percentile." },
      { question: "Is the bottom half poor?", answer: "Not necessarily. It is a rank, not a poverty line. Poverty lines use fixed amounts." },
      { question: "How much do the bottom 50% own?", answer: "In the United States, about one per cent of private wealth. The table shows nine large countries." },
      { question: "Can the bottom half's wealth be negative?", answer: "Yes, where their debts exceed their assets, as in Sweden or South Africa." },
      { question: "Does age matter?", answer: "A great deal. Young adults are often in the bottom half for wealth and move up with age." },
    ],
    related: [{ href: "/am-i-middle-class", label: "Am I middle class?" }, { href: "/insights/negative-wealth", label: "Why some people own less than nothing" }, ...common, SISTERS[0]],
  }),
];
