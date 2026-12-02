import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { TOPIC_IDS } from '../config/constants.js';
import { screenShell } from './shell.js';
import { Select } from '../ui/Select.js';
import { getSignificators } from '../engine/kp-significators.js';

export async function mount(root, ctx) {
  const { screen, main } = screenShell(t('readings.natal.title'));
  const raw = sessionStorage.getItem(`kpc:chart:${ctx.route.id}`);
  main.append(el('h1', { text: t('readings.natal.title') }));
  if (!raw) {
    main.append(el('p', { class: 'card', text: t('saved.empty') }));
    root.append(screen);
    return { unmount() { screen.remove(); } };
  }
  const chart = JSON.parse(raw);
  const sig = getSignificators(chart, 'four-step');
  main.append(el('p', { text: t('readings.natal.intro', { name: chart.input.name || '' }) }));
  const body = el('div', { class: 'card stack' });
  const paint = (topic) => {
    const row = sig.byPlanet.Su;
    body.replaceChildren(
      el('h2', { text: t(`topic.${topic}`) }),
      el('p', { text: t('readings.verdict') }),
      el('p', { text: `နေ ၏ အကျိုးဆောင်အိမ်များမှာ ${row.L1.join(', ') || '—'} / ${row.L2.join(', ')} ဖြစ်သည်။ ဤစာပိုဒ်ကို ဤဇာတာ၏ ကိန်းဂဏန်းမှ ရေးထားသည်။` }),
    );
  };
  main.append(Select({
    label: t('readings.pick'),
    value: TOPIC_IDS[0],
    options: TOPIC_IDS.map((id) => ({ value: id, label: t(`topic.${id}`) })),
    onChange: paint,
  }), body);
  paint(TOPIC_IDS[0]);
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
