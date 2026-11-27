// China by Numbers — the figures behind the site.
//
// Every figure carries its source and year. Main source: National Bureau of
// Statistics of China (NBS), "Statistical Communiqué of the People's Republic
// of China on the 2024 National Economic and Social Development" (28 Feb 2025),
// and the NBS final verification of 2024 GDP (26 Dec 2025). Provincial GDP:
// provincial statistical bureaus, preliminary 2024 data, as compiled by
// Wikipedia's list of Chinese provincial-level divisions by GDP. Figures are
// for mainland China (excluding Hong Kong, Macao and Taiwan) unless stated.

export const SOURCE_NBS = 'National Bureau of Statistics of China (NBS)';
export const SOURCE_COMMUNIQUE = 'NBS Statistical Communiqué 2024 (28 Feb 2025)';
export const SOURCE_GDP_FINAL = 'NBS final verification of 2024 GDP (26 Dec 2025)';
export const SOURCE_PROVINCES = 'Provincial statistical bureaus, preliminary 2024 data';

export const YEARS = [2020, 2021, 2022, 2023, 2024];

// GDP at current prices, trillion yuan; real growth, % year on year.
export const gdpSeries = [
  { year: 2020, gdp: 103.49, growth: 2.2 },
  { year: 2021, gdp: 117.38, growth: 8.6 },
  { year: 2022, gdp: 123.40, growth: 3.0 },
  { year: 2023, gdp: 129.43, growth: 5.2 },
  { year: 2024, gdp: 134.81, growth: 5.0 },
];

// Year-end population, millions; natural growth, per thousand.
export const populationSeries = [
  { year: 2020, population: 1411.78, natural: 1.45 },
  { year: 2021, population: 1412.60, natural: 0.34 },
  { year: 2022, population: 1411.75, natural: -0.60 },
  { year: 2023, population: 1409.67, natural: -1.48 },
  { year: 2024, population: 1408.28, natural: -0.99 },
];

// Consumer prices, % year on year; surveyed urban unemployment rate, annual average %.
export const pricesSeries = [
  { year: 2020, cpi: 2.5, unemployment: 5.6 },
  { year: 2021, cpi: 0.9, unemployment: 5.1 },
  { year: 2022, cpi: 2.0, unemployment: 5.6 },
  { year: 2023, cpi: 0.2, unemployment: 5.2 },
  { year: 2024, cpi: 0.2, unemployment: 5.1 },
];

// Trade in goods, trillion yuan.
export const tradeSeries = [
  { year: 2020, total: 32.16, exports: 17.93, imports: 14.23 },
  { year: 2021, total: 39.10, exports: 21.73, imports: 17.37 },
  { year: 2022, total: 42.07, exports: 23.97, imports: 18.10 },
  { year: 2023, total: 41.76, exports: 23.77, imports: 17.99 },
  { year: 2024, total: 43.85, exports: 25.45, imports: 18.39 },
];

// The 2024 headline numbers shown on the overview dashboard.
export const headlines2024 = [
  {
    label: 'GDP',
    value: '¥134.81 trillion',
    change: '+5.0% real growth',
    note: 'Final verified value. ' + SOURCE_GDP_FINAL + '.',
  },
  {
    label: 'Population',
    value: '1,408.28 million',
    change: '−1.39 million on 2023',
    note: 'Year-end 2024. ' + SOURCE_COMMUNIQUE + '.',
  },
  {
    label: 'Consumer prices (CPI)',
    value: '+0.2%',
    change: 'year on year',
    note: 'Annual average 2024. ' + SOURCE_COMMUNIQUE + '.',
  },
  {
    label: 'Surveyed urban unemployment',
    value: '5.1%',
    change: 'annual average',
    note: '12.56 million new urban jobs in 2024. ' + SOURCE_COMMUNIQUE + '.',
  },
  {
    label: 'Trade in goods',
    value: '¥43.85 trillion',
    change: '+5.0% year on year',
    note: 'Exports ¥25.45tn, imports ¥18.39tn, surplus ¥7.06tn. ' + SOURCE_COMMUNIQUE + '.',
  },
  {
    label: 'Per capita disposable income',
    value: '¥41,314',
    change: '+5.3% nominal, +5.1% real',
    note: 'Urban ¥54,188; rural ¥23,119. ' + SOURCE_COMMUNIQUE + '.',
  },
];

