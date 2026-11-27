// China by Numbers — the six views.
// Each view is a function returning the section's HTML, plus a bind() that
// wires its controls after the router drops the HTML into the page. All
// figures come from CNB_DATA; every view closes with its source line.

window.CNB_VIEWS = (function () {
  'use strict';
  var D = window.CNB_DATA;
  var C = window.CNB_CHARTS;

  function sourceLine(text) {
    return '<p class="source">来源：' + text + '</p>';
  }

  function kpi(label, value, unit, delta) {
    return '<div class="kpi"><div class="kpi-label">' + label + '</div>' +
      '<div class="kpi-value">' + value + '<span class="kpi-unit">' + unit + '</span></div>' +
      '<div class="kpi-delta">' + delta + '</div></div>';
  }

  function card(title, body) {
    return '<section class="card"><h3>' + title + '</h3>' + body + '</section>';
  }

  // ---------------- Overview ----------------

  var TAB_CHARTS = {
    economy: function () {
      return C.barChart(D.YEARS.map(String), [{ label: 'GDP（万亿元）', values: D.YEARS.map(function (y) { return D.ANNUAL[y].gdp; }), color: '#17456b' }], { title: '2020–2024 年 GDP', digits: 1, axisDigits: 0 });
    },
    people: function () {
      return C.lineChart(D.YEARS.map(String), [{ label: '年末总人口（万人）', values: D.POPULATION.total, color: '#c2502e' }], { title: '2020–2024 年末总人口', digits: 0, axisDigits: 0 });
    },
    trade: function () {
      return C.barChart(D.YEARS.map(String), [
        { label: '出口', values: D.TRADE.exports, color: '#2e7d6b' },
        { label: '进口', values: D.TRADE.imports, color: '#d9a441' }
      ], { title: '2020–2024 年货物出口与进口（万亿元）', digits: 1, axisDigits: 0 });
    }
  };
  var TAB_FACTS = {
    economy: ['2024 年 GDP 134.81 万亿元，实际增长 5.0%', '服务业占 GDP 的 56.7%，是第一大产业', '人均 GDP 95,749 元'],
    people: ['2024 年末总人口 140,828 万人，比上年减少 139 万', '全年出生 954 万人，出生率 6.77‰', '城镇常住人口占比 67.00%'],
    trade: ['2024 年货物进出口 43.85 万亿元，增长 5.0%', '出口 25.45 万亿元，进口 18.39 万亿元', '贸易顺差 7.06 万亿元']
  };

  function overview() {
    var a = D.ANNUAL[2024];
    var html = '<div class="kpis">' +
      kpi('国内生产总值', '134.81', ' 万亿元', '2024 年实际增长 +5.0%') +
      kpi('年末总人口', '140,828', ' 万人', '城镇化率 67.00%') +
      kpi('人均可支配收入', '41,314', ' 元', '2024 年名义增长 +5.3%') +
      kpi('货物进出口总额', '43.85', ' 万亿元', '出口 +7.1% · 进口 +2.3%') +
      kpi('城镇调查失业率', '5.1', ' %', '2024 年平均值') +
      kpi('居民消费价格 CPI', '+0.2', ' %', '2024 年全年涨幅') +
      '</div>';
    html += '<section class="card"><div class="tabs" role="tablist">' +
      '<button class="tab active" data-tab="economy" role="tab">经济</button>' +
      '<button class="tab" data-tab="people" role="tab">人口</button>' +
      '<button class="tab" data-tab="trade" role="tab">贸易</button></div>' +
      '<div id="tab-chart"></div><ul class="facts" id="tab-facts"></ul></section>';
    var hl = D.HIGHLIGHTS_2024.map(function (h) {
      return '<div class="hl"><div class="hl-label">' + h.label + '</div><div class="hl-value">' + h.value + '</div><div class="hl-note">' + h.note + '</div></div>';
    }).join('');
    html += card('2024 年亮点', '<div class="hls">' + hl + '</div>');
    html += sourceLine(D.SOURCES.communique2024 + '；' + D.SOURCES.gdpFinal + '。');
    return html;
  }
  function bindOverview(root) {
    function show(tab) {
      root.querySelectorAll('.tab').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-tab') === tab); });
      root.querySelector('#tab-chart').innerHTML = TAB_CHARTS[tab]();
      root.querySelector('#tab-facts').innerHTML = TAB_FACTS[tab].map(function (f) { return '<li>' + f + '</li>'; }).join('');
    }
    root.querySelectorAll('.tab').forEach(function (b) {
      b.addEventListener('click', function () { show(b.getAttribute('data-tab')); });
    });
    show('economy');
  }

  // ---------------- Population ----------------

  function population() {
    var p = D.POPULATION;
    var html = '<div class="kpis">' +
      kpi('年末总人口', '140,828', ' 万人', '比上年末减少 139 万人') +
      kpi('出生 / 死亡', '954 / 1,093', ' 万人', '出生率 6.77‰ · 死亡率 7.76‰') +
      kpi('城镇化率', '67.00', ' %', '城镇常住人口 94,350 万人') +
      kpi('60 岁及以上占比', '22.0', ' %', '65 岁及以上占 15.6%') +
      '</div>';
    html += card('总人口走势（万人）', C.lineChart(D.YEARS.map(String), [{ label: '年末总人口', values: p.total, color: '#c2502e' }], { title: '年末总人口', digits: 0, axisDigits: 0 }));
    html += card('出生与死亡（万人）', C.barChart(D.YEARS.map(String), [
      { label: '出生', values: p.births, color: '#2e7d6b' },
      { label: '死亡', values: p.deaths, color: '#5b7fa6' }
    ], { title: '出生与死亡人数', digits: 0, axisDigits: 0 }));
    html += card('2024 年年龄结构', C.shareBars(p.age2024.map(function (r) {
      return { name: r.band, share: r.share, detail: C.fmt(r.people) + ' 万人 · ' + r.share + '%', color: '#17456b' };
    }), { title: '年龄结构' }) +
      '<p class="note">男性人口 71,909 万人（51.1%），女性 68,919 万人（48.9%）；自然增长率 −0.99‰。</p>');
    html += sourceLine(D.SOURCES.communique2024 + '；历年序列为' + '国家统计局各年统计公报。');
    return html;
  }

  // ---------------- Economy ----------------

  function yearPanel(y) {
    var a = D.ANNUAL[y];
    return '<div class="year-grid">' +
      '<div><span>GDP</span><strong>' + a.gdp.toFixed(2) + ' 万亿元</strong></div>' +
      '<div><span>实际增速</span><strong>+' + a.growth.toFixed(1) + '%</strong></div>' +
      '<div><span>CPI 涨幅</span><strong>+' + a.cpi.toFixed(1) + '%</strong></div>' +
      '<div><span>城镇调查失业率</span><strong>' + a.unemp.toFixed(1) + '%</strong></div>' +
      '<div><span>年末总人口</span><strong>' + C.fmt(a.pop) + ' 万人</strong></div>' +
      '<div><span>人均可支配收入</span><strong>' + C.fmt(a.income) + ' 元</strong></div>' +
      '</div>';
  }

  function economy() {
    var html = '<section class="card"><h3>逐年速览（点年份切换）</h3><div class="years" id="year-picker">' +
      D.YEARS.map(function (y) { return '<button class="year-btn' + (y === 2024 ? ' active' : '') + '" data-year="' + y + '">' + y + '</button>'; }).join('') +
      '</div><div id="year-panel">' + yearPanel(2024) + '</div></section>';
    html += card('GDP 总量（万亿元）', C.barChart(D.YEARS.map(String), [{ label: 'GDP', values: D.YEARS.map(function (y) { return D.ANNUAL[y].gdp; }), color: '#17456b' }], { title: 'GDP 总量', digits: 1, axisDigits: 0 }));
    html += card('2024 年三次产业：占 GDP 比重', C.shareBars(D.SECTORS_2024.map(function (s, i) {
      return { name: s.name, share: s.share, detail: s.share + '% · 增长 ' + s.growth + '%', color: ['#2e7d6b', '#17456b', '#c2502e'][i] };
    }), { title: '三次产业比重' }) +
      '<p class="note">2024 年 GDP 总量 134.81 万亿元为最终核实数；产业比重与增速为统计公报初步核算口径。</p>');
    html += sourceLine(D.SOURCES.annualSeries + '；' + D.SOURCES.gdpFinal + '。');
    return html;
  }
  function bindEconomy(root) {
    root.querySelectorAll('.year-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        root.querySelectorAll('.year-btn').forEach(function (x) { x.classList.toggle('active', x === b); });
        root.querySelector('#year-panel').innerHTML = yearPanel(Number(b.getAttribute('data-year')));
      });
    });
  }

  // ---------------- Prices & jobs ----------------

  function pricesJobs() {
    var j = D.PRICES_JOBS;
    var html = '<div class="kpis">' +
      kpi('CPI 全年涨幅', '+0.2', ' %', '核心 CPI +0.5%') +
      kpi('PPI 全年涨幅', '−2.2', ' %', '工业生产者出厂价格') +
      kpi('城镇新增就业', '1,256', ' 万人', '2024 年全年') +
      kpi('人均可支配收入中位数', '34,707', ' 元', '为平均数的 84.0%') +
      '</div>';
    html += card('CPI 与城镇调查失业率（%）', C.lineChart(D.YEARS.map(String), [
      { label: 'CPI 涨幅', values: j.cpi, color: '#c2502e' },
      { label: '失业率', values: j.unemp, color: '#17456b' }
    ], { title: 'CPI 与失业率', digits: 1, axisDigits: 1, min: 0, max: 6 }));
    html += card('2024 年城乡居民人均可支配收入（元）', C.barChart(['城镇居民', '农村居民'], [{ label: '人均可支配收入', values: [j.incomeUrban2024, j.incomeRural2024], color: '#2e7d6b' }], { title: '城乡收入', digits: 0, axisDigits: 0 }));
    html += card('消费与投资（2024）', '<div class="year-grid">' +
      '<div><span>社会消费品零售总额</span><strong>' + j.retail2024 + ' 万亿元（+' + j.retailGrowth2024 + '%）</strong></div>' +
      '<div><span>固定资产投资</span><strong>' + j.investment2024 + ' 万亿元（+' + j.investmentGrowth2024 + '%）</strong></div>' +
      '<div><span>全国居民人均可支配收入</span><strong>41,314 元（名义 +5.3%）</strong></div>' +
      '</div>');
    html += sourceLine(D.SOURCES.communique2024 + '；历年 CPI 与失业率为各年统计公报。');
    return html;
  }

  // ---------------- Trade ----------------

  function trade() {
    var t = D.TRADE;
    var html = '<div class="kpis">' +
      kpi('进出口总额', '43.85', ' 万亿元', '同比 +5.0% · 约 6.16 万亿美元') +
      kpi('出口', '25.45', ' 万亿元', '同比 +7.1% · 约 3.58 万亿美元') +
      kpi('进口', '18.39', ' 万亿元', '同比 +2.3% · 约 2.59 万亿美元') +
      kpi('贸易顺差', '7.06', ' 万亿元', '出口减进口') +
      '</div>';
    html += card('货物出口与进口（万亿元）', C.barChart(D.YEARS.map(String), [
      { label: '出口', values: t.exports, color: '#2e7d6b' },
      { label: '进口', values: t.imports, color: '#d9a441' }
    ], { title: '出口与进口', digits: 1, axisDigits: 0 }));
    html += card('进出口总额走势（万亿元）', C.lineChart(D.YEARS.map(String), [{ label: '进出口总额', values: t.total, color: '#17456b' }], { title: '进出口总额', digits: 1, axisDigits: 0 }));
    html += sourceLine(D.SOURCES.communique2024 + '（海关总署统计，国家统计局公报转载）；历年为各年统计公报。');
    return html;
  }

  // ---------------- Provinces ----------------

  var provState = { key: 'gdp', dir: -1, query: '' };

  function provRows() {
    var rows = D.PROVINCES.map(function (p) {
      return { name: p.name, gdp: p.gdp, growth: p.growth, share: p.gdp / D.NATIONAL_GDP_YI_2024 * 100 };
    });
    if (provState.query) rows = rows.filter(function (r) { return r.name.indexOf(provState.query) !== -1; });
    rows.sort(function (a, b) {
      var k = provState.key;
      var d = (typeof a[k] === 'string') ? String(a[k]).localeCompare(String(b[k]), 'zh') : a[k] - b[k];
      return d * provState.dir;
    });
    return rows;
  }

  function provTable() {
    var rows = provRows();
    if (!rows.length) return '<p class="note">没有匹配的省份，清空搜索再试。</p>';
    var body = rows.map(function (r, i) {
      return '<tr><td>' + (i + 1) + '</td><td class="prov-name">' + r.name + '</td><td>' + C.fmt(r.gdp) + '</td><td>' + r.growth.toFixed(1) + '%</td><td>' + r.share.toFixed(1) + '%</td></tr>';
    }).join('');
    return '<table class="prov"><thead><tr>' +
      '<th>序号</th>' +
      '<th data-key="name" class="sortable">省份</th>' +
      '<th data-key="gdp" class="sortable">GDP（亿元）</th>' +
      '<th data-key="growth" class="sortable">增速</th>' +
      '<th data-key="share" class="sortable">占全国</th>' +
      '</tr></thead><tbody>' + body + '</tbody></table>';
  }

  function provinces() {
    var top = D.PROVINCES.slice(0, 5);
    var maxGdp = top[0].gdp;
    var html = card('2024 年 GDP 前五省份（条长按广东为满格）', C.shareBars(top.map(function (p) {
      return { name: p.name, share: p.gdp / maxGdp * 100, detail: C.fmt(p.gdp) + ' 亿元 · ' + (p.gdp / D.NATIONAL_GDP_YI_2024 * 100).toFixed(1) + '%', color: '#17456b' };
    }), { title: '前五省份 GDP' }));
    html += '<section class="card"><h3>主要省份 GDP（2024）</h3>' +
      '<input id="prov-search" type="search" placeholder="搜索省份，如：江苏" aria-label="搜索省份">' +
      '<div id="prov-table">' + provTable() + '</div>' +
      '<p class="note">点表头可按该列排序；「占全国」按全国 GDP 1,348,066 亿元折算。</p></section>';
    html += sourceLine(D.SOURCES.provinces + '。');
    return html;
  }
  function bindProvinces(root) {
    var input = root.querySelector('#prov-search');
    function refresh() { root.querySelector('#prov-table').innerHTML = provTable(); wire(); }
    function wire() {
      root.querySelectorAll('.prov th.sortable').forEach(function (th) {
        th.addEventListener('click', function () {
          var k = th.getAttribute('data-key');
          if (provState.key === k) provState.dir = -provState.dir;
          else { provState.key = k; provState.dir = k === 'name' ? 1 : -1; }
          refresh();
        });
      });
    }
    input.addEventListener('input', function () { provState.query = input.value.trim(); refresh(); });
    wire();
  }

  return {
    overview: { title: '总览', html: overview, bind: bindOverview },
    population: { title: '人口', html: population, bind: null },
    economy: { title: '经济与 GDP', html: economy, bind: bindEconomy },
    prices: { title: '价格与就业', html: pricesJobs, bind: null },
    trade: { title: '对外贸易', html: trade, bind: null },
    provinces: { title: '省份', html: provinces, bind: bindProvinces }
  };
})();
