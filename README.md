# China by Numbers

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![license: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![offline](https://img.shields.io/badge/works-offline-brightgreen)](#)

An original national statistics site for China — real figures from official
statistics, each with its source and year, drawn as hand-rolled SVG charts
and tables you can sort and search. It runs entirely from its own static
files: no network requests, no external fonts, images or libraries.

## What is inside

- **Overview** — headline figures for 2024 (GDP, population, CPI,
  unemployment, trade, income) and a five-year chart you can switch between
  Economy, People and Trade.
- **Population** — 1.41 billion people, falling slowly: births, deaths,
  urban share (67.0%) and the age structure.
- **Economy & GDP** — GDP 2020–2024 (¥134.81 trillion in 2024, +5.0% real)
  with a year picker that re-highlights the chart and swaps the detail panel.
- **Prices & employment** — CPI and the surveyed urban unemployment rate,
  2020–2024, plus household income and spending.
- **Foreign trade** — ¥43.85 trillion of goods traded in 2024, exports,
  imports and the surplus.
- **Provinces & regions** — the 12 largest provincial economies, with a
  sortable table and a search box.

## Sources

Figures are from the National Bureau of Statistics of China — the Statistical
Communiqué on the 2024 National Economic and Social Development (28 Feb 2025)
and the final verification of 2024 GDP (26 Dec 2025) — and provincial
statistical bureaus. Every figure on the site names its source and year.
Figures cover mainland China unless a note says otherwise.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
cd app && python3 -m http.server 8080
```

Built for make.fun's "Make the best national statistics site" bounty
(`best-national-statistics-site-20261126-0539`), $50 shared by the top 10.
