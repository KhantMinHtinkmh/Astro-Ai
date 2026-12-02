import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html lang="my"><body><div id="app"></div></body></html>', { url: 'http://127.0.0.1:5173/#numerology', pretendToBeVisual: true });
function adopt(name, value) {
  try { Object.defineProperty(globalThis, name, { value, configurable: true, writable: true }); } catch { /* locked */ }
}
adopt('window', dom.window);
adopt('document', dom.window.document);
adopt('HTMLElement', dom.window.HTMLElement);
adopt('Node', dom.window.Node);
adopt('localStorage', dom.window.localStorage);
adopt('KeyboardEvent', dom.window.KeyboardEvent);
adopt('CustomEvent', dom.window.CustomEvent);
adopt('Event', dom.window.Event);
adopt('history', dom.window.history);
adopt('location', dom.window.location);

const stub = 'ဤစာမျက်နှာကို ပြင်ဆင်နေပါသည်။';

test('module screens are real tools, not the placeholder card', async () => {
  const { mount: numerology } = await import('../src/screens/numerology.js');
  const { mount: sarodaya } = await import('../src/screens/sarodaya.js');
  const { mount: tarot } = await import('../src/screens/tarot.js');
  const root = document.getElementById('app');
  for (const mount of [numerology, sarodaya, tarot]) {
    root.replaceChildren();
    const view = await mount(root, { route: { name: 'numerology', query: {}, id: null } });
    assert.equal(root.textContent.includes(stub), false);
    assert.ok(root.querySelector('button, form, h1'));
    view.unmount();
  }
  const selects = document.body.querySelectorAll('select');
  root.replaceChildren();
  const saro = await sarodaya(root, { route: { query: {} } });
  const filled = [...root.querySelectorAll('select')];
  assert.ok(filled.length >= 3);
  for (const select of filled) assert.ok(select.options.length > 0);
  saro.unmount();
  assert.ok(selects);
});
