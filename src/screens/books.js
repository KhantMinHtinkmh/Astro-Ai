import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { BRAND } from '../config/brand.js';
import { screenShell } from './shell.js';
import { Button } from '../ui/Button.js';
import { Chip } from '../ui/Chip.js';

export async function mount(root) {
  const { screen, main } = screenShell(t('tile.books'));
  const data = await fetch(`${import.meta.env.BASE_URL}data/books.json`).then((res) => res.json());
  let filter = 'all';
  let query = '';
  const list = el('div', { class: 'stack' });
  main.append(el('h1', { text: t('books.title', { app: BRAND.name }) }));
  const search = el('input', { placeholder: t('books.search'), 'aria-label': t('books.search') });
  const chips = el('div', { class: 'hscroll' });
  function paint() {
    chips.replaceChildren();
    for (const [id, key] of [['all', 'books.chip.all'], ['kp', 'books.chip.kp'], ['course', 'books.chip.course'], ['other', 'books.chip.other']]) {
      chips.append(Chip({ label: t(key), active: filter === id, onClick: () => { filter = id; paint(); } }));
    }
    const rows = data.books.filter((book) => (filter === 'all' || book.category === filter) && book.title.includes(query));
    list.replaceChildren();
    if (!rows.length) list.append(el('p', { text: t('books.empty') }));
    for (const book of rows) {
      const card = el('article', { class: 'book-card card stack' });
      card.append(el('img', { src: `${import.meta.env.BASE_URL}img/cover.webp`, alt: '', width: '120', height: '160', loading: 'lazy' }));
      card.append(el('h2', { text: book.title }));
      card.append(el('p', { text: book.description }));
      card.append(el('p', { class: 'note', text: t('books.meta', { n: book.pages, mb: book.sizeMb }) }));
      card.append(el('strong', { text: book.priceMmk ? t('books.price', { n: book.priceMmk }) : t('books.free') }));
      const reader = el('div');
      card.append(Button({
        label: t('books.read'),
        onClick: () => {
          reader.replaceChildren(el('p', { text: book.description }), el('p', { text: t('books.page', { i: 1, n: book.pages }) }));
        },
      }), reader);
      list.append(card);
    }
  }
  search.addEventListener('input', () => { query = search.value.trim(); paint(); });
  main.append(search, chips, list);
  paint();
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
