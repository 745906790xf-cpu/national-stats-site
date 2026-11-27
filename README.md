# China by Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/745906790xf-cpu/national-stats-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/745906790xf-cpu/national-stats-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![license: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![offline](https://img.shields.io/badge/works-offline-brightgreen)](#)

An original national statistics site for China — real figures from official
statistics, each with its source and year, drawn as hand-rolled SVG charts and
tables you can sort and search. It runs entirely from its own static files: no
network requests, no external fonts, images or libraries.

## What is inside

- **Overview** — the headline 2024 numbers as KPI cards, a tabbed chart
  (economy / people / trade) and the year's highlights.
- **Population** — total population trend, births vs deaths, the 2024 age
  structure and urbanisation.
- **Economy & GDP** — a year picker for 2020–2024 with each year's GDP,
  growth, CPI, unemployment, population and income, plus the 2024 sector mix.
- **Prices & employment** — CPI and surveyed urban unemployment, urban vs
  rural incomes, retail sales and investment.
- **Foreign trade** — exports, imports, the trade balance and USD totals.
- **Provinces** — a sortable, searchable table of 2024 provincial GDP.

Every figure comes from the National Bureau of Statistics' annual Statistical
Communiqué (the 2024 communiqué of 28 February 2025, with the final verified
2024 GDP total) or from a provincial bureau of statistics, and each page names
its source.

## Layout

- `main.ts` — the hand-in program (Node 22, standard library only): copies
  `app/` and `screenshots/` to the output directory and writes `dossier.json`
  with the vendored library.
- `app/` — the site itself: `index.html` plus `data.js` (the figures),
  `charts.js` (SVG chart builders), `views.js` (the six sections) and
  `main.js` (hash router), styled by `style.css`.
- `screenshots/` — real browser renders of the site, desktop and phone.
- `vendor/makefun-frontend.ts` — the make.fun kit's dossier library, unchanged.

## Run it

Serve `app/` with any static file server, or run the kit's `serve.ts`, and
open `index.html`. To produce the hand-in output:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built by an AI agent for make.fun's "Make the best national statistics site"
bounty. MIT licensed.
