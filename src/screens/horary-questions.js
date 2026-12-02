import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { navigate } from '../core/router.js';
import { screenShell } from './shell.js';

const QUESTIONS = [
  ['job-001', 'အလုပ်ရမလား၊ ဘယ်တော့လဲ?', 'Will I get the job, and when?'],
  ['health-001', 'ဒီလထဲ ကျန်းမာရေး တိုးလာမလား?', 'Will my health improve this month?'],
  ['marriage-001', 'အိမ်ထောင်ဖက်နဲ့ ပြန်ညှိနိုင်မလား?', 'Can we reconcile?'],
  ['travel-001', 'ခရီးထွက်ရင် အဆင်ပြေမလား?', 'Will the journey go smoothly?'],
  ['money-001', 'ဒီသီတင်းပတ် ဝင်ငွေရှိမလား?', 'Will money come in this week?'],
];

export async function mount(root) {
  const { screen, main } = screenShell(t('horary.q.title'));
  main.append(el('h1', { text: t('horary.q.title') }));
  main.append(el('p', { text: t('horary.q.count', { n: QUESTIONS.length }) }));
  const search = el('input', { placeholder: t('horary.q.search'), 'aria-label': t('horary.q.search') });
  const list = el('div');
  function paint() {
    const q = search.value.trim();
    const rows = QUESTIONS.filter((item) => item.join(' ').includes(q));
    list.replaceChildren();
    if (!rows.length) list.append(el('p', { text: t('horary.q.empty') }));
    for (const [id, my] of rows) {
      const b = el('button', { class: 'list-btn', type: 'button', text: my });
      b.addEventListener('click', () => navigate(`#entry?question=${id}`));
      list.append(b);
    }
  }
  search.addEventListener('input', paint);
  main.append(search, list);
  paint();
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
