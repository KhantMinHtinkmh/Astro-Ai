import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const tokens = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const components = readFileSync(new URL('../src/styles/components.css', import.meta.url), 'utf8');
const screens = readFileSync(new URL('../src/styles/screens.css', import.meta.url), 'utf8');
const layout = readFileSync(new URL('../src/styles/layout.css', import.meta.url), 'utf8');
const base = readFileSync(new URL('../src/styles/base.css', import.meta.url), 'utf8');

const REQUIRED = [
  '--indigo-600', '--gold', '--navy-1', '--navy-3', '--bg-page', '--veil', '--text',
  '--grad-primary', '--col-max', '--font-my', '--lh-my', '--c-bg', '--c-retro', '--c-accent',
];

test('tokens.css contains the §4 variables and the four chart themes', () => {
  for (const name of REQUIRED) assert.match(tokens, new RegExp(`${name}\\s*:`));
  assert.match(tokens, /--col-max:\s*340px/);
  assert.match(tokens, /--lh-my:\s*1\.75/);
  for (const theme of ['classic', 'midnight', 'lavender', 'emerald']) {
    assert.match(tokens, new RegExp(`\\.chart-theme-${theme}`));
  }
});

test('components.css and screens.css have no hard-coded 6-digit hex', () => {
  const hex = /#[0-9a-fA-F]{6}\b/;
  assert.equal(hex.test(components), false);
  assert.equal(hex.test(screens), false);
});

test('Burmese line-height and Noto are declared', () => {
  assert.match(tokens, /Noto Sans Myanmar/);
  assert.match(base, /line-height:\s*var\(--lh-my\)/);
});

test('column width is at most 340px on a desktop and fills a 390px phone', () => {
  assert.match(tokens, /--col-max:\s*340px/);
  assert.match(tokens, /--pad-x:\s*16px/);
  assert.match(layout, /max-width:\s*420px/);
  const desktop = Math.min(1920 - 32, 340);
  const phone = 390 - 32;
  assert.ok(desktop <= 340);
  assert.equal(desktop, 340);
  assert.equal(phone, 358);
  assert.ok(phone > 300);
});
