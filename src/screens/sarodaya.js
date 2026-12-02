import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { SIGN_MY } from '../config/constants.js';
import { screenShell } from './shell.js';
import { Button } from '../ui/Button.js';
import { Field } from '../ui/Field.js';
import { Select } from '../ui/Select.js';
import { sarodaya, parseValues } from '../engine/sarodaya.js';

const VOWELS = ['အ', 'အာ', 'ဣ', 'ဤ', 'ဥ', 'ဦ', 'ဧ', 'ဩ'];
const LETTERS = ['က', 'ခ', 'ဂ', 'ဃ', 'င', 'စ', 'ဆ', 'ဇ', 'ဈ', 'ဉ', 'တ', 'ထ', 'ဒ', 'ဓ', 'န', 'ပ', 'ဖ', 'ဗ', 'ဘ', 'မ', 'ယ', 'ရ', 'လ', 'ဝ', 'သ', 'ဟ', 'ဠ', 'အ'];

export async function mount(root) {
  const { screen, main } = screenShell(t('saro.title'));
  const state = { vowel: 'အ', letter: 'က', values: '', sign: '0', deg: 0, min: 0 };
  const out = el('div', { class: 'stack' });
  const error = el('div', { class: 'error' });
  main.append(el('h1', { text: t('saro.title') }));
  const form = el('form', { class: 'card stack' });
  form.append(el('h2', { text: t('saro.sec.sound') }));
  form.append(Select({
    label: t('saro.vowel'),
    value: state.vowel,
    options: VOWELS.map((v) => ({ value: v, label: v })),
    onChange: (value) => { state.vowel = value; },
  }));
  form.append(Select({
    label: t('saro.letter'),
    value: state.letter,
    options: LETTERS.map((v) => ({ value: v, label: v })),
    onChange: (value) => { state.letter = value; },
  }));
  const values = Field({ label: t('saro.values'), placeholder: t('saro.ph'), onInput: (v) => { state.values = v; } });
  form.append(values);
  form.append(el('h2', { text: t('saro.sec.moon') }));
  form.append(Select({
    label: t('saro.sign'),
    value: '0',
    options: SIGN_MY.map((name, index) => ({ value: String(index), label: name })),
    onChange: (value) => { state.sign = value; },
  }));
  form.append(Field({ label: t('saro.deg'), type: 'number', value: 0, onInput: (v) => { state.deg = Number(v); } }));
  form.append(Field({ label: t('saro.min'), type: 'number', value: 0, onInput: (v) => { state.min = Number(v); } }));
  form.append(error);
  const row = el('div', { class: 'row' });
  row.append(Button({ label: t('saro.sample'), variant: 'secondary', type: 'button', onClick: () => { state.values = '2 2 3 3'; values.input.value = '၂ ၂ ၃ ၃'; } }));
  row.append(Button({ label: t('saro.submit'), type: 'submit' }));
  form.append(row);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (state.deg < 0 || state.deg > 29 || state.min < 0 || state.min > 59) {
      error.textContent = t('error.number');
      return;
    }
    error.textContent = '';
    const nums = parseValues(state.values);
    if (!nums.length) { out.replaceChildren(el('p', { text: t('saro.empty') })); return; }
    const result = sarodaya({ vowelId: state.vowel, letterValues: nums, sign: Number(state.sign), deg: state.deg, min: state.min });
    out.replaceChildren(el('h2', { text: t('saro.result') }), el('p', { text: `${t('saro.values')}: ${result.sum}` }));
    const grid = el('div', { class: 'grid-2' });
    for (const card of result.cards) grid.append(el('div', { class: 'field-box', text: `${card.n} · ${card.value}` }));
    out.append(grid, el('p', { class: 'note', text: t('saro.cite') }));
  });
  main.append(form, out);
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
