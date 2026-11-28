// Small dependency-free SVG charts for StatAtlas. Every chart is drawn
// from the data in data.js, so the numbers on screen are the numbers in
// the file. Colours are the site's palette; text stays readable at
// screenshot size.

const PALETTE = ["#1d4ed8", "#0e7490", "#15803d", "#b45309", "#be185d", "#6d28d9", "#a16207", "#0f766e", "#9f1239", "#365314"];

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

// Round gridline values (0, 10, 20, 30 … or 0, 50, 100 …) between min
// and max, about `count` of them.
function niceTicks(min, max, count = 5) {
  const span = max - min || 1;
  const raw = span / (count - 1);
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10) * mag;
  const ticks = [];
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) {
    ticks.push(Math.round(v * 1e9) / 1e9);
  }
  return { ticks, step };
}

// Anchor a point's value label so it never runs off the chart's edge.
function labelAnchor(x, width) {
  if (x > width - 52) return "end";
  if (x < 52) return "start";
  return "middle";
}

// Vertical bar chart. points: [{label, value}], valueLabel formats a value.
export function barChart(points, { width = 640, height = 260, format = (v) => String(v), unit = "" } = {}) {
  const padL = 48, padB = 28, padT = 20;
  const max = Math.max(...points.map((p) => p.value));
  const iw = width - padL - 8;
  const ih = height - padT - padB;
  const bw = iw / points.length;
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart${unit ? " in " + esc(unit) : ""}">`;
  const { ticks } = niceTicks(0, max);
  for (const v of ticks) {
    const y = padT + ih - (v / max) * ih;
    s += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - 8}" y2="${y.toFixed(1)}" stroke="#e2e8f0"/>`;
    s += `<text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${esc(format(v))}</text>`;
  }
  // Baseline.
  s += `<line x1="${padL}" y1="${padT + ih}" x2="${width - 8}" y2="${padT + ih}" stroke="#cbd5e1"/>`;
  points.forEach((p, i) => {
    const h = (p.value / max) * ih;
    const x = padL + i * bw + bw * 0.18;
    const w = bw * 0.64;
    const y = padT + ih - h;
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${PALETTE[i % PALETTE.length]}"/>`;
    s += `<text x="${(x + w / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">${esc(format(p.value))}</text>`;
    s += `<text x="${(x + w / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#475569">${esc(p.label)}</text>`;
  });
  return s + "</svg>";
}

// Horizontal bar chart. points: [{label, value}].
export function hbarChart(points, { width = 640, rowH = 34, format = (v) => String(v) } = {}) {
  const padL = 150;
  const height = points.length * rowH + 16;
  const max = Math.max(...points.map((p) => p.value));
  const iw = width - padL - 70;
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Horizontal bar chart">`;
  points.forEach((p, i) => {
    const y = 8 + i * rowH;
    const w = (p.value / max) * iw;
    s += `<text x="${padL - 8}" y="${y + rowH / 2 + 4}" text-anchor="end" font-size="12" fill="#0f172a">${esc(p.label)}</text>`;
    s += `<rect x="${padL}" y="${y + 5}" width="${w.toFixed(1)}" height="${rowH - 12}" rx="3" fill="${PALETTE[i % PALETTE.length]}"/>`;
    s += `<text x="${padL + w + 8}" y="${y + rowH / 2 + 4}" font-size="12" font-weight="600" fill="#0f172a">${esc(format(p.value))}</text>`;
  });
  return s + "</svg>";
}

// Line chart with points. points: [{label, value}].
export function lineChart(points, { width = 640, height = 260, format = (v) => String(v), unit = "" } = {}) {
  const padL = 48, padB = 28, padT = 16, padR = 12;
  const vals = points.map((p) => p.value);
  let min = Math.min(...vals), max = Math.max(...vals);
  if (min === max) { min -= 1; max += 1; }
  const pad = (max - min) * 0.12;
  min -= pad; max += pad;
  const iw = width - padL - padR;
  const ih = height - padT - padB;
  const x = (i) => padL + (i / (points.length - 1)) * iw;
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart${unit ? " in " + esc(unit) : ""}">`;
  const { ticks } = niceTicks(min, max);
  for (const v of ticks) {
    const gy = y(v);
    s += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - padR}" y2="${gy.toFixed(1)}" stroke="#e2e8f0"/>`;
    s += `<text x="${padL - 6}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${esc(format(v))}</text>`;
  }
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  s += `<path d="${d}" fill="none" stroke="#1d4ed8" stroke-width="2.5" stroke-linejoin="round"/>`;
  points.forEach((p, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4" fill="#1d4ed8" stroke="#fff" stroke-width="1.5"/>`;
    if (i % 2 === 0 || i === points.length - 1) {
      s += `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="${labelAnchor(x(i), width)}" font-size="11" font-weight="600" fill="#0f172a">${esc(format(p.value))}</text>`;
    }
    s += `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#475569">${esc(p.label)}</text>`;
  });
  return s + "</svg>";
}

// Donut chart for shares. points: [{label, value}] with values summing to ~100.
export function donutChart(points, { size = 260 } = {}) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, ir = r * 0.58;
  const total = points.reduce((a, p) => a + p.value, 0);
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Share chart">`;
  let a0 = -Math.PI / 2;
  points.forEach((p, i) => {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    s += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${ir},${ir} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${PALETTE[i % PALETTE.length]}"/>`;
    a0 = a1;
  });
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">100%</text>`;
  s += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#64748b">of GDP</text>`;
  return s + "</svg>";
}
