import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { Modal } from './kit.js';

let cache;

export async function loadCities() {
  if (cache) return cache;
  const res = await fetch(new URL('../data/cities.json', import.meta.url).href.replace('/src/data/', '/data/').includes('cities')
    ? '/data/cities.json'
    : '/data/cities.json');
  cache = await res.json();
  return cache;
}

function fold(value) {
  return String(value || '').normalize('NFC').toLowerCase();
}

export function LocationPicker({ cities = [], onPick, onClose, placeholder }) {
  const body = el('div', { class: 'stack' });
  const input = el('input', {
    placeholder: placeholder || t('loc.search'),
    'aria-label': t('loc.search'),
    autofocus: 'true',
  });
  const list = el('div');
  function render(q) {
    list.replaceChildren();
    const query = fold(q);
    const rows = cities.filter((city) => {
      if (!query) return true;
      return fold(`${city.en} ${city.my} ${city.country}`).includes(query);
    }).slice(0, 40);
    if (!rows.length) {
      list.append(el('p', { text: t('loc.empty') }));
      const custom = el('button', { class: 'list-btn', type: 'button', text: `${t('loc.custom')}: ${q}` });
      custom.addEventListener('click', () => onPick?.({ id: 'custom', en: q, my: q, country: '', lat: null, lon: null, tz: 6.5 }));
      list.append(custom);
      return;
    }
    for (const city of rows) {
      const row = el('button', { class: 'list-btn spread', type: 'button' });
      row.append(el('strong', { text: `${city.en}, ${city.country}` }), el('span', { class: 'note', text: `UTC${city.tz >= 0 ? '+' : ''}${city.tz}` }));
      row.addEventListener('click', () => onPick?.(city));
      list.append(row);
    }
  }
  input.addEventListener('input', () => render(input.value));
  body.append(input, list);
  render('');
  const modal = Modal({ title: t('loc.title'), onClose, children: body });
  queueMicrotask(() => input.focus());
  return modal;
}
