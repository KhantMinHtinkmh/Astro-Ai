/** [DESIGNED] Sarodaya letter columns. ဆ and ရ are column 2; ဒ and ဂ are column 3. */
const COLUMNS = [
  'ကခဂဃင',
  'စဆဇဈဉ',
  'ဋဌဍဎဏ',
  'တထဒဓန',
  'ပဖဗဘမ',
  'ယရလဝသ',
  'ဟဠအ',
];

export function letterValue(ch) {
  const groups = [
    ['က', 'ခ', 'ဂ', 'ဃ', 'င'],
    ['စ', 'ဆ', 'ဇ', 'ဈ', 'ဉ'],
    ['ဋ', 'ဌ', 'ဍ', 'ဎ', 'ဏ'],
    ['တ', 'ထ', 'ဒ', 'ဓ', 'န'],
    ['ပ', 'ဖ', 'ဗ', 'ဘ', 'မ'],
    ['ယ', 'ရ', 'လ', 'ဝ', 'သ'],
    ['ဟ', 'ဠ', 'အ'],
  ];
  for (const group of groups) {
    const index = group.indexOf(ch);
    if (index >= 0) return (index % 5) + 1;
  }
  return null;
}

const MY_DIGIT = { '၀': '0', '၁': '1', '၂': '2', '၃': '3', '၄': '4', '၅': '5', '၆': '6', '၇': '7', '၈': '8', '၉': '9' };

export function parseValues(text) {
  return String(text || '').replace(/[၀-၉]/g, (ch) => MY_DIGIT[ch]).match(/\d/g)?.map(Number) || [];
}

export function sarodaya({ vowelId, letterValues = [], sign, deg, min }) {
  const sum = letterValues.reduce((total, n) => total + Number(n), 0);
  const moon = (Number(sign) || 0) * 30 + Number(deg || 0) + Number(min || 0) / 60;
  return {
    vowelId,
    sum,
    moon,
    cards: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ n, value: (sum + n + Math.floor(moon)) % 8 })),
    verdict: sum % 2 === 0 ? 'even' : 'odd',
  };
}

export const SARODAYA_COLUMNS = COLUMNS;
