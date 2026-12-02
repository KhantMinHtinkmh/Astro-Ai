import { line, text, stack, wrap, FILL, strokeLine } from './draw.js';

const SPOS = [[1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3], [2, 3], [1, 3], [0, 3], [0, 2], [0, 1], [0, 0]];

export function southIndian(model) {
  const asc = model.houses[(model.rotation || 1) - 1].signIdx;
  const S = 100;
  let b = `<rect x="0" y="0" width="400" height="400" stroke="var(--c-line)" stroke-width="1.6" fill="none"/>`
    + line([100, 0], [100, 400], strokeLine) + line([300, 0], [300, 400], strokeLine)
    + line([0, 100], [400, 100], strokeLine) + line([0, 300], [400, 300], strokeLine)
    + line([200, 0], [200, 100], strokeLine) + line([200, 300], [200, 400], strokeLine)
    + line([0, 200], [100, 200], strokeLine) + line([300, 200], [400, 200], strokeLine)
    + `<rect x="101" y="101" width="198" height="198" fill="var(--c-card)" stroke="none"/>`
    + line([100, 100], [300, 100], strokeLine) + line([100, 300], [300, 300], strokeLine)
    + line([100, 100], [100, 300], strokeLine) + line([300, 100], [300, 300], strokeLine);
  for (let s = 0; s < 12; s += 1) {
    const [col, row] = SPOS[s];
    const x = col * S;
    const y = row * S;
    const inSign = model.planets.filter((planet) => planet.signIdx === s);
    b += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="${s === asc ? 'var(--c-lagna-fill)' : 'var(--c-card)'}" fill-opacity="${s === asc ? 1 : 0}" data-sign="${s}" stroke="none"/>`;
    if (s === asc) b += line([x, y], [x + 24, y + 24], { stroke: 'var(--c-asc)', 'stroke-width': 2 });
    b += text(x + S - 12, y + 12, ((s - asc + 12) % 12) + 1, { class: 'signno', 'font-size': 11, fill: 'var(--c-house-no)' });
    b += stack(inSign, x + S / 2, y + S / 2 + 6, { perRow: 2, fs: 12 });
  }
  b += text(200, 200, model.title, { 'font-size': 14, fill: 'var(--c-dim)' });
  return wrap({ ...model, style: model.style }, b);
}

void FILL;
