/** Burmese calendar from the published solar-year and lunar-month constants. [DESIGNED assembly of those equations] */

const SY = 1577917828 / 4320000;
const LM = 1577917828 / 53433336;
const MO = 1954168.050623;

const MONTHS = {
  0: 'ပထမဝါဆို',
  1: 'တန်ခူး',
  2: 'ကဆုန်',
  3: 'နယုန်',
  4: 'ဝါဆို',
  5: 'ဝါခေါင်',
  6: 'တော်သလင်း',
  7: 'သီတင်းကျွတ်',
  8: 'တန်ဆောင်မုန်း',
  9: 'နတ်တော်',
  10: 'ပြာသို',
  11: 'တပို့တွဲ',
  12: 'တပေါင်း',
};

function mod(x, y) {
  return x - y * Math.floor(x / y);
}

export function gregorianToJd(year, month, day) {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

export function jdToGregorian(jdn) {
  let l = jdn + 68569;
  const n = Math.floor((4 * l) / 146097);
  l -= Math.floor((146097 * n + 3) / 4);
  const i = Math.floor((4000 * (l + 1)) / 1461001);
  l = l - Math.floor((1461 * i) / 4) + 31;
  const j = Math.floor((80 * l) / 2447);
  const day = l - Math.floor((2447 * j) / 80);
  l = Math.floor(j / 11);
  const month = j + 2 - 12 * l;
  const year = 100 * (n - 49) + i + l;
  return { y: year, m: month, d: day };
}

function era(my) {
  if (my >= 1312) return { NM: 8, WO: -0.5, wte: { 1344: 1, 1345: 0 }, fme: { 1377: 1 } };
  if (my >= 1217) return { NM: 4, WO: -1, wte: { 1263: 1, 1264: 0 }, fme: { 1234: 1, 1261: -1 } };
  return { NM: -1, WO: my >= 1100 ? -0.85 : -1.1, wte: {}, fme: {}, metonic: true };
}

export function chkWatat(my) {
  const rule = era(my);
  const TA = (SY / 12 - LM) * (12 - rule.NM);
  let ed = mod(SY * (my + 3739), LM);
  if (ed < TA) ed += LM;
  let fm = Math.round(SY * my + MO - ed + 4.5 * LM + rule.WO);
  let watat = 0;
  if (!rule.metonic) {
    const TW = LM - (SY / 12 - LM) * rule.NM;
    watat = ed >= TW ? 1 : 0;
  } else {
    watat = (my * 7 + 2) % 19;
    if (watat < 0) watat += 19;
    watat = Math.floor(watat / 12);
  }
  if (rule.wte[my] != null) watat = rule.wte[my];
  if (watat && rule.fme[my]) fm += rule.fme[my];
  return { watat, fm, ed };
}

export function yearInfo(my) {
  let yd = 0;
  const current = chkWatat(my);
  let myt = current.watat;
  let previous;
  do {
    yd += 1;
    previous = chkWatat(my - yd);
  } while (previous.watat === 0 && yd < 3);
  let fm;
  if (myt) {
    const nd = (current.fm - previous.fm) % 354;
    myt = Math.floor(nd / 31) + 1;
    fm = current.fm;
  } else fm = previous.fm + 354 * yd;
  return { myt, tg1: previous.fm + 354 * yd - 102, fm };
}

export function toMyanmar(year, month, day) {
  const jdn = gregorianToJd(year, month, day);
  const meYear = Math.floor((jdn - 0.5 - MO) / SY);
  const info = yearInfo(meYear);
  let dd = jdn - info.tg1 + 1;
  const common = info.myt === 0 ? 1 : 0;
  const big = info.myt === 2 ? 1 : 0;
  const length = 354 + 30 * (1 - common) + big;
  let phase = Math.floor((dd - 1) / length);
  if (phase > 0) dd -= phase * length;
  if (dd < 1) dd += length;
  const a = Math.floor((dd + 423) / 512);
  let monthNo = Math.floor((dd - a * big + 30 * a * common + 29.26) / 29.544);
  const e = Math.floor((monthNo + 12) / 16);
  const f = Math.floor((monthNo + 11) / 16);
  const dayOfMonth = dd - Math.floor(29.544 * monthNo - 29.26) - big * e + 30 * common * f;
  monthNo = monthNo + 3 * f - 4 * e;
  const weekday = (jdn + 1) % 7;
  return {
    meYear,
    monthNo,
    monthName: MONTHS[monthNo] || '',
    dayOfMonth,
    moonPhase: dayOfMonth <= 15 ? 'waxing' : 'waning',
    dayOfWeek: weekday,
    isWatat: info.myt > 0,
    yearType: info.myt,
  };
}

export function thingyan(gregYear) {
  const my = gregYear - 638;
  const atat = SY * my + MO;
  const span = my >= 1312 ? 2.169918982 : 2.1675;
  const akya = atat - span;
  const day = (jd) => jdToGregorian(Math.floor(jd));
  return {
    akyo: day(akya - 1),
    akya: day(akya),
    akyat: day(akya + 1),
    atat: day(atat),
    newYear: day(atat + 1),
    meYear: my,
  };
}

export function monthGrid(year, month) {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells = [];
  for (let day = 1; day <= days; day += 1) {
    cells.push({ day, myanmar: toMyanmar(year, month, day), weekday: first.getUTCDay() });
  }
  return cells;
}

export const MONTH_NAMES = MONTHS;
