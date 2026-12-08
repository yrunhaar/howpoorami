/** English About page for howpoorami, rendered with the family AboutPage template. */
import { AboutPage, type AboutSection } from "@family/ui/AboutPage";
import { PullQuote } from "@family/ui/PullQuote";
import { HOME_COPY } from "@/lib/i18n/content/home-copy";
import { QUOTES } from "@/lib/quotes";
import { REPO_URL, SITE_OG_IMAGE, SITE_URL, publisher } from "@/site.config";

const poor = HOME_COPY.en;

const SECTIONS: readonly AboutSection[] = [
  { id: "mission", heading: "Our mission", paragraphs: [
    "Inequality shapes health, housing, opportunity and politics, yet most people have only a vague idea of where they stand or how unevenly resources are shared. Our mission is to make the distribution of income and wealth visible and understandable for everyone: students, teachers, journalists and anyone curious, whatever their own position. We want people to leave with a clearer picture, not a feeling of blame."] },
  { id: "what-we-mean-by-poor", heading: poor.poorHeading, paragraphs: poor.poor },
  { id: "what-we-believe", heading: "What we believe", paragraphs: [
    "We state our values openly so you can weigh our work. We believe everyone deserves enough to live with dignity. We believe the growing distance between the bottom and the very top is a choice societies make, not a law of nature. And we believe fortunes on the scale now seen at the very top, alongside real hardship, are unfair. These views shape which questions we ask. They never change a number: every figure on the site comes straight from the sources below, with its year."],
    extra: <PullQuote {...QUOTES.mandela} sourceLabel="Source" /> },
  { id: "who", heading: "Who is behind it", paragraphs: [
    `How Poor Am I? is published by ${publisher}. It is part of a small family of open tools that use the same methods and design: howgreenami.org (carbon footprints) and howaffordable.org (housing). The code is open source under the MIT licence and the text is licensed CC BY 4.0.`] },
  { id: "editorial-standards", heading: "Editorial standards", bullets: [
    "Every number has a source, a year and a link. If a figure is estimated or modelled, we say so.",
    "We use the most recent release of each dataset that passes our validation checks, and we show the data year next to each figure rather than implying it is today's.",
    "We prefer research-grade sources (World Inequality Database, World Bank, OECD, Eurostat) over rankings compiled for media.",
    "We explain limits plainly: survey data under-count the very top; wealth data are thinner than income data; exchange rates and purchasing-power adjustments change comparisons between countries.",
    "We do not publish percentile pages for countries where the data fail our quality checks."] },
  { id: "sources", heading: "Sources and update cadence", bullets: [
    "World Inequality Database (WID.world): income and wealth shares by percentile.",
    "World Bank Poverty and Inequality Platform: income distributions for countries WID does not cover.",
    "World Bank / ICP: purchasing-power parities. ECB reference rates: currency conversion."],
    paragraphs: ["An automated pipeline checks the sources on their own schedules, validates new data and records each change in the public changelog. The footer shows the date of the last data update."] },
  { id: "corrections", heading: "Corrections", paragraphs: [
    `If you find an error, open an issue on GitHub (${REPO_URL}/issues). We correct factual errors promptly and log every data or method correction in the changelog with its date and the pages affected. We do not silently edit numbers.`] },
  { id: "independence", heading: "Independence and money", paragraphs: [
    "The site carries no advertising and no sponsored content, and no one pays to influence what we publish. It is supported by voluntary donations. Outbound links carry no affiliate or referral parameters."] },
  { id: "privacy", heading: "Privacy", paragraphs: [
    "Everything you enter is calculated in your browser. Your income, wealth and country choices are never sent to a server, stored or shared. Shared result links contain only a rounded percentile and a country code, never your amount."] },
  { id: "cite", heading: "How to cite", paragraphs: [
    `How Poor Am I? (2026). Data from WID.world and the World Bank. ${SITE_URL}/about (accessed on the date you read it). A machine-readable citation is in CITATION.cff in the repository. Please also cite the underlying datasets, listed on the Data page.`] },
];

export default function AboutEn() {
  return (
    <AboutPage
      locale="en" siteUrl={SITE_URL} brand="How Poor Am I?" homeLabel="Home" title="About How Poor Am I?"
      description="How Poor Am I? is a free, open educational tool that shows where an income or a level of wealth sits within a country's distribution and the world's."
      inShort="How Poor Am I? is a free, open educational tool. It shows where an income or a level of wealth sits within a country's distribution and the world's, and explains what that position means."
      sections={SECTIONS} logo={`${SITE_URL}${SITE_OG_IMAGE}`} sameAs={[REPO_URL, "https://howgreenami.org", "https://howaffordable.org"]}
    />
  );
}
