import { text, centroid, stack, wrap, FILL, poly } from './draw.js';
import { E, gridFrame } from './east-indian.js';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const G = 8;
const C = 128;
const gx = (i) => G + i * C;

export function bengali(model) {
  const asc = model.houses[(model.rotation || 1) - 1].signIdx;
  let b = gridFrame();
  for (let p = 1; p <= 12; p += 1) {
    const signIdx = p - 1;
    const pts = E[p];
    const c = centroid(pts);
    const inSign = model.planets.filter((planet) => planet.signIdx === signIdx);
    b += poly(pts, { ...FILL(signIdx === asc), 'data-sign': signIdx });
    b += text(c[0], c[1] + (pts.length === 3 ? -22 : -38), ROMAN[(signIdx - asc + 12) % 12], { class: 'signno', 'font-size': 11, fill: 'var(--c-house-no)' });
    b += stack(inSign, c[0], c[1] + (pts.length === 3 ? 6 : 2), { perRow: pts.length === 3 ? 1 : 2, fs: 12 });
  }
  b += text(gx(1) + C / 2, gx(1) + C / 2, model.title, { 'font-size': 13, fill: 'var(--c-dim)' });
  return wrap(model, b);
}
