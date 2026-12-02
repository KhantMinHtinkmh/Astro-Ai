import { poly, line, text, centroid, stack, atPos, wrap, FILL, strokeLine } from './draw.js';

const G = 8;
const C = 128;
const gx = (i) => G + i * C;
export const E = {
  1: [[gx(1), gx(0)], [gx(2), gx(0)], [gx(2), gx(1)], [gx(1), gx(1)]],
  2: [[gx(0), gx(0)], [gx(1), gx(0)], [gx(1), gx(1)]],
  3: [[gx(0), gx(0)], [gx(1), gx(1)], [gx(0), gx(1)]],
  4: [[gx(0), gx(1)], [gx(1), gx(1)], [gx(1), gx(2)], [gx(0), gx(2)]],
  5: [[gx(0), gx(2)], [gx(1), gx(2)], [gx(0), gx(3)]],
  6: [[gx(1), gx(2)], [gx(1), gx(3)], [gx(0), gx(3)]],
  7: [[gx(1), gx(2)], [gx(2), gx(2)], [gx(2), gx(3)], [gx(1), gx(3)]],
  8: [[gx(2), gx(2)], [gx(2), gx(3)], [gx(3), gx(3)]],
  9: [[gx(2), gx(2)], [gx(3), gx(2)], [gx(3), gx(3)]],
  10: [[gx(2), gx(1)], [gx(3), gx(1)], [gx(3), gx(2)], [gx(2), gx(2)]],
  11: [[gx(2), gx(1)], [gx(3), gx(1)], [gx(3), gx(0)]],
  12: [[gx(2), gx(0)], [gx(3), gx(0)], [gx(2), gx(1)]],
};

export function gridFrame() {
  let b = `<rect x="${G}" y="${G}" width="${3 * C}" height="${3 * C}" stroke="var(--c-line)" stroke-width="1.6" fill="none"/>`;
  for (const i of [1, 2]) {
    b += line([gx(i), G], [gx(i), gx(3)], strokeLine) + line([G, gx(i)], [gx(3), gx(i)], strokeLine);
  }
  b += line([gx(0), gx(0)], [gx(1), gx(1)], strokeLine) + line([gx(3), gx(0)], [gx(2), gx(1)], strokeLine)
    + line([gx(0), gx(3)], [gx(1), gx(2)], strokeLine) + line([gx(3), gx(3)], [gx(2), gx(2)], strokeLine);
  return b;
}

export function eastIndian(model) {
  let b = gridFrame();
  for (let p = 1; p <= 12; p += 1) {
    const h = atPos(model, p);
    const pts = E[p];
    const c = centroid(pts);
    b += poly(pts, { ...FILL(p === 1), 'data-house': h.n });
    b += text(c[0], c[1] + (pts.length === 3 ? -22 : -38), h.signIdx + 1, { class: 'signno', 'font-size': 12, fill: 'var(--c-house-no)' });
    b += stack(h.planets, c[0], c[1] + (pts.length === 3 ? 6 : 2), { perRow: pts.length === 3 ? 1 : 2, fs: 12 });
  }
  b += text(gx(1) + C / 2, gx(1) + C / 2, model.title, { 'font-size': 13, fill: 'var(--c-dim)' });
  return wrap(model, b);
}
