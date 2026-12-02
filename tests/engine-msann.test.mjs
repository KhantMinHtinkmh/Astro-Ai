import test from 'node:test';
import assert from 'node:assert/strict';
import { toMyanmar, thingyan } from '../src/engine/myanmar-calendar.js';
import { stationsFromRemainder } from '../src/engine/msann.js';

test('2 Dec 2026 is ME 1388 and the published month is Tazaungmon 23', () => {
  const date = toMyanmar(2026, 12, 2);
  assert.equal(date.meYear, 1388);
  // Published full-moon-of-Waso method: Nadaw begins on 10 Dec 2026.
  // The reference screen's Nadaw label for 2 Dec does not match that method.
  assert.equal(date.monthName, 'တန်ဆောင်မုန်း');
  assert.equal(date.dayOfMonth, 23);
  assert.equal(toMyanmar(2026, 12, 10).monthName, 'နတ်တော်');
});

test('mahabote remainder 6 matches the sample stations', () => {
  const board = stationsFromRemainder(6);
  assert.equal(board.stations.adhipati, 6);
  assert.equal(board.stations.raza, 0);
  assert.equal(board.stations.thike, 4);
  assert.equal(board.stations.atun, 1);
  assert.equal(board.stations.binga, 2);
  assert.equal(board.stations.marana, 5);
  assert.equal(board.stations.puti, 3);
});

test('Thingyan Akya stays inside 13–17 April', () => {
  for (let year = 1990; year <= 2040; year += 1) {
    const t = thingyan(year);
    assert.equal(t.akya.m, 4, String(year));
    assert.ok(t.akya.d >= 13 && t.akya.d <= 17, `${year} ${t.akya.d}`);
  }
});
