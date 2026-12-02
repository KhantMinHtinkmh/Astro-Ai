import { svgEl } from '../core/dom.js';

const PATHS = {
  back: 'M15 6 L9 12 L15 18',
  close: 'M7 7 L17 17 M17 7 L7 17',
  bell: 'M6 16h12l-1.2-2.2V10a4.8 4.8 0 0 0-9.6 0v3.8L6 16z M10 18a2 2 0 0 0 4 0',
  wallet: 'M4 8h16v10H4z M4 8l2-3h12 M16 13h3',
  card: 'M4 7h16v10H4z M4 11h16',
  user: 'M12 12a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z M5.5 19c1.2-2.4 3.4-3.6 6.5-3.6s5.3 1.2 6.5 3.6',
  home: 'M4 11 L12 4 L20 11 V20 H15 V14 H9 V20 H4 Z',
  camera: 'M8 8h2l1-2h2l1 2h2a2 2 0 0 1 2 2v7H6V10a2 2 0 0 1 2-2z M12 16a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8z',
  doc: 'M7 3h7l4 4v14H7z M14 3v5h5',
  search: 'M11 17a6 6 0 1 0 0-12 6 6 0 0 0 0 12z M16 16l4 4',
  'chevron-down': 'M6 9l6 6 6-6',
  'chevron-right': 'M9 6l6 6-6 6',
  'chevron-up': 'M6 15l6-6 6 6',
  clock: 'M12 7v5l3 2 M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z',
  calendar: 'M5 6h14v13H5z M5 10h14 M8 4v4 M16 4v4',
  pin: 'M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z M12 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  key: 'M8 15a4 4 0 1 1 0-8 4 4 0 0 1 0 8z M11.5 12H20v2.5h-2V17h-2.2',
  gift: 'M4 11h16v9H4z M12 11v9 M4 11c0-2 2-4 4-2 1 1 4 2 4 2s3-1 4-2c2-2 4 0 4 2',
  book: 'M5 5h6a3 3 0 0 1 3 3v11H8a3 3 0 0 0-3 3z M19 5h-6a3 3 0 0 0-3 3v11h6a3 3 0 0 1 3 3z',
  download: 'M12 4v10 M8 10l4 4 4-4 M5 19h14',
  refresh: 'M19 12a7 7 0 1 1-2-4.9 M19 5v5h-5',
  check: 'M5 12l5 5 9-10',
  cross: 'M7 7l10 10 M17 7L7 17',
  lock: 'M8 11V8a4 4 0 0 1 8 0v3 M7 11h10v9H7z',
  sparkle: 'M12 3l1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4z',
  eye: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  'eye-off': 'M4 4l16 16 M9.5 9.7A3 3 0 0 0 14.3 14.5 M6 7.5C3.8 9.2 2 12 2 12s4 6 10 6c1.6 0 3-.4 4.2-1 M10 6.2C10.6 6.1 11.3 6 12 6c6 0 10 6 10 6s-.7 1.1-2 2.3',
  plus: 'M12 5v14 M5 12h14',
  minus: 'M5 12h14',
  grid: 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
  swap: 'M7 8h11l-3-3 M17 16H6l3 3',
  crown: 'M4 17h16v2H4z M5 17l2-8 5 5 5-5 2 8',
  moon: 'M15 4a7 7 0 1 0 5 12 6 6 0 0 1-5-12z',
};

export function Icon(name, size = 22) {
  const svg = svgEl('svg', {
    width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  });
  const d = PATHS[name] || PATHS.sparkle;
  for (const part of d.split(/(?=M)/).filter(Boolean)) {
    svg.append(svgEl('path', { d: part.trim() }));
  }
  return svg;
}

export const ICON_NAMES = Object.keys(PATHS);
