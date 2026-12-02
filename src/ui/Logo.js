import { svgEl } from '../core/dom.js';

/** Original mark: a crescent over a small pagoda triangle. */
export function Logo(size = 56) {
  const svg = svgEl('svg', {
    width: size, height: size, viewBox: '0 0 64 64', role: 'img', 'aria-label': 'logo',
  });
  svg.append(svgEl('circle', { cx: 32, cy: 32, r: 30, fill: 'none', stroke: 'var(--gold)', 'stroke-width': 2 }));
  svg.append(svgEl('path', { d: 'M38 16a16 16 0 1 0 10 26 13 13 0 0 1-10-26z', fill: 'var(--gold)' }));
  svg.append(svgEl('path', { d: 'M32 40 L40 52 H24 Z', fill: 'var(--indigo-700)' }));
  return svg;
}
