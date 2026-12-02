import './helpers/swe-node.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { computeChart } from '../src/engine/kp-chart.js';
import { vimshottari, currentAt, utcDate, balanceLabel } from '../src/engine/kp-dasha.js';
import { getSignificators } from '../src/engine/kp-significators.js';
import { rulingPlanets } from '../src/engine/kp-ruling.js';
import { partOfFortune } from '../src/engine/kp-fortune.js';
import { vedicAspects, westernAspects } from '../src/engine/kp-aspects.js';
import { horaryChart } from '../src/engine/kp-horary.js';
import { judgeHorary } from '../src/engine/kp-horary-verdict.js';
import { rowStartDeg, subSubStartDeg } from '../src/engine/kp-tables.js';
import { ayanamsaDeg, julianDayUT } from '../src/engine/ephemeris.js';
import { findLordChanges } from '../src/engine/kp-transit.js';

const input = {
  mode: 'natal', name: 'Test', y: 2000, m: 1, d: 1, hh: 10, mm: 0, ss: 0,
  lat: 16.8409, lon: 96.1735, tz: 6.5, ayanamsa: 'kp-new', node: 'mean', yearLen: 365.25, horary: null,
};
const expected = {
  Su: 256.2477, Mo: 195.2963, Ma: 303.9284, Me: 247.5782, Ju: 1.4786,
  Ve: 217.3774, Sa: 16.6426, Ra: 101.2992, Ke: 281.2992,
};
const cusps = [310.0202, 346.7056, 19.0969, 46.6332, 72.0082, 98.6193, 130.0202, 166.7056, 199.0969, 226.6332, 252.0082, 278.6193];
const houses = { Su: 11, Mo: 8, Ma: 12, Me: 10, Ju: 2, Ve: 9, Sa: 2, Ra: 6, Ke: 12 };

let chart;
test('golden longitudes, cusps and houses', async () => {
  chart = await computeChart(input);
  assert.ok(Math.abs(chart.asc.lon - 310.0202) < 0.0005, chart.asc.lon);
  assert.ok(Math.abs(chart.mc - 226.6332) < 0.0005, chart.mc);
  for (const planet of chart.planets) {
    assert.ok(Math.abs(planet.lon - expected[planet.id]) < 0.0005, `${planet.id} ${planet.lon}`);
    assert.equal(planet.house, houses[planet.id], planet.id);
  }
  assert.equal(chart.planets.find((p) => p.id === 'Sa').retro, true);
  chart.cusps.forEach((cusp, i) => assert.ok(Math.abs(cusp.lon - cusps[i]) < 0.0005, `c${i + 1} ${cusp.lon}`));
});

test('dasha balance, maha dates and 2026-12-02', async () => {
  const dasha = vimshottari(chart);
  assert.equal(dasha.birthNakshatra, 15);
  assert.equal(dasha.balance.lord, 'Ra');
  assert.ok(Math.abs(dasha.balance.yearsExact - 6.35) < 0.002);
  const label = balanceLabel(dasha.balance.yearsExact);
  assert.deepEqual(label, { y: 6, m: 4 });
  const ends = ['2006-05-08', '2022-05-08', '2041-05-08', '2058-05-08', '2065-05-08', '2085-05-08', '2091-05-08', '2101-05-09', '2108-05-08'];
  dasha.maha.forEach((row, i) => assert.equal(utcDate(row.endMs), ends[i], row.lord));
  const now = Date.parse('2026-12-02T12:00:00Z');
  const cur = currentAt(dasha, now);
  assert.equal(cur.maha.lord, 'Sa');
  assert.equal(cur.bhukti.lord, 'Me');
  assert.equal(cur.antara.lord, 'Ra');
  assert.equal(cur.sookshma.lord, 'Ra');
  assert.equal(utcDate(cur.bhukti.startMs), '2025-05-11');
  assert.equal(utcDate(cur.bhukti.endMs), '2028-01-19');
  assert.equal(utcDate(cur.antara.startMs), '2026-11-11');
  assert.equal(utcDate(cur.antara.endMs), '2027-04-07');
  assert.equal(utcDate(cur.sookshma.startMs), '2026-11-11');
  assert.equal(utcDate(cur.sookshma.endMs), '2026-12-03');
});

