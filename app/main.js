// China by Numbers: hash router and controls. The site is a static single
// page; every section is a hash route so it is reached by a link, and every
// control on a page really works: the overview tabs switch the featured
// chart, the economy year picker re-highlights the chart and swaps the
// detail panel, and the regions table sorts and filters.
//
//   #/                overview dashboard
//   #/population      population
//   #/economy         economy & GDP
//   #/prices          prices & employment
//   #/trade           foreign trade
//   #/regions         provinces & regions
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { overview, population, economy, prices, trade, regions, missing } from './views.js';

const app = document.getElementById('app');
const navLinks = document.querySelectorAll('.main-nav a');

// Per-section state, kept while the visitor stays on the site.
const state = {
  tab: 'economy',
  year: 2024,
  filter: '',
  sortKey: 'gdp',
  sortDir: -1,
};

function currentRoute() {
  const hash = location.hash || '#/';
  const match = hash.match(/^#\/(population|economy|prices|trade|regions)?\/?$/);
  return match ? (match[1] || 'overview') : 'missing';
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const titles = {
    overview: 'China by Numbers — China in figures, 2024',
    population: 'Population | China by Numbers',
    economy: 'Economy & GDP | China by Numbers',
    prices: 'Prices & employment | China by Numbers',
    trade: 'Foreign trade | China by Numbers',
    regions: 'Provinces & regions | China by Numbers',
    missing: 'Page not found | China by Numbers',
  };
  document.title = titles[route];
  navLinks.forEach((a) => {
    const href = a.getAttribute('href');
    const isCurrent = (route === 'overview' && href === '#/') || href === '#/' + route;
    if (isCurrent) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (route === 'overview') app.innerHTML = overview(state);
  else if (route === 'population') app.innerHTML = population();
  else if (route === 'economy') app.innerHTML = economy(state);
  else if (route === 'prices') app.innerHTML = prices();
  else if (route === 'trade') app.innerHTML = trade();
  else if (route === 'regions') app.innerHTML = regions(state);
  else app.innerHTML = missing();
  // Keep the search box focused after a re-render while the visitor types.
  if (route === 'regions' && document.activeElement === document.body && state.filter) {
    const box = document.getElementById('region-search');
    if (box) {
      box.focus();
      box.setSelectionRange(box.value.length, box.value.length);
    }
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// One delegated listener for every control on the page.
app.addEventListener('click', (event) => {
  const tabBtn = event.target.closest('[data-tab]');
  if (tabBtn) {
    state.tab = tabBtn.getAttribute('data-tab');
    render();
    return;
  }
  const yearBtn = event.target.closest('[data-year]');
  if (yearBtn) {
    state.year = Number(yearBtn.getAttribute('data-year'));
    render();
    return;
  }
  const sortBtn = event.target.closest('[data-sort]');
  if (sortBtn) {
    const key = sortBtn.getAttribute('data-sort');
    if (state.sortKey === key) state.sortDir = -state.sortDir;
    else {
      state.sortKey = key;
      state.sortDir = key === 'name' ? 1 : -1;
    }
    render();
  }
});

// The regions search box filters as the visitor types.
app.addEventListener('input', (event) => {
  if (event.target && event.target.id === 'region-search') {
    state.filter = event.target.value;
    render();
  }
});

window.addEventListener('hashchange', render);
render();
