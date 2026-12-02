import test from 'node:test';
import assert from 'node:assert/strict';
import { solarTimes } from '../src/engine/muhurta.js';
import { letterValue, parseValues } from '../src/engine/sarodaya.js';

function minutes(hours) {
  return Math.round(hours * 60);
}

test('Yangon sunrise noon sunset on 2026-12-02', () => {
  const sun = solarTimes(2026, 12, 2, 16.8409, 96.1735, 6.5);
  assert.ok(Math.abs(minutes(sun.sunrise) - (6 * 60 + 19)) <= 2, sun.sunrise);
  assert.ok(Math.abs(minutes(sun.noon) - (11 * 60 + 55)) <= 2, sun.noon);
  assert.ok(Math.abs(minutes(sun.sunset) - (17 * 60 + 31)) <= 2, sun.sunset);
});

test('sarodaya letter values', () => {
  assert.equal(letterValue('ဆ'), 2);
  assert.equal(letterValue('ရ'), 2);
  assert.equal(letterValue('ဒ'), 3);
  assert.equal(letterValue('ဂ'), 3);
  assert.equal(parseValues('၂ ၂ ၃ ၃').reduce((s, n) => s + n, 0), 10);
});
