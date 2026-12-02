import test from 'node:test';
import assert from 'node:assert/strict';
import { buildTables, lordsAt, formatUnits } from '../src/engine/kp-tables.js';

const { subs, subsubs } = buildTables();
const deg = (units) => units / 10800;

test('table sizes, span and contiguity', () => {
  assert.equal(subs.length, 249);
  assert.equal(subsubs.length, 2193);
  assert.equal(subs[0].a, 0);
  assert.equal(deg(subs.at(-1).b), 360);
  assert.equal(subsubs[0].a, 0);
  assert.equal(deg(subsubs.at(-1).b), 360);
  for (let i = 0; i < subs.length - 1; i += 1) assert.equal(subs[i].b, subs[i + 1].a);
  for (let i = 0; i < subsubs.length - 1; i += 1) assert.equal(subsubs[i].b, subsubs[i + 1].a);
});

test('opening rows and the 30° Su/Ra split', () => {
  const r1 = formatUnits(subs[0].b);
  assert.equal(subs[0].star, 'Ke');
  assert.equal(subs[0].sub, 'Ke');
  assert.deepEqual(r1, { deg: 0, min: 46, sec: 40 });
  assert.equal(subs[1].star, 'Ke');
  assert.equal(subs[1].sub, 'Ve');
  assert.equal(deg(subs[1].b), 3);
  assert.equal(subs[21].star, 'Su');
  assert.equal(subs[21].sub, 'Ra');
  assert.equal(subs[22].star, 'Su');
  assert.equal(subs[22].sub, 'Ra');
  assert.equal(deg(subs[21].b), 30);
  assert.equal(deg(subs[22].a), 30);
  for (const [a, b] of [[62, 63], [105, 106], [145, 146], [188, 189], [228, 229]]) {
    assert.equal(subs[a - 1].star, subs[b - 1].star);
    assert.equal(subs[a - 1].sub, subs[b - 1].sub);
    assert.equal(subs[a - 1].b, subs[b - 1].a);
  }
  assert.equal(subs[248].star, 'Me');
  assert.equal(subs[248].sub, 'Sa');
});

test('lordsAt reference longitudes and boundaries', () => {
  const a = lordsAt(195.2963);
  assert.equal(a.subNo, 135);
  assert.equal(a.star, 'Ra');
  assert.equal(a.sub, 'Ve');
  assert.equal(a.subSub, 'Ve');
  const b = lordsAt(256.2477);
  assert.equal(b.subNo, 178);
  assert.equal(b.star, 'Ve');
  assert.equal(b.sub, 'Mo');
  assert.equal(b.subSub, 'Mo');
  const c = lordsAt(310.0202);
  assert.equal(c.subNo, 214);
  assert.equal(c.star, 'Ra');
  assert.equal(c.sub, 'Ju');
  const d = lordsAt(249.0688);
  assert.equal(d.subNo, 173);
  assert.equal(d.star, 'Ke');
  assert.equal(d.sub, 'Ju');
  assert.equal(d.subSub, 'Ra');
  assert.equal(d.subSubNo, 1525);
  assert.equal(lordsAt(30).subNo, 23);
  assert.equal(lordsAt(359.99999).subNo, 249);
  assert.deepEqual(lordsAt(360), lordsAt(0));
});
