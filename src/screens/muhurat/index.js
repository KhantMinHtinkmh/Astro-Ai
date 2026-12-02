import { el } from '../../core/dom.js';
import { t } from '../../core/i18n.js';
import { screenShell, today, dateRow, validDate } from '../shell.js';
import { Button } from '../../ui/Button.js';
import { InfoCard } from '../../ui/InfoCard.js';
import { solarTimes, formatHour } from '../../engine/muhurta.js';

export async function mount(root) {
  const { screen, main } = screenShell(t('muh.title'));
  const state = { ...today(), lat: 16.8409, lon: 96.1735, tz: 6.5 };
  const out = el('div');
  main.append(el('h1', { text: t('muh.title') }));
  main.append(el('p', { text: 'Yangon, Myanmar' }));
  const form = el('form', { class: 'card stack' });
  form.append(dateRow(state));
  form.append(Button({ label: t('muh.calc'), full: true, type: 'submit' }));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validDate(state)) return;
    const sun = solarTimes(state.y, state.m, state.d, state.lat, state.lon, state.tz);
    out.replaceChildren(InfoCard({
      title: t('muh.title'),
      tone: 'purple',
      rows: [
        { label: 'Sunrise', value: formatHour(sun.sunrise) },
        { label: 'Noon', value: formatHour(sun.noon) },
        { label: 'Sunset', value: formatHour(sun.sunset) },
      ],
    }));
    out.append(el('p', { class: 'note', text: t('muh.panchaka.none') }));
  });
  main.append(form, out);
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
