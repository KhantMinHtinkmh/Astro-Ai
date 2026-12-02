import './helpers/swe-node.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { initEphemeris, julianDayUT, ayanamsaDeg, placidusHouses } from '../src/engine/ephemeris.js';
import { run, setWorkerFactory } from '../src/core/engine-client.js';
import { handleMessage } from '../src/engine/worker.js';
import { ENGINE_TIMEOUT } from '../src/core/errors.js';

test('julian day and ayanamsa at 2000-01-01 10:00 Yangon', async () => {
  await initEphemeris();
  const jd = julianDayUT({ y: 2000, m: 1, d: 1, hh: 10, mm: 0, ss: 0, tz: 6.5 });
  assert.ok(Math.abs(jd - 2451544.6458333) < 1e-6, jd);
  const values = {
    lahiri: 23.857079,
    raman: 22.410777,
    'kp-new': 23.760226,
    'kp-old': 23.780351,
  };
  for (const [id, expected] of Object.entries(values)) {
    const got = ayanamsaDeg(jd, id);
    assert.ok(Math.abs(got - expected) < 1e-5, `${id} ${got}`);
  }
});

test('00:30 at tz 6.5 rolls to the previous UT day', async () => {
  await initEphemeris();
  const jd = julianDayUT({ y: 2000, m: 1, d: 1, hh: 0, mm: 30, ss: 0, tz: 6.5 });
  const prev = julianDayUT({ y: 1999, m: 12, d: 31, hh: 18, mm: 0, ss: 0, tz: 0 });
  assert.ok(Math.abs(jd - prev) < 1e-8);
});

test('Placidus at latitude 70 falls back to Porphyry', async () => {
  await initEphemeris();
  const jd = julianDayUT({ y: 2000, m: 1, d: 1, hh: 10, mm: 0, ss: 0, tz: 6.5 });
  const houses = placidusHouses(jd, 70, 96.1735);
  assert.equal(houses.fallback, true);
  assert.equal(houses.system, 'porphyry');
  assert.equal(houses.cusps.length, 12);
  assert.ok(Number.isFinite(houses.cusps[0]));
});

test('worker answers a kp.chart ping and the client times out', async () => {
  const reply = await handleMessage({ id: 1, type: 'kp.chart', payload: { ping: true } });
  assert.equal(reply.type, 'result');
  assert.equal(reply.data.ok, true);

  setWorkerFactory(() => {
    const listeners = new Set();
    return {
      postMessage() {},
      addEventListener(name, fn) { if (name === 'message') listeners.add(fn); },
      removeEventListener(name, fn) { listeners.delete(fn); },
      terminate() {},
    };
  });
  const started = Date.now();
  await assert.rejects(() => run('kp.chart', { ping: true, nonce: started }, { timeoutMs: 80, cacheable: false }), (error) => error.code === ENGINE_TIMEOUT);
  assert.ok(Date.now() - started < 400);
  setWorkerFactory(null);
});