// Population detail, 2024.
export const population2024 = {
  total: '1,408.28 million',
  urban: '943.50 million (67.0%)',
  rural: '464.78 million (33.0%)',
  male: '719.09 million (51.1%)',
  female: '689.19 million (48.9%)',
  births: '9.54 million (birth rate 6.77‰)',
  deaths: '10.93 million (death rate 7.76‰)',
  natural: '−0.99‰',
  aged60: '310 million (22.0% of the population)',
  employed: '734.39 million (urban 473.45 million)',
  urbanization: '67.00%, up 0.84 points on 2023',
};

// Economy detail, 2024.
export const economy2024 = {
  gdp: '¥134.81 trillion',
  perCapitaGdp: '¥95,749 (+5.1% year on year)',
  primary: '¥9.14 trillion, +3.5% (6.8% of GDP)',
  secondary: '¥49.21 trillion, +5.3% (36.5% of GDP)',
  tertiary: '¥76.56 trillion, +5.0% (56.7% of GDP)',
  retail: '¥48.8 trillion total retail sales of consumer goods, +3.5%',
  grain: '706.5 million tonnes of grain, +1.6%',
  gni: '¥133.97 trillion gross national income, +5.1%',
};

// Prices and jobs detail, 2024.
export const prices2024 = {
  cpi: '+0.2% (urban +0.2%, rural +0.3%)',
  core: 'Core CPI (excluding food and energy) +0.5%',
  ppi: 'Producer prices −2.2% year on year',
  unemployment: '5.1% annual average; 5.1% at year end',
  newJobs: '12.56 million new urban jobs (+120,000 on 2023)',
  income: '¥41,314 per capita disposable income (+5.3% nominal)',
  consumption: '¥28,227 per capita consumption expenditure (+5.3% nominal)',
  engel: "Engel's coefficient 29.8% (urban 28.8%, rural 32.3%)",
};

// Trade detail, 2024.
export const trade2024 = {
  total: '¥43.85 trillion (+5.0%)',
  exports: '¥25.45 trillion (+7.1%)',
  imports: '¥18.39 trillion (+2.3%)',
  surplus: '¥7.06 trillion surplus in goods',
  services: '¥7.52 trillion trade in services (+14.4%)',
  beltRoad: '¥22.07 trillion with Belt and Road countries (+6.4%)',
  fxReserves: 'US$3.20 trillion foreign exchange reserves at year end',
};

// Provincial GDP, 2024, preliminary. GDP in trillion yuan, real growth %.
export const provinces2024 = [
  { rank: 1, name: 'Guangdong', gdp: 14.16, growth: 3.5, capital: 'Guangzhou' },
  { rank: 2, name: 'Jiangsu', gdp: 13.70, growth: 5.8, capital: 'Nanjing' },
  { rank: 3, name: 'Shandong', gdp: 9.86, growth: 5.7, capital: 'Jinan' },
  { rank: 4, name: 'Zhejiang', gdp: 9.01, growth: 5.5, capital: 'Hangzhou' },
  { rank: 5, name: 'Sichuan', gdp: 6.47, growth: 5.7, capital: 'Chengdu' },
  { rank: 6, name: 'Henan', gdp: 6.36, growth: 5.1, capital: 'Zhengzhou' },
  { rank: 7, name: 'Hubei', gdp: 6.00, growth: 5.8, capital: 'Wuhan' },
  { rank: 8, name: 'Fujian', gdp: 5.78, growth: 5.5, capital: 'Fuzhou' },
  { rank: 9, name: 'Shanghai', gdp: 5.39, growth: 5.0, capital: 'Shanghai' },
  { rank: 10, name: 'Hunan', gdp: 5.32, growth: 4.8, capital: 'Changsha' },
  { rank: 11, name: 'Anhui', gdp: 5.06, growth: 5.8, capital: 'Hefei' },
  { rank: 12, name: 'Beijing', gdp: 4.98, growth: 5.2, capital: 'Beijing' },
];

export const NATIONAL_GDP_2024 = 134.81;
