const PYTH = {};
'AJS'.split('').forEach((ch) => { PYTH[ch] = 1; });
'BKT'.split('').forEach((ch) => { PYTH[ch] = 2; });
'CLU'.split('').forEach((ch) => { PYTH[ch] = 3; });
'DMV'.split('').forEach((ch) => { PYTH[ch] = 4; });
'ENW'.split('').forEach((ch) => { PYTH[ch] = 5; });
'FOX'.split('').forEach((ch) => { PYTH[ch] = 6; });
'GPY'.split('').forEach((ch) => { PYTH[ch] = 7; });
'HQZ'.split('').forEach((ch) => { PYTH[ch] = 8; });
'IR'.split('').forEach((ch) => { PYTH[ch] = 9; });
const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

export function reduce(n, keepMasters = false) {
  let value = Math.abs(Math.trunc(Number(n)));
  const master = (x) => keepMasters && (x === 11 || x === 22 || x === 33);
  while (value > 9 && !master(value)) {
    value = String(value).split('').reduce((sum, digit) => sum + Number(digit), 0);
  }
  return value;
}

export function loShuRows(counts) {
  const layout = [[3, 6, 9], [2, 5, 8], [1, 4, 7]];
  return layout.map((row) => row.map((digit) => (counts[digit] ? String(digit).repeat(counts[digit]) : '')));
}

function digitCounts(dob) {
  const counts = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  for (const ch of dob.replace(/\D/g, '')) counts[ch] += 1;
  return counts;
}

function letters(name) {
  return String(name || '').toUpperCase().replace(/[^A-Z]/g, '').split('');
}

export function numerologyCalc({ dob, name = '', forecastYear, system = 'pythagorean' }) {
  const [year, month, day] = dob.split('-').map(Number);
  const counts = digitCounts(`${String(day).padStart(2, '0')}${String(month).padStart(2, '0')}${year}`);
  const dayR = reduce(day, true);
  const monthR = reduce(month, true);
  const yearR = reduce(String(year).split('').reduce((s, d) => s + Number(d), 0), true);
  const lifePath = reduce(reduce(day, true) + reduce(month, true) + reduce(String(year).split('').reduce((s, d) => s + Number(d), 0), true), true);
  const chars = letters(name);
  const values = chars.map((ch) => PYTH[ch] || 0);
  const expression = reduce(values.reduce((s, n) => s + n, 0), true);
  const soul = reduce(chars.filter((ch) => VOWELS.has(ch)).reduce((s, ch) => s + PYTH[ch], 0), true);
  const personality = reduce(chars.filter((ch) => !VOWELS.has(ch)).reduce((s, ch) => s + PYTH[ch], 0), true);
  const m = reduce(month);
  const d = reduce(day);
  const y = reduce(String(year).split('').reduce((s, digit) => s + Number(digit), 0));
  const pinnacles = [reduce(m + d), reduce(d + y), 0, reduce(m + y)];
  pinnacles[2] = reduce(pinnacles[0] + pinnacles[1]);
  const lifeReduced = reduce(lifePath);
  const ages = [36 - lifeReduced, 36 - lifeReduced + 9, 36 - lifeReduced + 18, null];
  const challenges = [Math.abs(m - d), Math.abs(d - y), 0, Math.abs(m - y)];
  challenges[2] = Math.abs(challenges[0] - challenges[1]);
  const personalYear = reduce(reduce(day) + reduce(month) + reduce(forecastYear));
  const arrows = ['1-2-3', '4-5-6', '7-8-9', '1-4-7', '2-5-8', '3-6-9', '1-5-9', '3-5-7'];
  const present = arrows.filter((arrow) => arrow.split('-').every((digit) => counts[digit] > 0));
  const missing = arrows.filter((arrow) => arrow.split('-').every((digit) => counts[digit] === 0));
  const planes = {
    mental: [3, 6, 9].reduce((s, digit) => s + counts[digit], 0),
    emotional: [2, 5, 8].reduce((s, digit) => s + counts[digit], 0),
    physical: [1, 4, 7].reduce((s, digit) => s + counts[digit], 0),
  };
  return {
    input: { dob, name, forecastYear, system },
    dobGrid: { rows: loShuRows(counts), counts },
    zeros: counts[0],
    ruling_dayReduced: reduce(day),
    conductor_fullDateReduced: reduce(Object.entries(counts).reduce((s, [digit, n]) => s + Number(digit) * n, 0)),
    lifePath,
    expression,
    soulUrge: soul,
    personality,
    personalYear,
    pinnacles: pinnacles.map((value, index) => ({ n: index + 1, value, untilAge: ages[index] })),
    challenges,
    arrowsPresent: present,
    arrowsMissing: missing,
    planes,
    nameValues: values,
  };
}

export function buildSections(result) {
  return [
    { id: 'grid', titleKey: 'num.card', kind: 'grid', data: result.dobGrid },
    { id: 'life', titleKey: 'num.headline', kind: 'number', data: result.lifePath },
    { id: 'name', titleKey: 'num.badge.name', kind: 'name', data: { expression: result.expression, soul: result.soulUrge, personality: result.personality } },
    { id: 'year', titleKey: 'num.year', kind: 'number', data: result.personalYear },
    { id: 'arrows', titleKey: 'num.arrow.159', kind: 'arrows', data: result.arrowsPresent },
    { id: 'planes', titleKey: 'num.plane.mental', kind: 'planes', data: result.planes },
    { id: 'pinnacles', titleKey: 'num.nav', kind: 'pinnacles', data: result.pinnacles },
  ];
}
