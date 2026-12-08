import type { ComedicLines } from "./types";

/** Data-bound context lines (one factual sentence plus one of perspective). Placeholders: {country}, {above}, {below}. */
export const en: ComedicLines = {
  percentileTiers: [
    { min: 0, max: 10, lines: ["You hold less wealth than {above}% of adults in {country}. Low wealth is common here, and says more about how wealth is shared than about you."] },
    { min: 10, max: 40, lines: ["More adults in {country} hold more than you than hold less ({above}% have more). The bottom half of adults together hold only a small slice of all wealth."] },
    { min: 40, max: 60, lines: ["You are near the middle: about {above}% of adults in {country} have more than you and {below}% have less. Half of adults sit on each side of the typical position."] },
    { min: 60, max: 90, lines: ["You hold more than {below}% of adults in {country}. Many people in this group describe themselves as middle class; here is where the middle actually sits."] },
    { min: 90, max: 99, lines: ["You are in the top 10% of adults in {country}. That group holds most of the country's wealth, and is still far from the top 1%."] },
    { min: 99, max: 101, lines: ["You are in the top 1% of adults in {country}. Together this group holds a very large share of the country's private wealth."] },
  ],
};
