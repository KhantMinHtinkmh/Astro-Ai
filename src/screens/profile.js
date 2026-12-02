import { el } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { BRAND, safeHttp } from '../config/brand.js';
import { AppHeader } from '../ui/AppHeader.js';

/** Minimal profile so the AGPL source link is on screen. P7 replaces the account forms. */
export async function mount(root) {
  const screen = el('div', { class: 'screen' });
  screen.append(AppHeader({ title: BRAND.name, subtitle: t('profile.title') }));
  const main = el('main', { class: 'col tool-main stack' });
  main.append(el('h1', { text: t('profile.hero') }));
  main.append(el('p', { text: t('profile.version', { v: BRAND.version }) }));
  const about = el('section', { class: 'card stack' });
  about.append(el('h2', { text: t('profile.about') }));
  about.append(el('a', { href: safeHttp(BRAND.sourceUrl), text: t('profile.source'), rel: 'noopener' }));
  about.append(el('p', { text: t('profile.privacyBody') }));
  main.append(about);
  screen.append(main);
  root.append(screen);
  return { unmount() { screen.remove(); } };
}
