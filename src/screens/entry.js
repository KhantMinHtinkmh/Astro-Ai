import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { get, patch, set } from '../core/store.js';
import { navigate } from '../core/router.js';
import { AppHeader } from '../ui/AppHeader.js';
import { Button } from '../ui/Button.js';
import { Field } from '../ui/Field.js';
import { Select } from '../ui/Select.js';
import { Segmented } from '../ui/Segmented.js';
import { SubNav } from '../ui/SubNav.js';
import { features } from '../config/features.js';

function todayParts() {
  const now = new Date();
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate(), hh: now.getHours(), mm: now.getMinutes(), ss: now.getSeconds() };
}

export async function mount(root) {
  const settings = get('settings');
  const city = settings.city || { en: 'Yangon', country: 'Myanmar', lat: 16.8409, lon: 96.1735, tz: 6.5 };
  const now = todayParts();
  const state = {
    mode: 'natal',
    name: '',
    ...now,
    ayanamsa: settings.ayanamsa || 'kp-new',
    lat: city.lat,
    lon: city.lon,
    tz: city.tz,
    city,
  };
  const screen = el('div', { class: 'screen' });
  screen.append(AppHeader({ title: t('home.tagline') ? undefined : '', subtitle: t('entry.screen') }));
  const main = el('main', { class: 'col tool-main' });
  const card = el('form', { class: 'card stack' });
  const error = el('div', { class: 'error' });
  function paint() {
    card.replaceChildren();
    card.append(Segmented({
      items: [{ id: 'natal', label: t('entry.tab.natal') }, { id: 'horary', label: t('entry.tab.horary') }],
      active: state.mode,
      onChange(id) { state.mode = id; if (id === 'horary') navigate('#entry'); },
    }));
    card.append(Field({ label: t('entry.name'), placeholder: t('entry.name'), value: state.name, onInput: (v) => { state.name = v; } }));
    const dates = el('div', { class: 'date-triple' });
    for (const [key, label] of [['d', 'entry.day'], ['m', 'entry.month'], ['y', 'entry.year']]) {
      dates.append(Field({ label: t(label), value: state[key], type: 'number', onInput: (v) => { state[key] = Number(v); } }));
    }
    card.append(dates);
    card.append(Field({
      label: t('entry.time'),
      value: `${String(state.hh).padStart(2, '0')}:${String(state.mm).padStart(2, '0')}:${String(state.ss).padStart(2, '0')}`,
      onInput: (v) => {
        const [hh, mm, ss] = v.split(':').map((n) => Number(n));
        state.hh = hh || 0; state.mm = mm || 0; state.ss = ss || 0;
      },
    }));
    card.append(Select({
      label: t('entry.ayanamsa'),
      value: state.ayanamsa,
      options: ['kp-new', 'lahiri', 'kp-old', 'raman'].map((id) => ({ value: id, label: t(`entry.ayanamsa.${id}`) })),
      onChange: (value) => { state.ayanamsa = value; patch('settings', { ayanamsa: value }); },
    }));
    card.append(el('p', { text: `${state.city.en}, ${state.city.country || 'Myanmar'}` }));
    card.append(Field({ label: t('entry.lat'), value: state.lat, onInput: (v) => { state.lat = Number(v); } }));
    card.append(Field({ label: t('entry.lon'), value: state.lon, onInput: (v) => { state.lon = Number(v); } }));
    card.append(Field({ label: t('entry.tz'), value: `TZ ${state.tz}`, disabled: true }));
    card.append(error);
    card.append(Button({
      label: state.mode === 'horary' ? t('horary.submit') : t('entry.submit'),
      full: true,
      type: 'submit',
    }));
  }
  card.addEventListener('submit', (event) => {
    event.preventDefault();
    const date = new Date(state.y, state.m - 1, state.d);
    if (date.getFullYear() !== state.y || date.getMonth() !== state.m - 1 || date.getDate() !== state.d || state.y < 1800 || state.y > 2399) {
      error.textContent = t('error.date');
      return;
    }
    set('pending', {
      mode: state.mode,
      name: state.name || 'Test',
      y: state.y, m: state.m, d: state.d, hh: state.hh, mm: state.mm, ss: state.ss,
      lat: state.lat, lon: state.lon, tz: state.tz,
      ayanamsa: state.ayanamsa, node: 'mean', yearLen: 365.25,
      city: `${state.city.en}, ${state.city.country || ''}`.replace(/, $/, ''),
      horary: state.mode === 'horary' ? { number: 1, extended: false, tsp: true, questionId: 'job-001' } : null,
    });
    navigate('#calculating', { replace: true });
  });
  paint();
  main.append(el('h1', { class: 'sr-only', text: t('entry.screen') }), card);
  const items = [
    { id: 'calc', href: '#entry', label: t('subnav.calc') },
    { id: 'plans', href: '#plans', label: t('subnav.plans') },
    { id: 'key', href: '#key', label: t('subnav.key'), hidden: !features.redeemKeys },
  ];
  screen.append(main, SubNav({ items, active: 'calc' }));
  root.append(screen);
  if (new URLSearchParams(location.hash.split('?')[1] || '').get('golden') === '1') {
    set('pending', {
      mode: 'natal', name: 'Test', y: 2000, m: 1, d: 1, hh: 10, mm: 0, ss: 0,
      lat: 16.8409, lon: 96.1735, tz: 6.5, ayanamsa: 'kp-new', node: 'mean', yearLen: 365.25,
      city: 'Yangon, Myanmar', horary: null,
    });
    navigate('#calculating', { replace: true });
  }
  return { unmount() { screen.remove(); } };
}
