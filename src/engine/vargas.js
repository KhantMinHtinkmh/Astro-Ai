import { signIndex, degInSign } from './zodiac.js';

const SIGNS = ['Ar', 'Ta', 'Ge', 'Cn', 'Le', 'Vi', 'Li', 'Sc', 'Sg', 'Cp', 'Aq', 'Pi'];

function part(d, width) {
  return Math.min(Math.floor(d / width), Math.ceil(30 / width) - 1);
}

/** [DESIGNED] D5 and D11 follow the table in the prompt; flagged for a later check. */
export function vargaPosition(lon, division) {
  const s = signIndex(lon);
  const d = degInSign(lon);
  const odd = s % 2 === 0;
  const type = s % 3;
  const elem = s % 4;
  let sign = s;
  let width = 30;
  const N = division;
  if (N === 1) {
    sign = s; width = 30;
  } else if (N === 2) {
    width = 15;
    const second = d >= 15;
    if (odd) sign = second ? 3 : 4;
    else sign = second ? 4 : 3;
  } else if (N === 3) {
    width = 10; sign = (s + 4 * part(d, width)) % 12;
  } else if (N === 4) {
    width = 7.5; sign = (s + 3 * part(d, width)) % 12;
  } else if (N === 5) {
    width = 6;
    const oddMap = [0, 10, 8, 2, 6];
    const evenMap = [1, 5, 11, 9, 7];
    sign = (odd ? oddMap : evenMap)[part(d, width)];
  } else if (N === 6) {
    width = 5; sign = ((odd ? 0 : 6) + part(d, width)) % 12;
  } else if (N === 7) {
    width = 30 / 7; sign = ((odd ? s : (s + 6) % 12) + part(d, width)) % 12;
  } else if (N === 8) {
    width = 3.75; sign = ([0, 8, 4][type] + part(d, width)) % 12;
  } else if (N === 9) {
    width = 30 / 9; sign = ([0, 9, 6, 3][elem] + part(d, width)) % 12;
  } else if (N === 10) {
    width = 3; sign = ((odd ? s : (s + 8) % 12) + part(d, width)) % 12;
  } else if (N === 11) {
    width = 30 / 11; sign = (part(d, width) + s) % 12;
  } else if (N === 12) {
    width = 2.5; sign = (s + part(d, width)) % 12;
  } else if (N === 16) {
    width = 30 / 16; sign = ([0, 4, 8][type] + part(d, width)) % 12;
  } else if (N === 20) {
    width = 1.5; sign = ([0, 8, 4][type] + part(d, width)) % 12;
  } else if (N === 24) {
    width = 1.25; sign = ((odd ? 4 : 3) + part(d, width)) % 12;
  } else if (N === 27) {
    width = 30 / 27; sign = ([0, 3, 6, 9][elem] + part(d, width)) % 12;
  } else if (N === 30) {
    return trimsamsa(s, d, odd);
  } else if (N === 40) {
    width = 0.75; sign = ((odd ? 0 : 6) + part(d, width)) % 12;
  } else if (N === 45) {
    width = 30 / 45; sign = ([0, 4, 8][type] + part(d, width)) % 12;
  } else if (N === 60) {
    width = 0.5; sign = (s + Math.floor(d * 2)) % 12;
  } else {
    throw new Error(`unknown varga ${division}`);
  }
  const k = part(d, width);
  const into = d - k * width;
  const degInVarga = (into / width) * 30;
  return { signIdx: sign, sign: SIGNS[sign], degInVarga };
}

function trimsamsa(s, d, odd) {
  const oddSeg = [[5, 0], [10, 10], [18, 8], [25, 2], [30, 6]];
  const evenSeg = [[5, 1], [12, 5], [20, 11], [25, 9], [30, 7]];
  const segs = odd ? oddSeg : evenSeg;
  let prev = 0;
  for (const [end, sign] of segs) {
    if (d < end || end === 30) {
      const width = end - prev;
      const degInVarga = ((d - prev) / width) * 30;
      return { signIdx: sign, sign: SIGNS[sign], degInVarga: Math.min(29.999999, degInVarga) };
    }
    prev = end;
  }
  return { signIdx: s, sign: SIGNS[s], degInVarga: d };
}

export const VARGA_LIST = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 20, 24, 27, 30, 40, 45, 60];
