// StatAtlas pages. Each view returns HTML for #app; the router in
// main.js swaps it in and wires the controls. All numbers come from
// data.js; nothing is fetched at run time.
import {
  COUNTRY, INDICATORS, POPULATION_TREND, AGE_GROUPS, GDP_TREND,
  GDP_SECTORS, UNEMPLOYMENT, INFLATION, STATES, gdpPerCapita, fmtMoney,
} from "./data.js";
import { barChart, hbarChart, lineChart, donutChart } from "./charts.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function sourceLine(text) {
  return `<p class="source">Source: ${esc(text)} Figures are rounded; see the notes on each page.</p>`;
}

function indicatorCards() {
  return `<div class="cards">` + INDICATORS.map((d) => `
    <a class="card" href="#/${d.id === "population" ? "population" : d.id === "gdp" || d.id === "gdpPc" ? "economy" : d.id === "unemployment" || d.id === "inflation" ? "economy" : d.id === "life" || d.id === "income" ? "population" : "economy"}">
      <div class="card-value">${esc(d.value)}</div>
      <div class="card-label">${esc(d.label)}</div>
      <div class="card-note">${esc(d.note)} · ${esc(d.source)}</div>
    </a>`).join("") + `</div>`;
}

export function viewOverview() {
  return `
  <section class="hero">
    <p class="eyebrow">National statistics · ${esc(COUNTRY.name)}</p>
    <h1>How the United States measures up</h1>
    <p class="lede">Population, the economy, work and prices — the headline
    figures for the ${esc(COUNTRY.name)}, with the trends behind them.
    Capital ${esc(COUNTRY.capital)} · ${esc(COUNTRY.areaKm2.toLocaleString("en-US"))} km² ·
    currency ${esc(COUNTRY.currency)}.</p>
  </section>
  ${indicatorCards()}
  <section class="panel">
    <h2>Population, 1950–2024</h2>
    <p>The United States has more than doubled in size since 1950, from
    151 million to 340 million people.</p>
    ${lineChart(POPULATION_TREND.map((p) => ({ label: String(p.year), value: p.pop })), { format: (v) => v + "M", unit: "millions" })}
    ${sourceLine("U.S. Census Bureau, decennial censuses and 2024 population estimates.")}
  </section>
  <section class="panel">
    <h2>GDP, 2015–2024</h2>
    <p>Nominal GDP rose from $18.2 trillion in 2015 to $29.7 trillion in
    2024, with a dip in the pandemic year 2020 and a sharp recovery after it.</p>
    ${barChart(GDP_TREND.map((p) => ({ label: String(p.year).slice(2), value: p.gdp })), { format: (v) => "$" + v + "T", unit: "$ trillions" })}
    ${sourceLine("Bureau of Economic Analysis, nominal GDP.")}
  </section>
  <section class="panel">
    <h2>Explore the data</h2>
    <div class="links">
      <a href="#/population">Population &amp; age →</a>
      <a href="#/economy">Economy, work &amp; prices →</a>
      <a href="#/states">States ranked →</a>
      <a href="#/compare">Compare two states →</a>
    </div>
    <p class="muted">Updated ${esc(COUNTRY.updated)}. All figures on this site are
    published official statistics, rounded for display.</p>
  </section>`;
}

