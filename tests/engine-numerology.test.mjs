import test from 'node:test';
import assert from 'node:assert/strict';
import { numerologyCalc, loShuRows, buildSections } from '../src/engine/numerology.js';

test('golden numerology 15/08/1991 JOHN SMITH 2027', () => {
  const result = numerologyCalc({ dob: '1991-08-15', name: 'JOHN SMITH', forecastYear: 2027 });
  assert.deepEqual(result.dobGrid.rows, [['', '', '99'], ['', '5', '8'], ['111', '', '']]);
  assert.equal(result.lifePath, 7);
  assert.equal(result.expression, 8);
  assert.equal(result.soulUrge, 6);
  assert.equal(result.personality, 11);
  assert.equal(result.personalYear, 7);
  assert.deepEqual(result.pinnacles.map((row) => row.value), [5, 8, 4, 1]);
  assert.deepEqual(result.pinnacles.map((row) => row.untilAge), [29, 38, 47, null]);
  assert.deepEqual(result.arrowsPresent, ['1-5-9']);
  assert.deepEqual(result.planes, { mental: 2, emotional: 2, physical: 3 });
  assert.deepEqual(loShuRows(result.dobGrid.counts), result.dobGrid.rows);
  assert.ok(buildSections(result).length >= 5);
});