test('four-step significators, ruling planets and fortune', () => {
  const sig = getSignificators(chart, 'four-step');
  const planetGolden = {
    Su: { L1: [9], L2: [11], L3: [4, 9], L4: [7] },
    Mo: { L1: [6], L2: [8], L3: [], L4: [6] },
    Ma: { L1: [12], L2: [12], L3: [3, 10], L4: [3, 10] },
    Me: { L1: [12], L2: [10], L3: [], L4: [5, 8] },
    Ju: { L1: [12], L2: [2], L3: [], L4: [2, 11] },
    Ve: { L1: [2], L2: [9], L3: [1, 12], L4: [4, 9] },
    Sa: { L1: [9], L2: [2], L3: [4, 9], L4: [1, 12] },
    Ra: { L1: [2], L2: [6], L3: [1, 12], L4: [] },
    Ke: { L1: [8], L2: [12], L3: [6], L4: [] },
  };
  for (const [id, row] of Object.entries(planetGolden)) {
    for (const level of ['L1', 'L2', 'L3', 'L4']) {
      assert.deepEqual([...sig.byPlanet[id][level]].sort(), [...row[level]].sort(), `${id} ${level}`);
    }
  }
  const houseGolden = {
    1: [[], [], ['Ve', 'Ra'], ['Sa']],
    2: [['Ve', 'Ra'], ['Ju', 'Sa'], [], ['Ju']],
    10: [[], ['Me'], ['Ma'], ['Ma']],
  };
  for (const [house, rows] of Object.entries(houseGolden)) {
    ['L1', 'L2', 'L3', 'L4'].forEach((level, i) => {
      assert.deepEqual([...sig.byHouse[house][level]].sort(), [...rows[i]].sort(), `H${house} ${level}`);
    });
  }
  const ruling = rulingPlanets(chart);
  assert.deepEqual([ruling.dayLord, ruling.moonSignLord, ruling.moonStarLord, ruling.moonSubLord, ruling.lagnaSignLord, ruling.lagnaStarLord, ruling.lagnaSubLord], ['Sa', 'Ve', 'Ra', 'Ve', 'Sa', 'Ra', 'Ju']);
  const pof = partOfFortune(chart);
  assert.ok(Math.abs(pof.lon - 249.0688) < 0.0005, pof.lon);
  assert.equal(pof.signIdx, 8);
  assert.equal(pof.lords.star, 'Ke');
  assert.equal(pof.lords.sub, 'Ju');
  assert.equal(pof.lords.subSub, 'Ra');
});

test('aspects and method ids', () => {
  const vedic = vedicAspects(chart);
  const got = vedic.planetToPlanet.map((row) => `${row.from}->${row.to}(${row.n})`).sort();
  const want = ['Mo->Ju(7)', 'Mo->Sa(7)', 'Ju->Su(9)', 'Ju->Mo(7)', 'Ju->Me(9)', 'Sa->Mo(7)', 'Sa->Ke(10)', 'Ra->Ve(5)', 'Ra->Ke(7)', 'Ke->Ra(7)'].sort();
  assert.deepEqual(got, want);
  const west = westernAspects(chart);
  const pairs = west.map((row) => `${row.a}-${row.b}:${row.type}:${row.orb}`).sort();
  assert.deepEqual(pairs, [
    'Su-Mo:sextile:0.95', 'Su-Sa:trine:0.39', 'Mo-Sa:opposition:1.35',
    'Ma-Me:sextile:3.65', 'Ma-Ju:sextile:2.45', 'Ma-Ve:square:3.45', 'Me-Ju:trine:6.1',
  ].sort());
  const synthetic = westernAspects({ planets: [{ id: 'Su', lon: 10 }, { id: 'Mo', lon: 13 }] });
  assert.equal(synthetic[0].type, 'conjunction');
  for (const id of ['four-step', 'nadi', 'khullar', 'baskaran', 'devaraj', 'multi-stellar', 'five-step']) {
    const result = getSignificators(chart, id);
    assert.ok(result.byPlanet.Su);
    assert.ok(result.byHouse[1]);
  }
  assert.throws(() => getSignificators(chart, 'nope'));
});

test('horary number hits the sub start', async () => {
  const one = await horaryChart({ ...input, mode: 'horary', horary: { number: 1, extended: false, tsp: true } });
  assert.ok(Math.abs(one.asc.lon - 0) < 1e-4, one.asc.lon);
  for (const n of [1, 100, 249]) {
    const cast = await horaryChart({ ...input, mode: 'horary', horary: { number: n, extended: false, tsp: true } });
    assert.ok(Math.abs(cast.asc.lon - rowStartDeg(n)) < 1e-4 || Math.abs(cast.asc.lon - rowStartDeg(n) + 360) < 1e-4, `${n} ${cast.asc.lon}`);
  }
  const wide = await horaryChart({ ...input, mode: 'horary', horary: { number: 1000, extended: true, tsp: true } });
  assert.ok(Math.abs(((wide.asc.lon - subSubStartDeg(1000)) + 360) % 360) < 1e-4, wide.asc.lon);
});

test('horary verdict and 2026 ayanamsa', async () => {
  const verdict = judgeHorary(chart, { id: 'job-001', primaryHouse: 10, supportHouses: [2, 6, 10, 11], obstructHouses: [5, 8, 12] });
  assert.deepEqual(verdict.cuspSub, { star: 'Sa', sub: 'Ju' });
  assert.equal(verdict.supportScore, 5);
  assert.equal(verdict.obstructScore, 4);
  assert.equal(verdict.verdict, 'mixed');
  const jd = julianDayUT({ y: 2026, m: 12, d: 2, hh: 17, mm: 18, ss: 0, tz: 0 });
  assert.ok(Math.abs(ayanamsaDeg(jd, 'kp-new') - 24.1363) < 1e-3);
  assert.ok(Math.abs(ayanamsaDeg(jd, 'lahiri') - 24.2331) < 1e-3);
  assert.ok(Math.abs(ayanamsaDeg(jd, 'raman') - 22.7868) < 1e-3);
});

test('moon lord changes over 7 days', async () => {
  const from = Date.parse('2026-12-02T00:00:00Z');
  const started = Date.now();
  const rows = await findLordChanges({ chart, planet: 'Mo', fromMs: from, toMs: from + 7 * 86400000 });
  assert.ok(Date.now() - started < 2000, 'budget');
  assert.ok(rows.length >= 10, rows.length);
  assert.deepEqual(rows.map((row) => row.startMs), [...rows].sort((a, b) => a.startMs - b.startMs).map((row) => row.startMs));
});
