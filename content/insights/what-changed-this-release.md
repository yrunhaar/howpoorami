---
slug: what-changed-this-release
title: "What moved in the latest WID release"
description: "Release note for 8 December 2026: nine datasets loaded as a baseline, 15,060 rows in total, with WID wealth at 2024 and WID income at 2025. No earlier release to compare against yet."
type: BlogPosting
dataYear: 2024
bindings: src/generated/changelog.json (entries[].dataset, vintage_to, kind, changes, rows), provenance.json, status.json
links: [/changelog, /about#sources, /about#corrections, /insights/who-owns-what, /insights/average-vs-typical-wealth]
---

# What moved in the latest WID release

**In short:** this is the first release recorded in our changelog, dated 8 December 2026. All nine datasets
were loaded as a baseline: 15,060 rows in total, with the World Inequality Database (WID) wealth series at
2024 and income at 2025. Because there is nothing earlier to compare with, no figure has "changed" yet. Future
release notes will list what moved.

## Why we publish a release note
Every number on this site comes from a public dataset that is refreshed from time to time. When a source
revises its estimates, a percentile, a share or a ranking can move without anything having changed in the
world. We think you should be able to see that. Each release note says what was loaded, which year it covers
and how many figures moved.

## What was loaded
| Dataset | Source | Latest period | Rows |
|---|---|---|---|
| Wealth distribution | WID | 2024 | 6,709 |
| Income distribution | WID | 2025 | 2,480 |
| Currency and PPP series | WID | 2025 | 3,440 |
| Global income distribution | World Bank | 20260922 vintage | 1,750 |
| Population | World Bank | 2025 | 217 |
| Price indices (CPI) | World Bank | 2025 | 192 |
| PPP conversion factors | World Bank | 2025 | 208 |
| Household income (Eurostat) | Eurostat | 2025 | 34 |
| Daily exchange rates | ECB reference rates via Frankfurter | 7 Dec 2026 | 30 |

*Source: our changelog and provenance files, generated 8 Dec 2026.*

For every dataset the changelog records the same six things: the date, the dataset, the vintage it came
from and moved to, the kind of change (here, "added") and the number of existing values that changed (here,
zero).

## How to read a release
**Vintage.** Each source labels its releases. WID uses the latest year covered, for example y2024 for wealth.
World Bank series carry a year. The exchange rate uses a date.

**Kind.** "Added" means a dataset appeared for the first time. Later entries should use a different label when values
are revised, together with a count of how many figures moved.

**Changes.** The count of existing rows whose value is different from the previous release. A large number does not
mean the world changed; it can mean the source revised its method.

## Why wealth lags income by a year
WID's wealth series ends in 2024 and its income series in 2025. We have not verified why; the pattern is consistent with wealth data
being compiled later than income data. Either way, a wealth figure and an income figure on the same page can
describe different years, and we label each with its own year.

## What this means for you
If you saved a result from the calculators, it was produced with this baseline. When a later release revises
your percentile, you will be able to find the reason here and in the [changelog](/changelog). If you spot a
figure that looks wrong, see our [corrections policy](/about#corrections).

## How reliable are these numbers?
This post describes the loading process, not the quality of the underlying estimates. Quality is discussed
on [who owns what](/insights/who-owns-what) and in the WID methodology.

## FAQ
**Why 15,060 rows?** It is the sum of the nine datasets in the table above.

**Will this post update?** No. Each release gets its own note, generated from the changelog.

**Who produces the underlying data?** The World Inequality Lab, the World Bank, Eurostat and the ECB. We
combine them and cite each one.

## Sources
1. World Inequality Database, https://wid.world/data/ (accessed 8 Dec 2026).
2. World Inequality Lab, *World Inequality Report 2022*, methodology, https://wir2022.wid.world/methodology/ (accessed 8 Dec 2026).
3. World Inequality Database, codes dictionary, https://wid.world/codes-dictionary/ (accessed 8 Dec 2026).
4. European Central Bank, euro foreign exchange reference rates, https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html (accessed 8 Dec 2026).
5. Eurostat, income distribution and income inequality indicators (ilc_di01), https://ec.europa.eu/eurostat/databrowser/view/ilc_di01 (accessed 8 Dec 2026).
6. World Bank, International Comparison Program, https://www.worldbank.org/en/programs/icp (accessed 8 Dec 2026).
