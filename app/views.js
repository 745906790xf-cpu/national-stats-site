// Views for China by Numbers. Each section is a hash route, so every page
// is reached by a link in the header nav. All figures come from data.js and
// carry their source and year on the page.

import { barChart, lineChart } from './charts.js';
import {
  SOURCE_COMMUNIQUE, SOURCE_GDP_FINAL, SOURCE_PROVINCES, SOURCE_NBS,
  YEARS, gdpSeries, populationSeries, pricesSeries, tradeSeries,
  headlines2024, population2024, economy2024, prices2024, trade2024,
  provinces2024, NATIONAL_GDP_2024,
} from './data.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function sourceNote(text) {
  return `<p class="source">Source: ${esc(text)}</p>`;
}

function kpiCards() {
  return `<section class="kpis" aria-label="Headline figures for 2024">${headlines2024.map((h) => `
    <article class="kpi">
      <h3>${esc(h.label)}</h3>
      <p class="kpi-value">${esc(h.value)}</p>
      <p class="kpi-change">${esc(h.change)}</p>
      <p class="kpi-note">${esc(h.note)}</p>
    </article>`).join('')}
  </section>`;
}

function yearTable(rows, columns) {
  const head = columns.map((c) => `<th scope="col">${esc(c)}</th>`).join('');
  const body = rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('');
  return `<table class="data-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

// ---- Overview -------------------------------------------------------------
export function overview(state) {
  const tab = state.tab || 'economy';
  const tabs = [
    ['economy', 'Economy'],
    ['people', 'People'],
    ['trade', 'Trade'],
  ];
  const tabButtons = tabs.map(([key, label]) =>
    `<button class="tab-btn${tab === key ? ' active' : ''}" data-tab="${key}" aria-pressed="${tab === key}">${label}</button>`).join('');
  let featured = '';
  if (tab === 'economy') {
    featured = `<h3>GDP, 2020–2024</h3>${barChart(gdpSeries.map((d) => ({ label: String(d.year), value: d.gdp, display: d.gdp.toFixed(2) })), { unit: 'trillion yuan, current prices', highlight: 4 })}`;
  } else if (tab === 'people') {
    featured = `<h3>Population at year end, 2020–2024</h3>${lineChart(populationSeries.map((d) => ({ label: String(d.year), value: d.population, display: d.population.toFixed(2) })), { unit: 'million people' })}`;
  } else {
    featured = `<h3>Trade in goods, 2020–2024</h3>${barChart(tradeSeries.map((d) => ({ label: String(d.year), value: d.total, display: d.total.toFixed(2) })), { unit: 'trillion yuan', color: '#b45309', highlight: 4, highlightColor: '#0e6b6b' })}`;
  }
  return `
  <section class="hero">
    <p class="eyebrow">China · 2024 in figures · Updated from official releases</p>
    <h1>China by Numbers</h1>
    <p class="lede">The country's economy, people, prices, jobs and trade — real figures
    from official statistics, each with its source and year, explained in plain
    words and drawn as charts you can read at a glance.</p>
  </section>
  ${kpiCards()}
  <section class="panel">
    <h2>Five years at a glance</h2>
    <div class="tabs" role="tablist" aria-label="Choose a topic">${tabButtons}</div>
    <div id="featured-chart">${featured}</div>
    ${sourceNote(SOURCE_COMMUNIQUE + '; ' + SOURCE_GDP_FINAL + '.')}
  </section>
  <section class="panel">
    <h2>Where to look</h2>
    <ul class="section-links">
      <li><a href="#/population"><strong>Population</strong> — 1.41 billion people, falling slowly; births, deaths and the urban share.</a></li>
      <li><a href="#/economy"><strong>Economy &amp; GDP</strong> — ¥134.81 trillion in 2024, the three sectors, and a year-by-year picker.</a></li>
      <li><a href="#/prices"><strong>Prices &amp; employment</strong> — CPI, producer prices, the 5.1% jobless rate and household income.</a></li>
      <li><a href="#/trade"><strong>Foreign trade</strong> — ¥43.85 trillion of goods traded, exports, imports and the surplus.</a></li>
      <li><a href="#/regions"><strong>Provinces &amp; regions</strong> — the 12 largest provincial economies, sortable and searchable.</a></li>
    </ul>
  </section>
  <section class="panel">
    <h2>How to read this site</h2>
    <p>Figures cover mainland China (the 31 provinces, autonomous regions and
    municipalities), excluding Hong Kong, Macao and Taiwan, unless a note says
    otherwise. Growth rates are real (price-adjusted) unless marked nominal.
    Every figure names its source and year; where a value was later revised,
    the latest published figure is used.</p>
  </section>`;
}

// ---- Population -----------------------------------------------------------
export function population() {
  const rows = populationSeries.map((d) => [String(d.year), d.population.toFixed(2), (d.natural > 0 ? '+' : '') + d.natural.toFixed(2)]);
  return `
  <section class="hero">
    <p class="eyebrow">People</p>
    <h1>Population</h1>
    <p class="lede">China's population peaked in 2021 and has fallen every year since.
    In 2024 there were 9.54 million births and 10.93 million deaths — a natural
    decrease of 0.99 per thousand.</p>
  </section>
  <section class="panel">
    <h2>Population at year end</h2>
    ${lineChart(populationSeries.map((d) => ({ label: String(d.year), value: d.population, display: d.population.toFixed(2) })), { unit: 'million people' })}
    ${sourceNote(SOURCE_COMMUNIQUE + '.')}
    ${yearTable(rows, ['Year', 'Population (million)', 'Natural growth (‰)'])}
  </section>
  <section class="panel">
    <h2>Who lives here, 2024</h2>
    <dl class="facts">
      <dt>Total population</dt><dd>${esc(population2024.total)}</dd>
      <dt>Urban residents</dt><dd>${esc(population2024.urban)}</dd>
      <dt>Rural residents</dt><dd>${esc(population2024.rural)}</dd>
      <dt>Men / women</dt><dd>${esc(population2024.male)} / ${esc(population2024.female)}</dd>
      <dt>Births</dt><dd>${esc(population2024.births)}</dd>
      <dt>Deaths</dt><dd>${esc(population2024.deaths)}</dd>
      <dt>Natural growth</dt><dd>${esc(population2024.natural)}</dd>
      <dt>Aged 60 and over</dt><dd>${esc(population2024.aged60)}</dd>
      <dt>Employed people</dt><dd>${esc(population2024.employed)}</dd>
      <dt>Urbanization rate</dt><dd>${esc(population2024.urbanization)}</dd>
    </dl>
    ${sourceNote(SOURCE_COMMUNIQUE + '.')}
  </section>`;
}

// ---- Economy --------------------------------------------------------------
export function economy(state) {
  const year = state.year || 2024;
  const idx = YEARS.indexOf(year);
  const g = gdpSeries[idx];
  const p = populationSeries[idx];
  const c = pricesSeries[idx];
  const t = tradeSeries[idx];
  const buttons = YEARS.map((y) =>
    `<button class="year-btn${y === year ? ' active' : ''}" data-year="${y}" aria-pressed="${y === year}">${y}</button>`).join('');
  const rows = gdpSeries.map((d) => [String(d.year), '¥' + d.gdp.toFixed(2) + ' trillion', '+' + d.growth.toFixed(1) + '%']);
  return `
  <section class="hero">
    <p class="eyebrow">Economy</p>
    <h1>Economy &amp; GDP</h1>
    <p class="lede">GDP reached ¥134.81 trillion in 2024 (final verified value), growing
    5.0% in real terms. Services now make up 56.7% of the economy; pick a year
    below to see that year's numbers.</p>
  </section>
  <section class="panel">
    <h2>GDP by year</h2>
    <div class="year-picker" role="group" aria-label="Choose a year">${buttons}</div>
    ${barChart(gdpSeries.map((d) => ({ label: String(d.year), value: d.gdp, display: d.gdp.toFixed(2) })), { unit: 'trillion yuan, current prices', highlight: idx })}
    <div class="year-detail" aria-live="polite">
      <h3>${year} in figures</h3>
      <dl class="facts">
        <dt>GDP</dt><dd>¥${g.gdp.toFixed(2)} trillion, +${g.growth.toFixed(1)}% real growth</dd>
        <dt>Population</dt><dd>${p.population.toFixed(2)} million at year end</dd>
        <dt>Consumer prices</dt><dd>${c.cpi > 0 ? '+' : ''}${c.cpi.toFixed(1)}% year on year</dd>
        <dt>Unemployment</dt><dd>${c.unemployment.toFixed(1)}% surveyed urban average</dd>
        <dt>Trade in goods</dt><dd>¥${t.total.toFixed(2)} trillion (exports ¥${t.exports.toFixed(2)}tn, imports ¥${t.imports.toFixed(2)}tn)</dd>
      </dl>
    </div>
    ${sourceNote(SOURCE_COMMUNIQUE + '; ' + SOURCE_GDP_FINAL + '.')}
    ${yearTable(rows, ['Year', 'GDP', 'Real growth'])}
  </section>
  <section class="panel">
    <h2>The three sectors, 2024</h2>
    <dl class="facts">
      <dt>Primary (farming, fishing, mining)</dt><dd>${esc(economy2024.primary)}</dd>
      <dt>Secondary (manufacturing, construction)</dt><dd>${esc(economy2024.secondary)}</dd>
      <dt>Tertiary (services)</dt><dd>${esc(economy2024.tertiary)}</dd>
      <dt>GDP per person</dt><dd>${esc(economy2024.perCapitaGdp)}</dd>
      <dt>Retail sales</dt><dd>${esc(economy2024.retail)}</dd>
      <dt>Grain output</dt><dd>${esc(economy2024.grain)}</dd>
      <dt>Gross national income</dt><dd>${esc(economy2024.gni)}</dd>
    </dl>
    ${sourceNote(SOURCE_COMMUNIQUE + '.')}
  </section>`;
}

// ---- Prices & employment --------------------------------------------------
export function prices() {
  const rows = pricesSeries.map((d) => [
    String(d.year),
    (d.cpi > 0 ? '+' : '') + d.cpi.toFixed(1) + '%',
    d.unemployment.toFixed(1) + '%',
  ]);
  return `
  <section class="hero">
    <p class="eyebrow">Prices &amp; jobs</p>
    <h1>Prices &amp; employment</h1>
    <p class="lede">Prices barely moved in 2024 — consumer prices rose just 0.2% — while
    the surveyed urban unemployment rate averaged 5.1% and 12.56 million new
    urban jobs were created.</p>
  </section>
  <section class="panel">
    <h2>Consumer prices (CPI)</h2>
    ${lineChart(pricesSeries.map((d) => ({ label: String(d.year), value: d.cpi, display: (d.cpi > 0 ? '+' : '') + d.cpi.toFixed(1) + '%' })), { unit: '% change year on year' })}
    ${sourceNote(SOURCE_COMMUNIQUE + '.')}
  </section>
  <section class="panel">
    <h2>Surveyed urban unemployment rate</h2>
    ${lineChart(pricesSeries.map((d) => ({ label: String(d.year), value: d.unemployment, display: d.unemployment.toFixed(1) + '%' })), { unit: '% annual average', color: '#b45309', dotColor: '#0e6b6b' })}
    ${sourceNote(SOURCE_COMMUNIQUE + '.')}
    ${yearTable(rows, ['Year', 'CPI', 'Unemployment rate'])}
  </section>
  <section class="panel">
    <h2>Households, 2024</h2>
    <dl class="facts">
      <dt>Consumer prices</dt><dd>${esc(prices2024.cpi)}</dd>
      <dt>Core CPI</dt><dd>${esc(prices2024.core)}</dd>
      <dt>Producer prices</dt><dd>${esc(prices2024.ppi)}</dd>
      <dt>Unemployment</dt><dd>${esc(prices2024.unemployment)}</dd>
      <dt>New urban jobs</dt><dd>${esc(prices2024.newJobs)}</dd>
      <dt>Disposable income</dt><dd>${esc(prices2024.income)}</dd>
      <dt>Consumption spending</dt><dd>${esc(prices2024.consumption)}</dd>
      <dt>Engel's coefficient</dt><dd>${esc(prices2024.engel)}</dd>
    </dl>
    ${sourceNote(SOURCE_COMMUNIQUE + '.')}
  </section>`;
}

// ---- Foreign trade --------------------------------------------------------
export function trade() {
  const rows = tradeSeries.map((d) => [
    String(d.year),
    '¥' + d.total.toFixed(2) + ' tn',
    '¥' + d.exports.toFixed(2) + ' tn',
    '¥' + d.imports.toFixed(2) + ' tn',
    '¥' + (d.exports - d.imports).toFixed(2) + ' tn',
  ]);
  return `
  <section class="hero">
    <p class="eyebrow">Foreign trade</p>
    <h1>Foreign trade</h1>
    <p class="lede">Trade in goods hit a record ¥43.85 trillion in 2024, up 5.0%.
    Exports grew 7.1% to ¥25.45 trillion; imports rose 2.3% to ¥18.39 trillion,
    leaving a surplus of ¥7.06 trillion.</p>
  </section>
  <section class="panel">
    <h2>Trade in goods, 2020–2024</h2>
    ${barChart(tradeSeries.map((d) => ({ label: String(d.year), value: d.total, display: d.total.toFixed(2) })), { unit: 'trillion yuan', color: '#b45309', highlight: 4, highlightColor: '#0e6b6b' })}
    ${sourceNote(SOURCE_COMMUNIQUE + '; General Administration of Customs via NBS.')}
    ${yearTable(rows, ['Year', 'Total', 'Exports', 'Imports', 'Surplus'])}
  </section>
  <section class="panel">
    <h2>Trade in 2024</h2>
    <dl class="facts">
      <dt>Total goods trade</dt><dd>${esc(trade2024.total)}</dd>
      <dt>Exports</dt><dd>${esc(trade2024.exports)}</dd>
      <dt>Imports</dt><dd>${esc(trade2024.imports)}</dd>
      <dt>Goods surplus</dt><dd>${esc(trade2024.surplus)}</dd>
      <dt>Trade in services</dt><dd>${esc(trade2024.services)}</dd>
      <dt>Belt and Road trade</dt><dd>${esc(trade2024.beltRoad)}</dd>
      <dt>Foreign exchange reserves</dt><dd>${esc(trade2024.fxReserves)}</dd>
    </dl>
    ${sourceNote(SOURCE_COMMUNIQUE + '; State Administration of Foreign Exchange annual report 2024.')}
  </section>`;
}

// ---- Provinces & regions --------------------------------------------------
export function regions(state) {
  const query = (state.filter || '').trim().toLowerCase();
  const sortKey = state.sortKey || 'gdp';
  const sortDir = state.sortDir || -1;
  let list = provinces2024.filter((r) =>
    !query || r.name.toLowerCase().includes(query) || r.capital.toLowerCase().includes(query));
  const keyFn = {
    rank: (r) => r.rank,
    name: (r) => r.name,
    gdp: (r) => r.gdp,
    growth: (r) => r.growth,
    share: (r) => (r.gdp / NATIONAL_GDP_2024) * 100,
  }[sortKey] || ((r) => r.gdp);
  list = [...list].sort((a, b) => {
    const va = keyFn(a), vb = keyFn(b);
    return (va < vb ? -1 : va > vb ? 1 : 0) * sortDir;
  });
  const arrow = (key) => (sortKey === key ? (sortDir === 1 ? ' ▲' : ' ▼') : '');
  const th = (key, label) => `<th scope="col"><button class="sort-btn" data-sort="${key}" aria-label="Sort by ${label}">${label}${arrow(key)}</button></th>`;
  const rows = list.map((r) => `<tr>
    <td>${r.rank}</td>
    <td><strong>${esc(r.name)}</strong></td>
    <td>¥${r.gdp.toFixed(2)} trillion</td>
    <td>+${r.growth.toFixed(1)}%</td>
    <td>${((r.gdp / NATIONAL_GDP_2024) * 100).toFixed(1)}%</td>
    <td>${esc(r.capital)}</td>
  </tr>`).join('');
  const body = rows || `<tr><td colspan="6">No province matches “${esc(state.filter || '')}”. Try another name.</td></tr>`;
  return `
  <section class="hero">
    <p class="eyebrow">Provinces &amp; regions</p>
    <h1>Provinces &amp; regions</h1>
    <p class="lede">Guangdong has been China's largest provincial economy for 36 years
    running, at ¥14.16 trillion in 2024. The top 12 provinces below hold more
    than four-fifths of national GDP. Click a column heading to sort; type to
    search by province or capital city.</p>
  </section>
  <section class="panel">
    <h2>The 12 largest provincial economies, 2024</h2>
    <label class="search-label" for="region-search">Search provinces</label>
    <input id="region-search" type="search" placeholder="Type a province or capital, e.g. Jiangsu or Chengdu" value="${esc(state.filter || '')}" autocomplete="off">
    <p class="result-count" aria-live="polite">${list.length} of 12 provinces shown</p>
    <div class="table-wrap">
    <table class="data-table">
      <thead><tr>
        ${th('rank', '#')}
        ${th('name', 'Province')}
        ${th('gdp', 'GDP')}
        ${th('growth', 'Real growth')}
        ${th('share', 'Share of China')}
        <th scope="col">Capital</th>
      </tr></thead>
      <tbody>${body}</tbody>
    </table>
    </div>
    ${sourceNote(SOURCE_PROVINCES + '; shares are of national GDP ¥' + NATIONAL_GDP_2024.toFixed(2) + ' trillion.')}
    <p class="note">Guangdong alone is larger than most countries: its 2024 economy of
    about US$1.99 trillion (at the 2024 average rate of ¥7.12 per US$) is
    bigger than Australia's. Jiangsu follows at ¥13.70 trillion, and the
    fastest growers in this table — Jiangsu, Hubei and Anhui — each grew 5.8%
    in real terms.</p>
  </section>`;
}

export function missing() {
  return `<section class="hero"><h1>Page not found</h1>
  <p class="lede">That section does not exist. Try the <a href="#/">overview</a>.</p></section>`;
}
