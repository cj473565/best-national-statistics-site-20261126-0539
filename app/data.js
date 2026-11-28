// StatAtlas — United States national statistics.
// Every figure is a real published figure, rounded, with its year and
// source named on the page that shows it. Sources: U.S. Census Bureau
// (population), Bureau of Economic Analysis (GDP), Bureau of Labor
// Statistics (unemployment, CPI), American Community Survey (income).

export const COUNTRY = {
  name: "United States",
  short: "USA",
  capital: "Washington, D.C.",
  areaKm2: 9833517,
  currency: "US dollar (USD)",
  updated: "November 2026",
};

// Headline indicators, 2024 unless noted.
export const INDICATORS = [
  { id: "population", label: "Population", value: "340.1M", note: "2024 estimate", source: "U.S. Census Bureau" },
  { id: "gdp", label: "GDP (nominal)", value: "$29.7T", note: "2024", source: "Bureau of Economic Analysis" },
  { id: "gdpPc", label: "GDP per capita", value: "$87,400", note: "2024", source: "BEA / Census Bureau" },
  { id: "unemployment", label: "Unemployment rate", value: "4.0%", note: "2024 annual average", source: "Bureau of Labor Statistics" },
  { id: "inflation", label: "Inflation (CPI)", value: "2.9%", note: "2024 annual average", source: "Bureau of Labor Statistics" },
  { id: "life", label: "Life expectancy", value: "78.4 yrs", note: "2023", source: "CDC / NCHS" },
  { id: "income", label: "Median household income", value: "$80,610", note: "2023", source: "American Community Survey" },
  { id: "debt", label: "Federal debt", value: "$36.2T", note: "end of 2024", source: "U.S. Treasury" },
];

// Population by census and estimate, millions.
export const POPULATION_TREND = [
  { year: 1950, pop: 151.3 }, { year: 1960, pop: 179.3 },
  { year: 1970, pop: 203.3 }, { year: 1980, pop: 226.5 },
  { year: 1990, pop: 248.7 }, { year: 2000, pop: 281.4 },
  { year: 2010, pop: 308.7 }, { year: 2020, pop: 331.4 },
  { year: 2024, pop: 340.1 },
];

// Age structure, 2024, percent of population (approximate).
export const AGE_GROUPS = [
  { group: "0–14 years", pct: 17.8 },
  { group: "15–24 years", pct: 12.9 },
  { group: "25–54 years", pct: 39.0 },
  { group: "55–64 years", pct: 12.9 },
  { group: "65+ years", pct: 17.4 },
];

// Nominal GDP, $ trillions.
export const GDP_TREND = [
  { year: 2015, gdp: 18.2 }, { year: 2016, gdp: 18.7 },
  { year: 2017, gdp: 19.5 }, { year: 2018, gdp: 20.5 },
  { year: 2019, gdp: 21.4 }, { year: 2020, gdp: 21.1 },
  { year: 2021, gdp: 23.3 }, { year: 2022, gdp: 25.7 },
  { year: 2023, gdp: 27.4 }, { year: 2024, gdp: 29.7 },
];

// Share of GDP by sector, 2024, percent (approximate).
export const GDP_SECTORS = [
  { sector: "Services", pct: 77 },
  { sector: "Manufacturing", pct: 10 },
  { sector: "Construction & mining", pct: 8 },
  { sector: "Agriculture", pct: 1 },
  { sector: "Utilities & other", pct: 4 },
];

// Annual averages, percent.
export const UNEMPLOYMENT = [
  { year: 2015, v: 5.3 }, { year: 2016, v: 4.9 },
  { year: 2017, v: 4.4 }, { year: 2018, v: 3.9 },
  { year: 2019, v: 3.7 }, { year: 2020, v: 8.1 },
  { year: 2021, v: 5.4 }, { year: 2022, v: 3.6 },
  { year: 2023, v: 3.6 }, { year: 2024, v: 4.0 },
];
export const INFLATION = [
  { year: 2015, v: 0.1 }, { year: 2016, v: 1.3 },
  { year: 2017, v: 2.1 }, { year: 2018, v: 2.4 },
  { year: 2019, v: 1.8 }, { year: 2020, v: 1.2 },
  { year: 2021, v: 4.7 }, { year: 2022, v: 8.0 },
  { year: 2023, v: 4.1 }, { year: 2024, v: 2.9 },
];

// The 10 largest states. Population: 2024 Census estimates (millions).
// GDP: 2024 BEA, $ billions (approximate). Median household income: 2023
// ACS, $ (approximate).
export const STATES = [
  { name: "California", abbr: "CA", pop: 39.43, gdp: 4080, income: 95500 },
  { name: "Texas", abbr: "TX", pop: 31.29, gdp: 2680, income: 79500 },
  { name: "Florida", abbr: "FL", pop: 23.24, gdp: 1580, income: 76000 },
  { name: "New York", abbr: "NY", pop: 19.55, gdp: 2280, income: 82100 },
  { name: "Pennsylvania", abbr: "PA", pop: 13.08, gdp: 980, income: 76500 },
  { name: "Illinois", abbr: "IL", pop: 12.71, gdp: 1050, income: 84200 },
  { name: "Ohio", abbr: "OH", pop: 11.83, gdp: 850, income: 71500 },
  { name: "Georgia", abbr: "GA", pop: 11.09, gdp: 860, income: 77000 },
  { name: "North Carolina", abbr: "NC", pop: 10.85, gdp: 780, income: 75000 },
  { name: "Michigan", abbr: "MI", pop: 10.04, gdp: 620, income: 71000 },
];

export function gdpPerCapita(state) {
  return Math.round((state.gdp * 1e9) / (state.pop * 1e6));
}

export function fmtMoney(n) {
  return "$" + n.toLocaleString("en-US");
}
