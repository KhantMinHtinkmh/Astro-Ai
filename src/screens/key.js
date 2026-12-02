import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { screenShell } from './shell.js';
import { KeyRedeemCard } from '../ui/KeyRedeemCard.js';

export async function mount(root) {
  const { screen, main } = screenShell(t('key.title'));
  let status = '';
  let message = '';
  const host = el('div');
  function paint() {
    host.replaceChildren(KeyRedeemCard({
      status,
      message,
      onSubmit(code) {
        const value = String(code || '').trim();
        status = 'error';
        message = value.length < 8 ? t('key.bad') : t('key.needLogin');
        paint();
      },
    }));
  }
  main.append(el('h1', { class: 'sr-only', text: t('key.title') }), host);
  paint();
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
