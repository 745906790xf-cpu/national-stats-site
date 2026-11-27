// China by Numbers — hand-rolled SVG charts.
// No library: each function takes plain data and returns an SVG string with
// axes, gridlines and value labels drawn in. Charts scale to their container
// through viewBox, so the same markup serves desktop and phone widths.

window.CNB_CHARTS = (function () {
  'use strict';

  var INK = '#22303a';
  var FAINT = '#8a949c';
  var GRID = '#e4ddcb';
  var PALETTE = ['#17456b', '#c2502e', '#2e7d6b', '#d9a441', '#5b7fa6', '#8c4a6e'];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  }

  function fmt(v, digits) {
    var n = Number(v).toFixed(digits == null ? 0 : digits);
    return n.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  // Vertical bars. series: [{label, values:[..], color}] sharing categories.
  function barChart(categories, series, opts) {
    opts = opts || {};
    var W = 720, H = 340, padL = 52, padR = 14, padT = 26, padB = 34;
    var iw = W - padL - padR, ih = H - padT - padB;
    var max = 0;
    series.forEach(function (s) { s.values.forEach(function (v) { if (v > max) max = v; }); });
    max = opts.max || max * 1.12;
    var out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opts.title || '柱状图') + '">'];
    for (var g = 0; g <= 4; g++) {
      var gy = padT + ih - (ih * g / 4);
      var gv = max * g / 4;
      out.push('<line x1="' + padL + '" y1="' + gy + '" x2="' + (W - padR) + '" y2="' + gy + '" stroke="' + GRID + '"/>');
      out.push('<text x="' + (padL - 8) + '" y="' + (gy + 4) + '" text-anchor="end" font-size="12" fill="' + FAINT + '">' + fmt(gv, opts.axisDigits || 0) + '</text>');
    }
    var slot = iw / categories.length;
    var bw = Math.min(46, slot / (series.length + 0.9));
    categories.forEach(function (cat, i) {
      var cx = padL + slot * i + slot / 2;
      series.forEach(function (s, j) {
        var v = s.values[i];
        var bh = ih * v / max;
        var x = cx + (j - (series.length - 1) / 2) * (bw + 3) - bw / 2;
        out.push('<rect x="' + x.toFixed(1) + '" y="' + (padT + ih - bh).toFixed(1) + '" width="' + bw + '" height="' + bh.toFixed(1) + '" rx="3" fill="' + (s.color || PALETTE[j % PALETTE.length]) + '"/>');
        out.push('<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (padT + ih - bh - 6).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="600" fill="' + INK + '">' + fmt(v, opts.digits || 0) + '</text>');
      });
      out.push('<text x="' + cx + '" y="' + (H - 10) + '" text-anchor="middle" font-size="13" fill="' + INK + '">' + esc(cat) + '</text>');
    });
    if (series.length > 1) {
      var lx = padL;
      series.forEach(function (s, j) {
        out.push('<rect x="' + lx + '" y="2" width="12" height="12" rx="2" fill="' + (s.color || PALETTE[j % PALETTE.length]) + '"/>');
        out.push('<text x="' + (lx + 17) + '" y="13" font-size="12.5" fill="' + INK + '">' + esc(s.label) + '</text>');
        lx += 17 + String(s.label).length * 13 + 26;
      });
    }
    out.push('</svg>');
    return out.join('');
  }

  // Line chart with dots and value labels. lines: [{label, values, color}].
  function lineChart(categories, lines, opts) {
    opts = opts || {};
    var W = 720, H = 320, padL = 52, padR = 18, padT = 24, padB = 34;
    var iw = W - padL - padR, ih = H - padT - padB;
    var min = Infinity, max = -Infinity;
    lines.forEach(function (l) { l.values.forEach(function (v) { if (v < min) min = v; if (v > max) max = v; }); });
    if (opts.min != null) min = opts.min;
    if (opts.max != null) max = opts.max;
    var span = (max - min) || 1;
    min -= span * 0.15; max += span * 0.25;
    function X(i) { return padL + (categories.length === 1 ? iw / 2 : iw * i / (categories.length - 1)); }
    function Y(v) { return padT + ih - ih * (v - min) / (max - min); }
    var out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opts.title || '折线图') + '">'];
    for (var g = 0; g <= 4; g++) {
      var gv = min + (max - min) * g / 4;
      var gy = Y(gv);
      out.push('<line x1="' + padL + '" y1="' + gy + '" x2="' + (W - padR) + '" y2="' + gy + '" stroke="' + GRID + '"/>');
      out.push('<text x="' + (padL - 8) + '" y="' + (gy + 4) + '" text-anchor="end" font-size="12" fill="' + FAINT + '">' + fmt(gv, opts.axisDigits == null ? 1 : opts.axisDigits) + '</text>');
    }
    lines.forEach(function (l, li) {
      var color = l.color || PALETTE[li % PALETTE.length];
      var pts = l.values.map(function (v, i) { return X(i).toFixed(1) + ',' + Y(v).toFixed(1); }).join(' ');
      out.push('<polyline points="' + pts + '" fill="none" stroke="' + color + '" stroke-width="2.6" stroke-linejoin="round"/>');
      l.values.forEach(function (v, i) {
        out.push('<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="4" fill="' + color + '"/>');
        var anchor = i === 0 ? 'start' : (i === l.values.length - 1 ? 'end' : 'middle');
        var lx2 = X(i) + (i === 0 ? 7 : (i === l.values.length - 1 ? -7 : 0));
        out.push('<text x="' + lx2.toFixed(1) + '" y="' + (Y(v) - 10).toFixed(1) + '" text-anchor="' + anchor + '" font-size="12.5" font-weight="600" fill="' + INK + '">' + fmt(v, opts.digits == null ? 1 : opts.digits) + '</text>');
        if (li === 0) out.push('<text x="' + X(i).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="13" fill="' + INK + '">' + esc(categories[i]) + '</text>');
      });
    });
    if (lines.length > 1) {
      var lx = padL;
      lines.forEach(function (l, li) {
        out.push('<rect x="' + lx + '" y="0" width="12" height="12" rx="2" fill="' + (l.color || PALETTE[li % PALETTE.length]) + '"/>');
        out.push('<text x="' + (lx + 17) + '" y="11" font-size="12.5" fill="' + INK + '">' + esc(l.label) + '</text>');
        lx += 17 + String(l.label).length * 13 + 26;
      });
    }
    out.push('</svg>');
    return out.join('');
  }

  // Horizontal proportional bars for shares: rows [{name, share, detail}].
  function shareBars(rows, opts) {
    opts = opts || {};
    var W = 720, rowH = 44, H = rows.length * rowH + 8;
    var labelW = 200, valW = 215, iw = W - labelW - valW;
    var out = ['<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opts.title || '占比条形图') + '">'];
    rows.forEach(function (r, i) {
      var y = i * rowH + 6;
      out.push('<text x="0" y="' + (y + 21) + '" font-size="14" fill="' + INK + '">' + esc(r.name) + '</text>');
      out.push('<rect x="' + labelW + '" y="' + (y + 4) + '" width="' + iw + '" height="20" rx="4" fill="#eee7d6"/>');
      out.push('<rect x="' + labelW + '" y="' + (y + 4) + '" width="' + (iw * r.share / 100).toFixed(1) + '" height="20" rx="4" fill="' + (r.color || PALETTE[i % PALETTE.length]) + '"/>');
      out.push('<text x="' + (labelW + iw + 12) + '" y="' + (y + 21) + '" font-size="14" font-weight="700" fill="' + INK + '">' + esc(r.detail) + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  return { barChart: barChart, lineChart: lineChart, shareBars: shareBars, fmt: fmt };
})();
