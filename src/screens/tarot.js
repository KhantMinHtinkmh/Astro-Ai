import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { screenShell } from './shell.js';
import { Button } from '../ui/Button.js';
import { Chip } from '../ui/Chip.js';
import { deck, shuffleIds, paragraph } from '../engine/tarot.js';

const SPREADS = [
  { id: 'one', n: 1, key: 'tarot.spread.one' },
  { id: 'three', n: 3, key: 'tarot.spread.three' },
  { id: 'twelve', n: 12, key: 'tarot.spread.twelve' },
  { id: 'question', n: 1, key: 'tarot.spread.question' },
  { id: 'remedy', n: 1, key: 'tarot.spread.remedy' },
];

export async function mount(root) {
  const { screen, main } = screenShell(t('tarot.header'));
  const cards = deck();
  const byId = Object.fromEntries(cards.map((card) => [card.id, card]));
  let spread = SPREADS[0];
  let order = [];
  let picked = [];
  const body = el('div', { class: 'stack' });
  main.append(el('h1', { text: t('tarot.header') }));
  main.append(el('p', { text: t('tarot.deck') }));
  const chips = el('div', { class: 'hscroll' });
  function paintChips() {
    chips.replaceChildren();
    for (const item of SPREADS) {
      chips.append(Chip({ label: t(item.key), active: item.id === spread.id, onClick: () => { spread = item; picked = []; order = []; paint(); } }));
    }
  }
  function paint() {
    paintChips();
    body.replaceChildren();
    body.append(Button({
      label: t('tarot.reshuffle'),
      onClick: () => { order = shuffleIds(); picked = []; paint(); },
    }));
    if (!order.length) {
      body.append(el('p', { text: t('tarot.shuffle') }));
      return;
    }
    const need = spread.n - picked.length;
    body.append(el('p', { text: need > 0 ? t('tarot.pickMore', { n: need }) : t('tarot.picked') }));
    if (need > 0) {
      const grid = el('div', { class: 'tarot-grid' });
      order.slice(0, 12).forEach((id, index) => {
        if (picked.includes(id)) return;
        const b = el('button', {
          class: 'tarot-slot',
          type: 'button',
          'aria-label': t('tarot.card.aria', { n: index + 1 }),
          style: { backgroundImage: `url("${import.meta.env.BASE_URL}img/tarot/back.webp")`, backgroundSize: 'cover' },
        });
        b.append(document.createTextNode(t('tarot.card.aria', { n: index + 1 })));
        b.addEventListener('click', () => { picked.push(id); paint(); });
        grid.append(b);
      });
      body.append(grid);
      return;
    }
    body.append(el('h2', { text: t('tarot.reading') }));
    picked.forEach((id, index) => {
      const card = byId[id];
      const label = spread.id === 'three' ? [t('tarot.past'), t('tarot.present'), t('tarot.future')][index] : t('tarot.month', { n: index + 1 });
      body.append(el('p', { text: paragraph(card, label) }));
    });
    body.append(el('p', { class: 'note', text: t('tarot.disclaimer') }));
    body.append(Chip({ label: t('tarot.source.static'), active: true }));
  }
  main.append(chips, body);
  paint();
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