export function viewPopulation() {
  return `
  <section class="hero">
    <p class="eyebrow">Population</p>
    <h1>340.1 million people</h1>
    <p class="lede">The 2024 estimate from the U.S. Census Bureau — up from
    331.4 million at the 2020 census and 151.3 million in 1950.</p>
  </section>
  <section class="panel">
    <h2>Population growth, 1950–2024</h2>
    ${lineChart(POPULATION_TREND.map((p) => ({ label: String(p.year), value: p.pop })), { format: (v) => v + "M", unit: "millions" })}
    ${sourceLine("U.S. Census Bureau, decennial censuses and 2024 population estimates.")}
  </section>
  <section class="panel">
    <h2>Age structure, 2024</h2>
    <p>Nearly two in five Americans are aged 25–54; about one in six is
    65 or older.</p>
    ${hbarChart(AGE_GROUPS.map((g) => ({ label: g.group, value: g.pct })), { format: (v) => v + "%" })}
    ${sourceLine("U.S. Census Bureau, 2024 age estimates (approximate shares).")}
  </section>
  <section class="panel">
    <h2>Largest states</h2>
    <p>California alone holds more people than the 21 smallest states
    combined. The full ranking is on the <a href="#/states">States</a> page.</p>
    ${hbarChart(STATES.slice(0, 5).map((s) => ({ label: s.name, value: s.pop })), { format: (v) => v + "M" })}
    ${sourceLine("U.S. Census Bureau, 2024 state population estimates.")}
  </section>`;
}

