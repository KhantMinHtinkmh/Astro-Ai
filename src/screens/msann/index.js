import { el } from '../../core/dom.js';
import { t } from '../../core/i18n.js';
import { WEEKDAY_MY } from '../../config/constants.js';
import { screenShell, today, dateRow, validDate } from '../shell.js';
import { Button } from '../../ui/Button.js';
import { TabStrip } from '../../ui/TabStrip.js';
import { toMyanmar, thingyan, monthGrid } from '../../engine/myanmar-calendar.js';
import { mahabote, angavijja } from '../../engine/msann.js';

const MY = '၀၁၂၃၄၅၆၇၈၉';
const digit = (n) => String(n).replace(/\d/g, (d) => MY[d]);

export async function mount(root) {
  const { screen, main } = screenShell(t('msann.title'));
  const state = { ...today(), weekday: new Date().getDay() };
  let tab = 'sann';
  const body = el('div', { class: 'stack' });
  main.append(el('h1', { text: t('msann.title') }));
  const paint = () => {
    body.replaceChildren();
    if (tab === 'sann') {
      const form = el('form', { class: 'card stack' });
      form.append(dateRow(state));
      const days = el('div', { class: 'hscroll' });
      WEEKDAY_MY.forEach((name, index) => {
        const b = el('button', { type: 'button', class: `chip${state.weekday === index ? ' active' : ''}`, text: name });
        b.addEventListener('click', () => { state.weekday = index; paint(); });
        days.append(b);
      });
      form.append(days);
      form.append(Button({ label: t('msann.submit'), full: true, type: 'submit' }));
      const result = el('div', { class: 'card stack' });
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!validDate(state)) return;
        const my = toMyanmar(state.y, state.m, state.d);
        const board = mahabote({ meYear: my.meYear, weekdayNo: state.weekday });
        result.replaceChildren(el('h2', { text: t('msann.stations') }));
        for (const id of board.order) {
          result.append(el('p', { text: `${board.labels[id]} ${digit(board.stations[id])}` }));
        }
        result.append(el('p', { text: t('msann.applies', { n: digit(board.remainder) }) }));
        result.append(el('p', { text: `မြန်မာနှစ် ${digit(my.meYear)} · ${my.monthName}` }));
      });
      body.append(form, result);
    } else if (tab === 'anga') {
      const grid = angavijja({ weekdayNo: state.weekday, hour: state.hh, minute: state.mm });
      const table = el('div', { class: 'card' });
      table.append(el('h2', { text: t('msann.tab.anga') }));
      for (const row of grid) table.append(el('p', { text: row.map(digit).join(' ') }));
      body.append(table);
    } else if (tab === 'cal') {
      const my = toMyanmar(state.y, state.m, state.d);
      const tg = thingyan(state.y);
      body.append(el('p', { text: t('msann.calendar.era', { year: digit(my.meYear), month: my.monthName }) }));
      const cells = monthGrid(state.y, state.m);
      const wrap = el('div', { class: 'month-grid' });
      for (const cell of cells) wrap.append(el('div', { class: 'cell', text: `${cell.day} ${cell.myanmar.monthName.slice(0, 4)}` }));
      body.append(wrap);
      body.append(el('p', { text: `${t('msann.thingyan.akya')} ${tg.akya.d}/${tg.akya.m}` }));
      body.append(el('p', { text: `${t('msann.thingyan.new')} ${tg.newYear.d}/${tg.newYear.m}` }));
    }
  };
  main.append(TabStrip({
    tabs: [
      { id: 'sann', label: t('msann.tab.sann') },
      { id: 'anga', label: t('msann.tab.anga') },
      { id: 'cal', label: t('msann.tab.cal') },
    ],
    active: tab,
    onChange(id) { tab = id; paint(); },
  }), body);
  paint();
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
