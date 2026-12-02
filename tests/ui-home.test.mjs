import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';

const dom = new JSDOM('<!doctype html><html lang="my"><body><div id="app"></div></body></html>', {
  url: 'http://localhost/#home',
  pretendToBeVisual: true,
});
const { window } = dom;
function adopt(name, value) {
  try {
    Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  } catch {
    /* Node locks a few globals; the code falls back to the built-in. */
  }
}
adopt('window', window);
adopt('document', window.document);
adopt('localStorage', window.localStorage);
adopt('HTMLElement', window.HTMLElement);
adopt('Node', window.Node);
adopt('Element', window.Element);
adopt('DocumentFragment', window.DocumentFragment);
adopt('Event', window.Event);
adopt('KeyboardEvent', window.KeyboardEvent);
adopt('CustomEvent', window.CustomEvent);
adopt('history', window.history);
adopt('location', window.location);
adopt('getComputedStyle', window.getComputedStyle.bind(window));
adopt('requestAnimationFrame', (cb) => setTimeout(cb, 0));
if (globalThis.navigator && typeof globalThis.navigator.onLine !== 'boolean') {
  try { Object.defineProperty(globalThis.navigator, 'onLine', { value: true, configurable: true }); } catch { /* ignore */ }
}

const { mount } = await import('../src/screens/home.js');
const { setLang, t } = await import('../src/core/i18n.js');
const { navigate, parseHash } = await import('../src/core/router.js');

test('home shows 10 tiles in order and the promo blocks the page', async () => {
  localStorage.removeItem('kpc:welcome');
  setLang('my');
  const root = document.getElementById('app');
  root.replaceChildren();
  const view = await mount(root);
  const links = [...root.querySelectorAll('.tile')].map((a) => a.getAttribute('href'));
  assert.deepEqual(links, ['#entry', '#numerology', '#trisakka', '#msann', '#muhurat', '#tarot', '#sarodaya', '#vargas', '#books', '#courses']);
  const scrim = document.querySelector('.scrim');
  assert.ok(scrim, 'promo modal');
  assert.equal(document.getElementById('app').hasAttribute('inert'), true);
  const later = [...scrim.querySelectorAll('button')].find((b) => b.textContent.includes('နောက်မှ'));
  later.click();
  assert.equal(document.querySelector('.scrim'), null);
  const until = Number(localStorage.getItem('kpc:welcome'));
  const days = (until - Date.now()) / 86400000;
  assert.ok(days > 6.5 && days < 7.5, days);
  view.unmount();
});

test('English pills switch the visible home strings and persist', async () => {
  localStorage.setItem('kpc:welcome', String(Date.now() + 86400000 * 9));
  setLang('my');
  const root = document.getElementById('app');
  root.replaceChildren();
  const view = await mount(root);
  const en = [...root.querySelectorAll('.pill')].find((b) => b.textContent.includes('English'));
  en.click();
  assert.match(root.textContent, /Astrology Systems/);
  assert.match(root.textContent, /💵 MMK 0/);
  assert.match(root.textContent, /KP Astrology/);
  assert.match(root.textContent, /Sarodaya/);
  assert.match(root.textContent, /Home/);
  assert.match(root.textContent, /Top Up/);
  assert.match(root.textContent, /Profile/);
  assert.equal(localStorage.getItem('kpc:lang'), JSON.stringify('en'));
  view.unmount();
  root.replaceChildren();
  const again = await mount(root);
  assert.match(root.textContent, /Astrology Systems/);
  again.unmount();
  setLang('my');
});

test('typed hashes parse and the source-code link exists', () => {
  assert.equal(parseHash('#entry').name, 'entry');
  assert.equal(parseHash('#result/abc?tab=3').id, 'abc');
  assert.equal(parseHash('#result/abc?tab=3').query.tab, '3');
  const profile = readFileSync(new URL('../src/screens/profile.js', import.meta.url), 'utf8');
  assert.match(profile, /profile\.source/);
  assert.equal(t('profile.source'), 'Source code');
  const license = readFileSync(new URL('../LICENSE', import.meta.url), 'utf8');
  assert.match(license, /GNU AFFERO GENERAL PUBLIC LICENSE/);
  assert.ok(readFileSync(new URL('../LICENSING.md', import.meta.url), 'utf8').length > 40);
});

test('navigate uses the hash', () => {
  navigate('#books');
  assert.equal(location.hash, '#books');
});