export function viewEconomy() {
  return `
  <section class="hero">
    <p class="eyebrow">Economy</p>
    <h1>A $29.7 trillion economy</h1>
    <p class="lede">The world's largest economy by nominal GDP — about
    $87,400 per person in 2024 — with unemployment at 4.0% and consumer
    prices rising 2.9% over the year.</p>
  </section>
  <section class="panel">
    <h2>GDP, 2015–2024</h2>
    ${barChart(GDP_TREND.map((p) => ({ label: String(p.year).slice(2), value: p.gdp })), { format: (v) => "$" + v + "T", unit: "$ trillions" })}
    ${sourceLine("Bureau of Economic Analysis, nominal GDP.")}
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>What makes up GDP</h2>
      ${donutChart(GDP_SECTORS.map((s) => ({ label: s.sector, value: s.pct })))}
      <ul class="legend">${GDP_SECTORS.map((s, i) => `<li><span class="swatch" style="background:${["#1d4ed8", "#0e7490", "#15803d", "#b45309", "#be185d"][i]}"></span>${esc(s.sector)} — ${s.pct}%</li>`).join("")}</ul>
      ${sourceLine("Bureau of Economic Analysis, share of value added, 2024 (approximate).")}
    </section>
    <section class="panel">
      <h2>Unemployment, 2015–2024</h2>
      <p>Annual averages. The 2020 spike to 8.1% is the pandemic recession;
      the rate was back to 3.6% by 2022.</p>
      ${lineChart(UNEMPLOYMENT.map((p) => ({ label: String(p.year).slice(2), value: p.v })), { format: (v) => v + "%", unit: "percent" })}
      ${sourceLine("Bureau of Labor Statistics, annual averages.")}
    </section>
  </div>
  <section class="panel">
    <h2>Inflation (CPI), 2015–2024</h2>
    <p>Consumer prices rose 8.0% in 2022 — the fastest in four decades —
    then cooled to 2.9% in 2024.</p>
    ${lineChart(INFLATION.map((p) => ({ label: String(p.year).slice(2), value: p.v })), { format: (v) => v + "%", unit: "percent" })}
    ${sourceLine("Bureau of Labor Statistics, CPI annual averages.")}
  </section>`;
}

export function viewStates(sortKey = "pop", query = "") {
  const rows = STATES
    .filter((s) => !query || s.name.toLowerCase().includes(query.toLowerCase()))
    .slice()
    .sort((a, b) => {
      if (sortKey === "name") return a.name.localeCompare(b.name);
      if (sortKey === "gdp") return b.gdp - a.gdp;
      if (sortKey === "income") return b.income - a.income;
      if (sortKey === "gdpPc") return gdpPerCapita(b) - gdpPerCapita(a);
      return b.pop - a.pop;
    });
  const th = (key, label) => `<th><button class="sort ${sortKey === key ? "active" : ""}" data-sort="${key}">${label}${sortKey === key ? " ↓" : ""}</button></th>`;
  return `
  <section class="hero">
    <p class="eyebrow">States</p>
    <h1>The 10 largest states</h1>
    <p class="lede">Ranked by population. Sort the table, or search for a
    state by name. GDP per capita is GDP divided by population.</p>
  </section>
  <section class="panel">
    <div class="toolbar">
      <label>Search <input id="state-search" type="search" placeholder="e.g. Texas" value="${esc(query)}"></label>
      <span class="count">${rows.length} of ${STATES.length} states shown</span>
    </div>
    <div class="table-wrap">
    <table>
      <thead><tr>
        <th>#</th>${th("name", "State")}${th("pop", "Population (M)")}${th("gdp", "GDP ($B)")}${th("gdpPc", "GDP per capita")}${th("income", "Median household income")}
      </tr></thead>
      <tbody>
        ${rows.map((s, i) => `<tr>
          <td>${i + 1}</td>
          <td><strong>${esc(s.name)}</strong> <span class="muted">${esc(s.abbr)}</span></td>
          <td>${s.pop.toFixed(2)}</td>
          <td>${fmtMoney(s.gdp)}</td>
          <td>${fmtMoney(gdpPerCapita(s))}</td>
          <td>${fmtMoney(s.income)}</td>
        </tr>`).join("") || `<tr><td colspan="6">No state matches “${esc(query)}”. Try another name.</td></tr>`}
      </tbody>
    </table>
    </div>
    ${sourceLine("Population: U.S. Census Bureau, 2024 estimates. GDP: Bureau of Economic Analysis, 2024 (approximate). Income: American Community Survey, 2023 (approximate).")}
  </section>
  <section class="panel">
    <h2>Population of the 10 largest states</h2>
    ${hbarChart(STATES.map((s) => ({ label: s.name, value: s.pop })), { format: (v) => v + "M" })}
  </section>`;
}

export function viewCompare(aName = "California", bName = "Texas") {
  const a = STATES.find((s) => s.name === aName) || STATES[0];
  const b = STATES.find((s) => s.name === bName) || STATES[1];
  const opts = (sel) => STATES.map((s) => `<option ${s.name === sel ? "selected" : ""}>${esc(s.name)}</option>`).join("");
  const metrics = [
    { label: "Population (millions)", av: a.pop, bv: b.pop, fmt: (v) => v.toFixed(2) + "M" },
    { label: "GDP ($ billions)", av: a.gdp, bv: b.gdp, fmt: (v) => "$" + v.toLocaleString("en-US") + "B" },
    { label: "GDP per capita", av: gdpPerCapita(a), bv: gdpPerCapita(b), fmt: (v) => fmtMoney(v) },
    { label: "Median household income", av: a.income, bv: b.income, fmt: (v) => fmtMoney(v) },
  ];
  const maxV = Math.max(...metrics.flatMap((m) => [m.av, m.bv]));
  return `
  <section class="hero">
    <p class="eyebrow">Compare</p>
    <h1>Two states, side by side</h1>
    <p class="lede">Pick any two of the ten largest states and compare
    their population, output and incomes.</p>
  </section>
  <section class="panel">
    <div class="toolbar">
      <label>State A
        <select id="cmp-a">${opts(a.name)}</select>
      </label>
      <label>State B
        <select id="cmp-b">${opts(b.name)}</select>
      </label>
    </div>
    ${metrics.map((m) => {
      const mMax = Math.max(m.av, m.bv);
      return `
      <div class="cmp-row">
        <div class="cmp-label">${esc(m.label)}</div>
        <div class="cmp-bars">
          <div class="cmp-bar"><span style="width:${(m.av / mMax * 100).toFixed(1)}%"></span><b>${esc(m.fmt(m.av))}</b></div>
          <div class="cmp-bar b"><span style="width:${(m.bv / mMax * 100).toFixed(1)}%"></span><b>${esc(m.fmt(m.bv))}</b></div>
        </div>
        <div class="cmp-names"><span>${esc(a.name)}</span><span>${esc(b.name)}</span></div>
      </div>`;}).join("")}
    ${sourceLine("Population: U.S. Census Bureau, 2024 estimates. GDP: Bureau of Economic Analysis, 2024 (approximate). Income: American Community Survey, 2023 (approximate).")}
  </section>`;
}
