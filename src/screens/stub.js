import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { AppHeader } from '../ui/AppHeader.js';
import { Button } from '../ui/Button.js';
import { navigate } from '../core/router.js';

const TITLES = {
  entry: 'entry.screen',
  numerology: 'tile.numerology',
  trisakka: 'tile.trisakka',
  msann: 'msann.title',
  muhurat: 'muh.title',
  tarot: 'tarot.header',
  sarodaya: 'saro.title',
  vargas: 'varga.title',
  books: 'tile.books',
  courses: 'tile.courses',
  plans: 'plans.title',
  profile: 'profile.title',
  notifications: 'notif.title',
  key: 'key.title',
  calculating: 'result.header',
};

export async function mount(root, ctx) {
  const name = ctx?.route?.name || 'home';
  const screen = el('div', { class: 'screen' });
  const titleKey = TITLES[name] || 'notFound.title';
  screen.append(AppHeader({ title: t(titleKey), subtitle: t(titleKey), showBack: true }));
  const main = el('main', { class: 'col tool-main stack' });
  main.append(el('h1', { text: t(titleKey) }));
  if (name === 'missing') {
    main.append(el('p', { text: t('notFound.title') }));
    main.append(Button({ label: t('notFound.home'), onClick: () => navigate('#home') }));
  } else {
    main.append(el('p', { class: 'card', text: t('stub.soon') }));
  }
  screen.append(main);
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
