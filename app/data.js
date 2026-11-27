// China by Numbers — the figures.
// Every number on this site is an official statistic of China, published by the
// National Bureau of Statistics (NBS) in the annual Statistical Communiqué or by
// a provincial bureau of statistics. Each block names its source and year so a
// reader can check it. Values are kept in the units the source publishes.

window.CNB_DATA = (function () {
  'use strict';

  var YEARS = [2020, 2021, 2022, 2023, 2024];

  // One row per year, as first published in that year's Statistical Communiqué.
  // gdp: trillion yuan; growth/cpi/unemp: percent; pop: 10,000 persons at year
  // end; income: yuan per person per year (all-resident disposable income).
  // The 2024 GDP total is the final verified figure (NBS, 26 Dec 2025 release
  // of the 2024 verification); the rest of the 2024 row is the communiqué's.
  var ANNUAL = {
    2020: { gdp: 101.60, growth: 2.3, cpi: 2.5, unemp: 5.6, pop: 141178, income: 32189 },
    2021: { gdp: 114.37, growth: 8.1, cpi: 0.9, unemp: 5.1, pop: 141260, income: 35128 },
    2022: { gdp: 121.02, growth: 3.0, cpi: 2.0, unemp: 5.6, pop: 141175, income: 36883 },
    2023: { gdp: 126.06, growth: 5.2, cpi: 0.2, unemp: 5.2, pop: 140967, income: 39218 },
    2024: { gdp: 134.81, growth: 5.0, cpi: 0.2, unemp: 5.1, pop: 140828, income: 41314 }
  };

  // Population detail. Births and deaths in 10,000 persons; rates per mille.
  var POPULATION = {
    total: [141178, 141260, 141175, 140967, 140828],
    births: [1200, 1062, 956, 902, 954],
    deaths: [998, 1014, 1041, 1110, 1093],
    urbanShare: [63.89, 64.72, 65.22, 66.16, 67.00],
    birthRate2024: 6.77,
    deathRate2024: 7.76,
    naturalRate2024: -0.99,
    urbanPop2024: 94350,
    ruralPop2024: 46478,
    malePop2024: 71909,
    femalePop2024: 68919,
    age2024: [
      { band: '0–15 岁', people: 23999, share: 17.1 },
      { band: '16–59 岁', people: 85798, share: 60.9 },
      { band: '60 岁及以上', people: 31031, share: 22.0 },
      { band: '其中 65 岁及以上', people: 22023, share: 15.6 }
    ]
  };

  // 2024 output by sector: share of GDP and real growth (communiqué).
  var SECTORS_2024 = [
    { name: '第一产业 · 农林牧渔', share: 6.8, growth: 3.5 },
    { name: '第二产业 · 工业与建筑', share: 36.5, growth: 5.3 },
    { name: '第三产业 · 服务业', share: 56.7, growth: 5.0 }
  ];

  // Prices and jobs.
  var PRICES_JOBS = {
    cpi: [2.5, 0.9, 2.0, 0.2, 0.2],
    unemp: [5.6, 5.1, 5.6, 5.2, 5.1],
    coreCpi2024: 0.5,
    ppi2024: -2.2,
    newJobs2024: 1256,
    incomeUrban2024: 54188,
    incomeRural2024: 23119,
    incomeMedian2024: 34707,
    retail2024: 48.79,
    retailGrowth2024: 3.5,
    investment2024: 51.44,
    investmentGrowth2024: 3.2
  };

  // Foreign trade in goods, trillion yuan (USD figures for 2024 alongside).
  var TRADE = {
    total: [32.16, 39.10, 42.07, 41.76, 43.85],
    exports: [17.93, 21.73, 23.65, 23.77, 25.45],
    imports: [14.23, 17.37, 18.42, 17.99, 18.39],
    totalGrowth2024: 5.0,
    exportGrowth2024: 7.1,
    importGrowth2024: 2.3,
    surplus2024: 7.06,
    usdTotal2024: 6.16,
    usdExports2024: 3.58,
    usdImports2024: 2.59
  };

  // Provincial GDP 2024 (100 million yuan) and real growth, provincial bureaus.
  var PROVINCES = [
    { name: '广东', gdp: 141633, growth: 3.5 },
    { name: '江苏', gdp: 137008, growth: 5.5 },
    { name: '山东', gdp: 98566, growth: 5.7 },
    { name: '浙江', gdp: 90131, growth: 5.5 },
    { name: '四川', gdp: 64697, growth: 5.7 },
    { name: '河南', gdp: 63590, growth: 5.1 },
    { name: '湖北', gdp: 60013, growth: 5.8 },
    { name: '福建', gdp: 57761, growth: 5.5 },
    { name: '上海', gdp: 53927, growth: 5.0 },
    { name: '湖南', gdp: 53231, growth: 4.8 },
    { name: '安徽', gdp: 50625, growth: 5.8 },
    { name: '北京', gdp: 49843, growth: 5.2 }
  ];
  var NATIONAL_GDP_YI_2024 = 1348066; // 100 million yuan, final verified

  // Standalone 2024 highlights, each with its source named beside it in the UI.
  var HIGHLIGHTS_2024 = [
    { label: '粮食总产量', value: '70,650 万吨', note: '首次突破 7 亿吨，同比 +1.6%' },
    { label: '新能源汽车产量', value: '1,316.8 万辆', note: '同比 +38.7%，产销均居全球第一' },
    { label: '外汇储备', value: '32,024 亿美元', note: '2024 年末余额，连续多年全球第一' },
    { label: '社会消费品零售总额', value: '48.79 万亿元', note: '同比 +3.5%' },
    { label: '高铁营业里程', value: '4.8 万公里', note: '2024 年末，铁路营业里程 16.2 万公里' },
    { label: '人均 GDP', value: '95,749 元', note: '比上年增长 5.1%（不变价）' }
  ];

  var SOURCES = {
    communique2024: '国家统计局《2024 年国民经济和社会发展统计公报》，2025 年 2 月 28 日发布',
    gdpFinal: '国家统计局 2024 年 GDP 最终核实公告，2025 年 12 月发布',
    annualSeries: '国家统计局 2020–2024 年各年统计公报',
    provinces: '各省（市）统计局 2024 年统计公报'
  };

  return {
    YEARS: YEARS,
    ANNUAL: ANNUAL,
    POPULATION: POPULATION,
    SECTORS_2024: SECTORS_2024,
    PRICES_JOBS: PRICES_JOBS,
    TRADE: TRADE,
    PROVINCES: PROVINCES,
    NATIONAL_GDP_YI_2024: NATIONAL_GDP_YI_2024,
    HIGHLIGHTS_2024: HIGHLIGHTS_2024,
    SOURCES: SOURCES
  };
})();
