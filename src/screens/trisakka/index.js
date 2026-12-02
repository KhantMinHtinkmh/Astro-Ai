import { el } from '../../core/dom.js';
import { t } from '../../core/i18n.js';
import { PLANET_MY, SIGN_MY } from '../../config/constants.js';
import { screenShell, today, dateRow, validDate } from '../shell.js';
import { Button } from '../../ui/Button.js';
import { TabStrip } from '../../ui/TabStrip.js';
import { Spinner } from '../../ui/Spinner.js';
import { ChartCard } from '../../ui/ChartCard.js';
import { buildChartModel } from '../../charts/chart-model.js';
import { vargaPosition } from '../../engine/vargas.js';
import { vimshottari, utcDate } from '../../engine/kp-dasha.js';

const EXALT = { Su: 0, Mo: 1, Ma: 9, Me: 5, Ju: 3, Ve: 11, Sa: 6 };
const OWN = { Su: [4], Mo: [3], Ma: [0, 7], Me: [2, 5], Ju: [8, 11], Ve: [1, 6], Sa: [9, 10] };

function dignity(id, signIdx) {
  if (EXALT[id] === signIdx) return t('dignity.exalt');
  if (OWN[id]?.includes(signIdx)) return t('dignity.own');
  return t('dignity.neutral');
}

export async function mount(root) {
  const { screen, main } = screenShell(t('tile.trisakka'));
  const state = { ...today(), lat: 16.8409, lon: 96.1735, tz: 6.5, ayanamsa: 'lahiri', name: '' };
  const out = el('div', { class: 'stack' });
  const error = el('div', { class: 'error' });
  main.append(el('h1', { text: t('tile.trisakka') }));
  const form = el('form', { class: 'card stack' });
  form.append(dateRow(state));
  form.append(error);
  form.append(Button({ label: t('tri.submit'), full: true, type: 'submit' }));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!validDate(state)) { error.textContent = t('error.date'); return; }
    out.replaceChildren(Spinner({ caption: t('loading.calc') }));
    let chart;
    try {
      const { computeChart } = await import('../../engine/kp-chart.js');
      chart = await computeChart({ ...state, mode: 'natal', node: 'mean', yearLen: 365.25, name: 'Trisakka' });
    } catch (err) {
      error.textContent = err.message;
      out.replaceChildren();
      return;
    }
    let tab = 'rasi';
    const paint = () => {
      out.replaceChildren();
      out.append(TabStrip({
        tabs: [
          { id: 'rasi', label: t('tri.tab.1') },
          { id: 'dignity', label: t('tri.tab.3') },
          { id: 'dasha', label: t('tri.tab.4') },
        ],
        active: tab,
        onChange(id) { tab = id; paint(); },
      }));
      if (tab === 'rasi') {
        out.append(ChartCard({ model: buildChartModel(chart, { style: 'south-indian', title: t('chart.radix') }), title: t('chart.radix') }));
        out.append(el('h2', { text: 'D9' }));
        for (const planet of chart.planets) {
          const d9 = vargaPosition(planet.lon, 9);
          out.append(el('p', { text: `${PLANET_MY[planet.id]} · ${SIGN_MY[d9.signIdx]}` }));
        }
      } else if (tab === 'dignity') {
        for (const planet of chart.planets) {
          out.append(el('p', { text: `${PLANET_MY[planet.id]} · ${SIGN_MY[planet.signIdx]} · ${dignity(planet.id, planet.signIdx)}` }));
        }
      } else {
        const dasha = vimshottari(chart);
        for (const row of dasha.maha) {
          out.append(el('p', { text: `${PLANET_MY[row.lord]} · ${utcDate(row.startMs)} → ${utcDate(row.endMs)}` }));
        }
      }
    };
    paint();
  });
  main.append(form, out);
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
