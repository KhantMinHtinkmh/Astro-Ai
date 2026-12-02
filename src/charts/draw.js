export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const GLYPH = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const attrs = (o) => Object.entries(o).map(([k, v]) => ` ${k}="${esc(v)}"`).join('');
export const poly = (pts, o = {}) => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}"${attrs(o)}/>`;
export const line = (a, b, o = {}) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"${attrs(o)}/>`;
export const text = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central"${attrs(o)}>${esc(t)}</text>`;
export const centroid = (pts) => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];

export function stack(planets, cx, cy, { perRow = 2, fs = 13, cls = 'pl' } = {}) {
  if (!planets?.length) return '';
  const rows = [];
  for (let i = 0; i < planets.length; i += perRow) rows.push(planets.slice(i, i + perRow));
  const lh = fs * 1.25;
  const y0 = cy - ((rows.length - 1) * lh) / 2;
  return rows.map((r, ri) => {
    const widths = r.map((p) => (String(p.label).length + (p.retro ? 3 : 0) + String(p.deg).length) * fs * 0.55 + 4);
    const total = widths.reduce((a, b) => a + b, 0);
    let x = cx - total / 2;
    return r.map((p, i) => {
      const w = widths[i];
      const node = text(x + w / 2, y0 + ri * lh, `${p.label}${p.retro ? '(ဝ)' : ''} ${p.deg}`, {
        class: `${cls}${p.retro ? ' retro' : ''}${p.transit ? ' transit' : ''}`,
        'data-planet': p.id,
        'font-size': fs,
        fill: p.retro ? 'var(--c-retro)' : (p.transit ? 'var(--c-accent)' : 'var(--c-planet)'),
      });
      x += w;
      return node;
    }).join('');
  }).join('');
}

export const atPos = (model, p) => model.houses[(p - 1 + (model.rotation || 1) - 1) % 12];
const STYLES = new Set(['east-indian', 'north-indian', 'south-indian', 'circular', 'bengali']);
const THEMES = new Set(['classic', 'midnight', 'lavender', 'emerald']);

export function wrap(model, body) {
  const size = model.size || 400;
  const style = STYLES.has(model.style) ? model.style : 'east-indian';
  const theme = THEMES.has(model.theme) ? model.theme : 'classic';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(model.title)}" class="chart chart-${style} chart-theme-${theme}"><title>${esc(model.title)}</title><rect width="${size}" height="${size}" fill="var(--c-card)"/>${body}</svg>`;
}
export const FILL = (on) => (on ? { fill: 'var(--c-lagna-fill)' } : { fill: 'var(--c-card)', 'fill-opacity': 0 });
export const strokeLine = { stroke: 'var(--c-line)', 'stroke-width': 1.6, fill: 'none' };
export { GLYPH };
