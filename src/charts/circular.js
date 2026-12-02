import { line, text, wrap, strokeLine, GLYPH, ROMAN } from './draw.js';

/** Keep longitude order and open gaps that are tighter than `gap` degrees. */
export function relax(lons, gap) {
  const idx = lons.map((l, i) => i).sort((a, b) => lons[a] - lons[b]);
  const v = idx.map((i) => lons[i]);
  for (let i = 1; i < v.length; i += 1) {
    if (v[i] - v[i - 1] < gap) v[i] = v[i - 1] + gap;
  }
  if (v.length > 1) {
    const closing = (v[0] + 360) - v[v.length - 1];
    if (closing < gap) {
      const overflow = gap - closing;
      for (let i = 0; i < v.length; i += 1) v[i] -= (overflow * i) / (v.length - 1);
    }
  }
  const out = [];
  idx.forEach((i, k) => { out[i] = ((v[k] % 360) + 360) % 360; });
  return out;
}

export function circular(model) {
  const cx = 200;
  const cy = 200;
  const R = [192, 152, 112, 62];
  const asc = model.ascLon;
  const ang = (lon) => ((180 + (lon - asc)) * Math.PI) / 180;
  const P = (r, lon) => [+(cx + r * Math.cos(ang(lon))).toFixed(2), +(cy - r * Math.sin(ang(lon))).toFixed(2)];
  let b = R.map((r) => `<circle cx="${cx}" cy="${cy}" r="${r}" stroke="var(--c-line)" stroke-width="1.6" fill="none"/>`).join('');
  for (let s = 0; s < 12; s += 1) {
    const lon = s * 30;
    b += line(P(R[0], lon), P(R[1], lon), { stroke: 'var(--c-line-soft)', 'stroke-width': 1 });
    b += text(...P((R[0] + R[1]) / 2, lon + 15), GLYPH[s], { 'font-size': 14, fill: 'var(--c-dim)' });
  }
  model.houses.forEach((h) => {
    b += line(P(R[1], h.cuspLon), P(R[3], h.cuspLon), strokeLine);
    const nextCusp = model.houses[h.n % 12].cuspLon;
    const mid = h.cuspLon + (((nextCusp - h.cuspLon + 360) % 360) / 2);
    b += text(...P((R[1] + R[2]) / 2 + 14, mid), ROMAN[h.n - 1], { 'font-size': 11, fill: 'var(--c-house-no)' });
  });
  const all = model.planets;
  const pos = relax(all.map((p) => p.lon), 9);
  all.forEach((p, i) => {
    const [x, y] = P((R[2] + R[3]) / 2 + 16, pos[i]);
    const [x0, y0] = P(R[2], p.lon);
    b += line([x0, y0], P(R[2] - 6, p.lon), { stroke: 'var(--c-line-soft)' });
    b += text(x, y, `${p.label}${p.retro ? '(ဝ)' : ''} ${p.deg}`, {
      class: `pl${p.retro ? ' retro' : ''}`,
      'font-size': 12,
      'data-planet': p.id,
      fill: p.retro ? 'var(--c-retro)' : 'var(--c-planet)',
    });
  });
  b += text(cx, cy, model.title, { 'font-size': 13, fill: 'var(--c-dim)' });
  return wrap(model, b);
}
