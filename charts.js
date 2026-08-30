/* Tiny dependency-free SVG charts used by the dashboard pages.
   Each function returns an SVG string you can drop into innerHTML. */
const Charts = (() => {
  const BRAND = "#4a6bff", BRAND2 = "#31c9a8", MUTED = "#9aa4bd", GRID = "#e4e8f2";

  function bars(data, { height = 180, color = BRAND } = {}) {
    const max = Math.max(1, ...data.map((d) => d.value));
    const n = data.length;
    const bw = 100 / n;
    let barsSvg = "", labels = "";
    data.forEach((d, i) => {
      const h = (d.value / max) * 82;
      const x = i * bw + bw * 0.2;
      const w = bw * 0.6;
      barsSvg += `<rect x="${x}" y="${90 - h}" width="${w}" height="${h}" rx="1.4" fill="${color}"><title>${d.label}: ${d.value}</title></rect>`;
      labels += `<text x="${x + w / 2}" y="98" font-size="3.4" text-anchor="middle" fill="${MUTED}">${d.label}</text>`;
    });
    return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%;height:${height}px">
      <line x1="0" y1="90" x2="100" y2="90" stroke="${GRID}" stroke-width="0.4"/>${barsSvg}${labels}</svg>`;
  }

  function line(values, { height = 180, color = BRAND, fill = true } = {}) {
    const max = Math.max(1, ...values), min = Math.min(0, ...values);
    const n = values.length;
    const pts = values.map((v, i) => {
      const x = (i / (n - 1)) * 100;
      const y = 88 - ((v - min) / (max - min || 1)) * 78;
      return [x, y];
    });
    const path = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(2) + " " + p[1].toFixed(2)).join(" ");
    const area = `${path} L 100 90 L 0 90 Z`;
    return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%;height:${height}px">
      <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${color}" stop-opacity="0.25"/><stop offset="1" stop-color="${color}" stop-opacity="0"/>
      </linearGradient></defs>
      ${fill ? `<path d="${area}" fill="url(#lg)"/>` : ""}
      <path d="${path}" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  function donut(segments, { size = 160 } = {}) {
    const total = segments.reduce((s, x) => s + x.value, 0) || 1;
    const R = 16, C = 2 * Math.PI * R;
    let offset = 0, circles = "";
    segments.forEach((s) => {
      const frac = s.value / total;
      const len = frac * C;
      circles += `<circle cx="21" cy="21" r="${R}" fill="none" stroke="${s.color}" stroke-width="6"
        stroke-dasharray="${len} ${C - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 21 21)"><title>${s.label}: ${s.value}</title></circle>`;
      offset += len;
    });
    return `<svg viewBox="0 0 42 42" style="width:${size}px;height:${size}px">${circles}
      <text x="21" y="22" font-size="6" text-anchor="middle" fill="var(--ink)" font-weight="700">${total}</text></svg>`;
  }

  const palette = ["#4a6bff", "#31c9a8", "#e5a11a", "#e5484d", "#8b5cf6", "#ec4899"];
  return { bars, line, donut, palette };
})();
