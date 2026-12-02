import { SIGN_LORDS, lordsAt } from './kp-tables.js';

export function norm(lon) {
  const x = Number(lon) % 360;
  return x < 0 ? x + 360 : x;
}

export function signIndex(lon) {
  return Math.floor(norm(lon) / 30) % 12;
}

export function signLord(lonOrIdx) {
  const idx = typeof lonOrIdx === 'number' && lonOrIdx <= 11 && Number.isInteger(lonOrIdx)
    ? lonOrIdx
    : signIndex(lonOrIdx);
  return SIGN_LORDS[idx];
}

export function degInSign(lon) {
  return norm(lon) % 30;
}

export { lordsAt, SIGN_LORDS };
