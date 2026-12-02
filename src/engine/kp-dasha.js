import { ORDER, YEARS } from './kp-tables.js';
import { utcMillis } from './time.js';

const DAY_MS = 86400000;

export function birthBalance(moonLon) {
  const nak = 40 / 3;
  const index = Math.floor(moonLon / nak);
  const lord = ORDER[index % 9];
  const fraction = (moonLon - index * nak) / nak;
  const years = (1 - fraction) * YEARS[lord];
  return { nakshatra: index + 1, lord, fraction, years };
}

function addYears(ms, years, yearLen) {
  return ms + years * yearLen * DAY_MS;
}

function clipPeriods(lord, fullStart, fullYears, clipStart, clipEnd, yearLen) {
  const idx = ORDER.indexOf(lord);
  const fullMs = fullYears * yearLen * DAY_MS;
  let cursor = fullStart;
  const rows = [];
  for (let i = 0; i < 9; i += 1) {
    const sub = ORDER[(idx + i) % 9];
    const len = fullMs * (YEARS[sub] / 120);
    const end = cursor + len;
    if (end > clipStart && cursor < clipEnd) {
      rows.push({
        lord: sub,
        startMs: Math.max(cursor, clipStart),
        endMs: Math.min(end, clipEnd),
        years: (Math.min(end, clipEnd) - Math.max(cursor, clipStart)) / (yearLen * DAY_MS),
      });
    }
    cursor = end;
  }
  return rows;
}

export function vimshottari(chart, { yearLen = chart.input?.yearLen || 365.25 } = {}) {
  const moon = chart.planets.find((planet) => planet.id === 'Mo');
  const balance = birthBalance(moon.lon);
  const birthMs = utcMillis(chart.input);
  const maha = [];
  const firstEnd = addYears(birthMs, balance.years, yearLen);
  maha.push({ lord: balance.lord, startMs: birthMs, endMs: firstEnd, years: balance.years });
  let cursor = firstEnd;
  const start = ORDER.indexOf(balance.lord);
  for (let i = 1; i < 9; i += 1) {
    const lord = ORDER[(start + i) % 9];
    const end = addYears(cursor, YEARS[lord], yearLen);
    maha.push({ lord, startMs: cursor, endMs: end, years: YEARS[lord] });
    cursor = end;
  }
  const elapsed = YEARS[balance.lord] - balance.years;
  const virtualStart = addYears(birthMs, -elapsed, yearLen);
  const bhukti = clipPeriods(balance.lord, virtualStart, YEARS[balance.lord], birthMs, firstEnd, yearLen);
  return {
    balance: {
      lord: balance.lord,
      years: Math.round(balance.years * 1000) / 1000,
      yearsExact: balance.years,
      nakshatra: balance.nakshatra,
    },
    birthNakshatra: balance.nakshatra,
    yearLen,
    birthMs,
    maha,
    bhuktiOfFirst: bhukti,
  };
}

export function expandDasha(period, yearLen = 365.25) {
  const years = (period.endMs - period.startMs) / (yearLen * DAY_MS);
  // Expand as if this slice is the whole parent. Callers that need the
  // pre-birth virtual start pass fullStart/fullYears themselves.
  return clipPeriods(period.lord, period.fullStartMs ?? period.startMs, period.fullYears ?? years, period.startMs, period.endMs, yearLen);
}

export function currentAt(dasha, ms, yearLen = dasha.yearLen || 365.25) {
  const maha = dasha.maha.find((row) => ms >= row.startMs && ms < row.endMs) || dasha.maha.at(-1);
  const lordYears = YEARS[maha.lord];
  const fullStart = maha === dasha.maha[0]
    ? addYears(dasha.birthMs, -(lordYears - dasha.balance.yearsExact), yearLen)
    : maha.startMs;
  const bhuktis = clipPeriods(maha.lord, fullStart, lordYears, maha.startMs, maha.endMs, yearLen);
  const bhukti = bhuktis.find((row) => ms >= row.startMs && ms < row.endMs) || bhuktis.at(-1);
  const bhuktiFullStart = fullStart + bhuktis.indexOf(bhukti) >= 0
    ? walkStart(maha.lord, fullStart, lordYears, bhukti.lord, yearLen)
    : bhukti.startMs;
  const antaras = clipPeriods(bhukti.lord, bhuktiFullStart, (bhukti.endMs - bhuktiFullStart) / (yearLen * DAY_MS) > YEARS[bhukti.lord]
    ? YEARS[bhukti.lord]
    : yearsOf(bhuktiFullStart, nextSiblingEnd(bhuktis, bhukti), yearLen), bhukti.startMs, bhukti.endMs, yearLen);
  // The bhukti's full length inside the maha is YEARS[bhukti]/120 * maha years.
  const bhuktiFullYears = lordYears * (YEARS[bhukti.lord] / 120);
  const antaras2 = clipPeriods(bhukti.lord, bhuktiFullStart, bhuktiFullYears, bhukti.startMs, bhukti.endMs, yearLen);
  const antara = antaras2.find((row) => ms >= row.startMs && ms < row.endMs) || antaras2.at(-1);
  const antaraFullStart = walkStart(bhukti.lord, bhuktiFullStart, bhuktiFullYears, antara.lord, yearLen);
  const antaraFullYears = bhuktiFullYears * (YEARS[antara.lord] / 120);
  const sookshmas = clipPeriods(antara.lord, antaraFullStart, antaraFullYears, antara.startMs, antara.endMs, yearLen);
  const sookshma = sookshmas.find((row) => ms >= row.startMs && ms < row.endMs) || sookshmas.at(-1);
  return { maha, bhukti, antara, sookshma };
}

function yearsOf(start, end, yearLen) {
  return (end - start) / (yearLen * DAY_MS);
}

function nextSiblingEnd(rows, row) {
  return row.endMs;
}

function walkStart(parentLord, fullStart, fullYears, childLord, yearLen) {
  const idx = ORDER.indexOf(parentLord);
  const fullMs = fullYears * yearLen * DAY_MS;
  let cursor = fullStart;
  for (let i = 0; i < 9; i += 1) {
    const sub = ORDER[(idx + i) % 9];
    const len = fullMs * (YEARS[sub] / 120);
    if (sub === childLord) return cursor;
    cursor += len;
  }
  return fullStart;
}

export function utcDate(ms) {
  return new Date(ms).toISOString().slice(0, 10);
}

export function balanceLabel(years) {
  const y = Math.floor(years + 1e-9);
  const m = Math.floor((years - y) * 12 + 1e-9);
  return { y, m };
}
