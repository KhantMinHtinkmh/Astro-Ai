import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { get } from '../core/store.js';
import { navigate } from '../core/router.js';
import { screenShell } from './shell.js';
import { Button } from '../ui/Button.js';

export async function mount(root) {
  const { screen, main } = screenShell(t('notif.title'));
  main.append(el('h1', { text: t('notif.title') }));
  if (!get('session')) {
    main.append(el('p', { class: 'card', text: t('notif.needLogin') }));
    main.append(Button({ label: t('header.login'), onClick: () => navigate('#profile') }));
  } else {
    main.append(el('p', { text: t('saved.empty') }));
  }
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
