import { el } from '../core/dom.js';
import { AppHeader } from '../ui/AppHeader.js';
import { Field } from '../ui/Field.js';
import { t } from '../core/i18n.js';

export function screenShell(subtitle) {
  const screen = el('div', { class: 'screen' });
  screen.append(AppHeader({ subtitle }));
  const main = el('main', { class: 'col tool-main stack' });
  screen.append(main);
  return { screen, main };
}

export function today() {
  const n = new Date();
  return {
    y: n.getFullYear(),
    m: n.getMonth() + 1,
    d: n.getDate(),
    hh: n.getHours(),
    mm: n.getMinutes(),
    ss: n.getSeconds(),
  };
}

export function dateRow(state, onChange) {
  const row = el('div', { class: 'date-triple' });
  for (const [key, label] of [['d', 'entry.day'], ['m', 'entry.month'], ['y', 'entry.year']]) {
    row.append(Field({
      label: t(label),
      type: 'number',
      value: state[key],
      onInput(value) {
        state[key] = Number(value);
        onChange?.();
      },
    }));
  }
  return row;
}

export function validDate(state) {
  const date = new Date(state.y, state.m - 1, state.d);
  return date.getFullYear() === state.y && date.getMonth() === state.m - 1 && date.getDate() === state.d && state.y >= 1800 && state.y <= 2399;
}
