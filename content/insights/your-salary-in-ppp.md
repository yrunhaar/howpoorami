---
slug: your-salary-in-ppp
title: "The same salary in 36 countries, adjusted for prices"
description: "A euro salary buys about 28% more in Germany than market exchange rates suggest, and a rupee salary in India about 4.7 times more. How purchasing power parity changes the comparison."
type: BlogPosting
dataYear: 2025
bindings: src/generated/ppp-factors.json (factors), exchange-rates.json (rates, date 2026-12-07), country-metadata.json (currency)
links: [/how-rich-am-i, /compare-countries, /guides/ppp-explained, /india, /germany, /switzerland, /united-states]
---

# The same salary in 36 countries, adjusted for prices

**In short:** converting a salary at the market exchange rate ignores what money buys at home. Adjusting for
purchasing power parity (PPP) raises the value of an Indian salary by about 4.7 times, a South African one
by 2.2 times and a German one by 1.28 times. A Swiss salary goes the other way: it is worth about 20% less
once local prices are counted.

## Two ways to convert a salary
The **market exchange rate** tells you how many dollars a currency fetches today. It is what a traveller or an
importer pays. It says little about what a salary buys at home, because haircuts, rent, bus fares and
restaurant meals are cheaper in some places than others.

**Purchasing power parity** answers a different question: how many units of local currency buy the same basket
of goods and services that one US dollar buys in the United States. The World Bank's International Comparison
Program (ICP) collects prices across countries to estimate these factors. Dividing a local salary by the
PPP factor gives "international dollars", a unit that is meant to buy about the same everywhere.

## A worked example
Take a gross salary of 50,000 euros in Germany. At the ECB reference rate of 0.920 euros per dollar on
7 December 2026, it converts to about $54,300. The World Bank's private-consumption PPP factor for Germany is
0.719 euros per international dollar, so the same salary is worth about 69,600 international dollars. The
difference, a factor of 1.28, says that prices for everyday goods and services in Germany are lower than the
exchange rate suggests, compared with the United States.

The reverse happens in Switzerland. A salary of 100,000 Swiss francs is about $117,300 at the market rate
(0.852 francs per dollar) but only about 93,800 international dollars at the PPP factor of 1.066 francs.

## How far market and PPP values differ
The ratio below is the PPP-adjusted value divided by the market-rate value. A ratio above 1 means local prices
are lower than in the United States.

| Country | PPP-adjusted ÷ market-rate value |
|---|---|
| India | 4.67 |
| South Africa | 2.25 |
| Poland | 1.98 |
| China | 1.93 |
| Portugal | 1.60 |
| Spain | 1.51 |
| Italy | 1.43 |
| Germany | 1.28 |
| France | 1.26 |
| Sweden | 1.16 |
| Canada | 1.13 |
| United Kingdom | 1.10 |
| United States | 1.00 |
| Norway | 0.99 |
| Switzerland | 0.80 |
| Iceland | 0.76 |

*Source: World Bank PPP conversion factors for private consumption, series PA.NUS.PRVT.PP (latest available year per country, mostly
2025); ECB euro foreign exchange reference rates and Frankfurter for 7 Dec 2026. The ratio equals the market
exchange rate divided by the PPP factor. The same calculation for all 36 countries is in the data behind this page.*

Three things to take away.

**The gap is largest where prices are lowest.** In India and South Africa the ratio exceeds 2. A salary
there buys several times more than a straight dollar conversion suggests, mostly because services, which
are labour-intensive, cost less.

**Euro countries show how much prices differ inside one currency.** Germany, France, Italy, Portugal and
Spain all use the euro, so they share one market rate. Their ratios, from 1.26 to 1.60, come entirely
from differences in price levels.

**A few rich countries are expensive.** Switzerland and Iceland have ratios below 1, so a salary converted at
market rates overstates what it buys there.

## What this means for you
If you compare your income with people in another country, use PPP. Our [how rich am I](/how-rich-am-i)
calculator shows your position in your own country. PPP is
a better guide to living standards; the market rate is the right tool when you pay for something priced in
dollars, such as an imported phone or a flight.

## How reliable are these numbers?
PPP factors are estimates built from price surveys, and the benchmark rounds are several years apart.
The factors do not capture the quality of
goods or what you personally buy: a household that pays high rent in a capital city faces different prices
from the national average. The exchange rate is a single day's reference rate, so the ratios move as rates
move. Our PPP factors are the latest year published for each country, which can differ by country, while
exchange rates are from December 2026.

## FAQ
**Is PPP the "real" value of a salary?** It is an adjustment for average price levels, not a verdict on
anyone's standard of living. It is best read as a rough guide.

**Why does the euro have one market rate but different PPP factors?** Because prices differ across euro-area
countries even though the currency is shared.

**Which PPP measure do you use?** The World Bank's PPP for private consumption, which prices what
households buy.

## Sources
1. World Bank, International Comparison Program, https://www.worldbank.org/en/programs/icp (accessed 8 Dec 2026).
2. European Central Bank, euro foreign exchange reference rates, https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html (accessed 8 Dec 2026).
3. Eurostat, glossary: purchasing power parities, https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary:Purchasing_power_parities_(PPPs) (accessed 8 Dec 2026).
4. World Inequality Database, income and PPP series, https://wid.world/data/ (accessed 8 Dec 2026).
5. World Inequality Database, codes dictionary, https://wid.world/codes-dictionary/ (accessed 8 Dec 2026).
