import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { BRAND } from '../config/brand.js';
import { PLANET_MY, SIGN_MY } from '../config/constants.js';
import { screenShell, today, dateRow, validDate } from './shell.js';
import { Button } from '../ui/Button.js';
import { Select } from '../ui/Select.js';
import { Spinner } from '../ui/Spinner.js';
import { Chip } from '../ui/Chip.js';
import { vargaPosition, VARGA_LIST } from '../engine/vargas.js';

const NAMES = { 1: 'D1 ရာသီ', 2: 'D2 ဟောရတ်', 3: 'D3 တြင်း', 9: 'D9 နဝင်း', 10: 'D10 ဒသသင်း', 60: 'D60 ဆဋ္ဌိသင်း' };

export async function mount(root) {
  const { screen, main } = screenShell(t('varga.title'));
  const state = { ...today(), ayanamsa: 'lahiri', lat: 16.8409, lon: 96.1735, tz: 6.5, name: '' };
  const out = el('div', { class: 'stack' });
  const error = el('div', { class: 'error' });
  main.append(el('h1', { text: t('varga.title') }));
  main.append(el('p', { class: 'note', text: t('varga.banner', { app: BRAND.name }) }));
  const form = el('form', { class: 'card stack' });
  form.append(dateRow(state));
  form.append(Select({
    label: t('entry.ayanamsa'),
    value: state.ayanamsa,
    options: ['lahiri', 'kp-new', 'kp-old', 'raman'].map((id) => ({ value: id, label: t(`entry.ayanamsa.${id}`) })),
    onChange: (value) => { state.ayanamsa = value; },
  }));
  form.append(error);
  form.append(Button({ label: t('varga.submit'), full: true, type: 'submit' }));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!validDate(state)) { error.textContent = t('error.date'); return; }
    out.replaceChildren(Spinner({ caption: t('loading.calc') }));
    let chart;
    try {
      const { computeChart } = await import('../engine/kp-chart.js');
      chart = await computeChart({ ...state, mode: 'natal', node: 'mean', yearLen: 365.25, name: state.name || 'Vargas' });
    } catch (err) {
      error.textContent = err.message;
      out.replaceChildren();
      return;
    }
    let active = 1;
    const paint = () => {
      out.replaceChildren();
      const chips = el('div', { class: 'hscroll' });
      for (const n of VARGA_LIST) {
        chips.append(Chip({ label: NAMES[n] || `D${n}`, active: n === active, onClick: () => { active = n; paint(); } }));
      }
      out.append(chips);
      const table = el('div', { class: 'card stack' });
      table.append(el('h2', { text: t('varga.strengthTitle') }));
      for (const planet of chart.planets) {
        const pos = vargaPosition(planet.lon, active);
        table.append(el('p', { text: `${PLANET_MY[planet.id]} · ${SIGN_MY[pos.signIdx]} · ${pos.degInVarga.toFixed(2)}°` }));
      }
      const asc = vargaPosition(chart.asc.lon, active);
      table.append(el('p', { text: `${t('result.lagna', { sign: SIGN_MY[asc.signIdx], deg: Math.floor(asc.degInVarga), min: 0 })}` }));
      out.append(table);
    };
    paint();
  });
  main.append(form, out);
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
