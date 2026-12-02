import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const my = JSON.parse(readFileSync(new URL('../src/i18n/my.json', import.meta.url)));
const en = JSON.parse(readFileSync(new URL('../src/i18n/en.json', import.meta.url)));

const SAME_ON_PURPOSE = new Set([
  'lang.my', 'lang.en', 'home.version', 'tile.msann', 'subnav.plans', 'modal.eyebrow',
  'entry.mm', 'entry.ayanamsa.kp-new', 'entry.ayanamsa.lahiri', 'entry.ayanamsa.kp-old', 'entry.ayanamsa.raman',
  'entry.lat', 'entry.lon', 'entry.tz',
  'sig.method.khullar', 'sig.method.baskaran', 'sig.method.devaraj', 'sig.method.multi-stellar',
  'aspects.trine', 'aspects.sextile', 'aspects.square', 'aspects.opp',
  'key.placeholder', 'num.counter', 'tri.style.kp', 'msann.tab.plans', 'msann.thingyan.new',
  'muh.plans', 'loc.custom', 'tarot.source.ai', 'books.chip.kp', 'books.download', 'books.page',
  'topup.ph', 'profile.apple', 'profile.google', 'profile.source',
]);

test('my.json and en.json have the same keys', () => {
  assert.deepEqual(Object.keys(my).sort(), Object.keys(en).sort());
});

test('English values are present and not accidental copies', () => {
  for (const key of Object.keys(my)) {
    assert.ok(en[key], key);
    if (!SAME_ON_PURPOSE.has(key)) assert.notEqual(en[key], my[key], key);
  }
});

test('Run 5 home strings', () => {
  assert.equal(en['home.balance'], '💵 MMK {n}');
  assert.equal(en['home.section'], 'Astrology Systems');
  assert.equal(en['home.tagline'], 'KP Astrology');
  assert.equal(en['tile.sarodaya'], 'Sarodaya');
  assert.equal(en['nav.home'], 'Home');
  assert.equal(en['nav.topup'], 'Top Up');
  assert.equal(en['nav.profile'], 'Profile');
  for (const key of ['tile.kp', 'tile.numerology', 'tile.trisakka', 'tile.msann', 'tile.muhurat', 'tile.tarot', 'tile.sarodaya', 'tile.vargas', 'tile.books', 'tile.courses']) {
    assert.ok(en[key]);
  }
});
