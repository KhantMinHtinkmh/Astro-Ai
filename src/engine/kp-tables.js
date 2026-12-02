/** KP sub and sub-sub tables in 1/3-arc-second units. Boundaries are integers. */

export const ORDER = ['Ke', 'Ve', 'Su', 'Mo', 'Ma', 'Ra', 'Ju', 'Sa', 'Me'];
export const YEARS = { Ke: 7, Ve: 20, Su: 6, Mo: 10, Ma: 7, Ra: 18, Ju: 16, Sa: 19, Me: 17 };
export const SIGN_LORDS = ['Ma', 'Ve', 'Me', 'Mo', 'Su', 'Me', 'Ve', 'Ma', 'Ju', 'Sa', 'Sa', 'Ju'];

const U = 3;
const NK = 48000 * U;
const SIGN = 108000 * U;
const CIRCLE = 360 * 3600 * U;

function pushSplit(rows, a, b, extra) {
  let x = a;
  while (x < b) {
    const signEnd = (Math.floor(x / SIGN) + 1) * SIGN;
    const y = Math.min(b, signEnd);
    rows.push({ a: x, b: y, ...extra });
    x = y;
  }
}

export function buildTables() {
  const subs = [];
  const subsubs = [];
  for (let n = 0; n < 27; n += 1) {
    const star = ORDER[n % 9];
    const startIdx = n % 9;
    let local = 0;
    for (let k = 0; k < 9; k += 1) {
      const sub = ORDER[(startIdx + k) % 9];
      const width = 1200 * YEARS[sub];
      const a = n * NK + local;
      const b = a + width;
      const before = subs.length;
      pushSplit(subs, a, b, { star, sub, nak: n + 1 });
      // Sub-subs are generated on the unsplit span, then split at sign boundaries.
      const subIdx = ORDER.indexOf(sub);
      let inner = 0;
      for (let s = 0; s < 9; s += 1) {
        const ss = ORDER[(subIdx + s) % 9];
        const sw = 10 * YEARS[sub] * YEARS[ss];
        pushSplit(subsubs, a + inner, a + inner + sw, { star, sub, ss, nak: n + 1 });
        inner += sw;
      }
      if (subs.length === before) throw new Error('empty sub');
      local += width;
    }
  }
  if (subs.at(-1).b !== CIRCLE || subsubs.at(-1).b !== CIRCLE) {
    throw new Error(`table did not close: ${subs.at(-1).b} ${subsubs.at(-1).b} ${CIRCLE}`);
  }
  return { subs, subsubs, circle: CIRCLE };
}

let cached;
export function tables() {
  if (!cached) cached = buildTables();
  return cached;
}

export function unitsPerDegree() {
  return 3600 * U;
}

export function lonToUnits(lon) {
  let x = Number(lon) % 360;
  if (x < 0) x += 360;
  if (x === 0 && Number(lon) !== 0 && Math.abs(Number(lon)) >= 360) x = 0;
  // 360 maps to 0. Near-360 values stay in the last row.
  // Floor keeps 359.99999 inside the last row. Exact degrees are integers in these units.
  const units = Math.floor(x * 3600 * U + 1e-8);
  return units >= CIRCLE ? 0 : units;
}

function findRow(rows, units) {
  let lo = 0;
  let hi = rows.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const row = rows[mid];
    if (units < row.a) hi = mid - 1;
    else if (units >= row.b) lo = mid + 1;
    else return mid;
  }
  return units <= 0 ? 0 : rows.length - 1;
}

export function lordsAt(lonDeg) {
  const { subs, subsubs } = tables();
  const units = lonToUnits(lonDeg);
  const subIndex = findRow(subs, units);
  const ssIndex = findRow(subsubs, units);
  const sub = subs[subIndex];
  const ss = subsubs[ssIndex];
  const signIdx = Math.floor((units / SIGN)) % 12;
  return {
    sign: SIGN_LORDS[signIdx],
    signIdx,
    star: sub.star,
    sub: sub.sub,
    subSub: ss.ss,
    nakshatra: sub.nak,
    subNo: subIndex + 1,
    subSubNo: ssIndex + 1,
  };
}

export function rowStartDeg(subNo) {
  const { subs } = tables();
  const row = subs[subNo - 1];
  return row.a / (3600 * U);
}

export function subSubStartDeg(subSubNo) {
  const { subsubs } = tables();
  return subsubs[subSubNo - 1].a / (3600 * U);
}

export function formatUnits(units) {
  const arc = units / U;
  const deg = Math.floor(arc / 3600);
  const min = Math.floor((arc % 3600) / 60);
  const sec = Math.round(arc % 60);
  return { deg, min, sec };
}
