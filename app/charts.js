// Hand-rolled SVG charts. No chart library: the whole site stays small and
// loads nothing from the network. Both builders return an SVG string with a
// <title> for accessibility and data labels on every point.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// A vertical bar chart. points: [{label, value, display}], unit shown on the axis.
export function barChart(points, { width = 640, height = 300, unit = '', color = '#0e6b6b', highlight = -1, highlightColor = '#c2410c' } = {}) {
  const padL = 56, padR = 12, padT = 28, padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const max = Math.max(...points.map((p) => p.value)) * 1.08;
  const slot = innerW / points.length;
  const barW = Math.min(64, slot * 0.62);
  let bars = '';
  let labels = '';
  points.forEach((p, i) => {
    const h = (p.value / max) * innerH;
    const x = padL + i * slot + (slot - barW) / 2;
    const y = padT + innerH - h;
    const fill = i === highlight ? highlightColor : color;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}"><title>${esc(p.label)}: ${esc(p.display)}</title></rect>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" class="chart-value">${esc(p.display)}</text>`;
    labels += `<text x="${(padL + i * slot + slot / 2).toFixed(1)}" y="${(padT + innerH + 22).toFixed(1)}" text-anchor="middle" class="chart-label">${esc(p.label)}</text>`;
  });
  const grid = [0, 0.5, 1].map((f) => {
    const y = padT + innerH * (1 - f);
    const v = (max * f).toFixed(0);
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" class="chart-grid"/><text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="chart-label">${v}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart${unit ? ' in ' + esc(unit) : ''}" class="chart-svg">${grid}${bars}${labels}${unit ? `<text x="${padL}" y="16" class="chart-unit">${esc(unit)}</text>` : ''}</svg>`;
}

// A line chart with dots and value labels. points: [{label, value, display}].
export function lineChart(points, { width = 640, height = 300, unit = '', color = '#0e6b6b', dotColor = '#c2410c' } = {}) {
  const padL = 56, padR = 20, padT = 30, padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const vals = points.map((p) => p.value);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = (max - min) * 1.25 || 1;
  const base = min - span * 0.1;
  const x = (i) => padL + (i / (points.length - 1)) * innerW;
  const y = (v) => padT + innerH - ((v - base) / span) * innerH;
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const grid = [0, 0.5, 1].map((f) => {
    const gy = padT + innerH * (1 - f);
    const gv = (base + span * f).toFixed(1);
    return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - padR}" y2="${gy.toFixed(1)}" class="chart-grid"/><text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" class="chart-label">${gv}</text>`;
  }).join('');
  let dots = '';
  points.forEach((p, i) => {
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="5" fill="${dotColor}" stroke="#fff" stroke-width="2"><title>${esc(p.label)}: ${esc(p.display)}</title></circle>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 11).toFixed(1)}" text-anchor="middle" class="chart-value">${esc(p.display)}</text>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${(padT + innerH + 22).toFixed(1)}" text-anchor="middle" class="chart-label">${esc(p.label)}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart${unit ? ' in ' + esc(unit) : ''}" class="chart-svg">${grid}<path d="${line}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${dots}${unit ? `<text x="${padL}" y="16" class="chart-unit">${esc(unit)}</text>` : ''}</svg>`;
}
