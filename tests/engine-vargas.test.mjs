import test from 'node:test';
import assert from 'node:assert/strict';
import { vargaPosition, VARGA_LIST } from '../src/engine/vargas.js';

const SIGN = ['Ar', 'Ta', 'Ge', 'Cn', 'Le', 'Vi', 'Li', 'Sc', 'Sg', 'Cp', 'Aq', 'Pi'];
const bodies = {
  Su: 256.2477, Mo: 195.2963, Ma: 303.9284, Me: 247.5782, Ju: 1.4786,
  Ve: 217.3774, Sa: 16.6426, Ra: 101.2992, Ke: 281.2992, Asc: 310.0202,
};

test('golden D9 D10 D60 D2', () => {
  const d9 = { Su: 'Le', Mo: 'Aq', Ma: 'Sc', Me: 'Ge', Ju: 'Ar', Ve: 'Vi', Sa: 'Le', Ra: 'Li', Ke: 'Ar', Asc: 'Cp' };
  const d10 = { Su: 'Ta', Mo: 'Pi', Ma: 'Pi', Me: 'Aq', Ju: 'Ar', Ve: 'Vi', Sa: 'Vi', Ra: 'Ge', Ke: 'Sg' };
  const d60 = { Su: 'Le', Mo: 'Ar', Ma: 'Vi', Me: 'Pi', Ju: 'Ge', Ve: 'Cp', Sa: 'Cp', Ra: 'Ta', Ke: 'Sc' };
  const d2 = { Su: 'Cn', Mo: 'Cn', Ma: 'Le', Me: 'Le', Ju: 'Le', Ve: 'Cn', Sa: 'Cn', Ra: 'Cn', Ke: 'Cn' };
  for (const [id, lon] of Object.entries(bodies)) {
    assert.equal(SIGN[vargaPosition(lon, 9).signIdx], d9[id], `D9 ${id}`);
    if (id !== 'Asc') {
      assert.equal(SIGN[vargaPosition(lon, 10).signIdx], d10[id], `D10 ${id}`);
      assert.equal(SIGN[vargaPosition(lon, 60).signIdx], d60[id], `D60 ${id}`);
    }
    if (d2[id]) assert.equal(SIGN[vargaPosition(lon, 2).signIdx], d2[id], `D2 ${id}`);
  }
});

test('varga degrees stay inside the sign and D1 matches', () => {
  for (let lon = 0; lon < 360; lon += 0.37) {
    for (const n of VARGA_LIST) {
      const pos = vargaPosition(lon, n);
      assert.ok(pos.signIdx >= 0 && pos.signIdx <= 11);
      assert.ok(pos.degInVarga >= 0 && pos.degInVarga < 30, `${n} ${lon} ${pos.degInVarga}`);
    }
    const d1 = vargaPosition(lon, 1);
    assert.equal(d1.signIdx, Math.floor(lon / 30));
    assert.ok(Math.abs(d1.degInVarga - (lon % 30)) < 1e-9);
  }
});
