import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { screenShell, today, dateRow, validDate } from './shell.js';
import { Button } from '../ui/Button.js';
import { Field } from '../ui/Field.js';
import { numerologyCalc } from '../engine/numerology.js';

export async function mount(root) {
  const { screen, main } = screenShell(t('tile.numerology'));
  const state = { ...today(), name: '', year: today().y };
  const out = el('div', { class: 'stack' });
  const error = el('div', { class: 'error' });
  main.append(el('h1', { text: t('num.headline') }));
  main.append(el('p', { text: t('num.desc') }));
  const form = el('form', { class: 'card stack' });
  form.append(el('h2', { text: t('num.card') }));
  form.append(dateRow(state));
  form.append(Field({ label: t('num.name'), value: '', onInput: (v) => { state.name = v; } }));
  form.append(Field({ label: t('num.year'), type: 'number', value: state.year, onInput: (v) => { state.year = Number(v); } }));
  form.append(error);
  form.append(Button({ label: t('num.submit'), full: true, type: 'submit' }));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validDate(state)) { error.textContent = t('error.date'); return; }
    error.textContent = '';
    const dob = `${state.y}-${String(state.m).padStart(2, '0')}-${String(state.d).padStart(2, '0')}`;
    const result = numerologyCalc({ dob, name: state.name || 'A', forecastYear: state.year || state.y });
    out.replaceChildren();
    out.append(el('p', { class: 'num-counter', text: `${t('num.redo')} · ${result.lifePath}` }));
    const grid = el('div', { class: 'loshu' });
    for (const row of result.dobGrid.rows) {
      for (const cell of row) grid.append(el('span', { class: cell ? 'on' : '', text: cell || '·' }));
    }
    const card = el('section', { class: 'card stack' });
    card.append(el('h2', { text: t('num.nav') }));
    card.append(grid);
    const lines = [
      ['Life path', result.lifePath],
      [t('num.badge.soul'), result.soulUrge],
      [t('num.badge.outer'), result.personality],
      [t('num.badge.name'), result.expression],
      [t('num.year'), result.personalYear],
      [t('num.plane.mental'), result.planes.mental],
      [t('num.plane.emotional'), result.planes.emotional],
      [t('num.plane.physical'), result.planes.physical],
    ];
    for (const [label, value] of lines) card.append(el('p', { text: `${label}: ${value}` }));
    if (result.arrowsPresent.includes('1-5-9')) card.append(el('p', { text: t('num.arrow.159') }));
    card.append(el('p', { text: result.pinnacles.map((row) => `${row.n}:${row.value}`).join(' · ') }));
    out.append(card);
  });
  main.append(form, out);
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
