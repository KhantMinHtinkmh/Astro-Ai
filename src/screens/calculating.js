import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { get } from '../core/store.js';
import { navigate } from '../core/router.js';
import { AppHeader } from '../ui/AppHeader.js';
import { Spinner } from '../ui/Spinner.js';
import { ErrorCard } from '../ui/kit.js';

export async function mount(root) {
  const input = get('pending');
  const screen = el('div', { class: 'screen' });
  screen.append(AppHeader({ subtitle: t('result.header') }));
  const main = el('main', { class: 'col tool-main' });
  main.append(el('h1', { class: 'sr-only', text: t('loading.calc') }));
  main.append(Spinner({ caption: t('loading.calc'), sub: input?.name || '' }));
  screen.append(main);
  root.append(screen);
  const started = Date.now();
  try {
    if (!input) throw new Error('missing input');
    const { computeChart } = await import('../engine/kp-chart.js');
    const { horaryChart } = await import('../engine/kp-horary.js');
    const chart = input.mode === 'horary' && input.horary?.tsp !== false ? await horaryChart(input) : await computeChart(input);
    const id = (globalThis.crypto?.randomUUID?.() || `c${Date.now()}`);
    sessionStorage.setItem(`kpc:chart:${id}`, JSON.stringify(chart));
    const wait = Math.max(0, 400 - (Date.now() - started));
    setTimeout(() => navigate(`#result/${id}`, { replace: true }), wait);
  } catch (error) {
    main.replaceChildren(ErrorCard({
      title: t('error.calc'),
      reason: error.message,
      onRetry: () => navigate('#calculating', { replace: true }),
      onBack: () => navigate('#entry'),
    }));
  }
  return { unmount() { screen.remove(); } };
}
