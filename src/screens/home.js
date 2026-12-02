import { el, clear } from '../core/dom.js';
import { t, onLang } from '../core/i18n.js';
import { TILES } from '../config/constants.js';
import { LangPills, BalancePill, BellButton, ProfileCard, Tile, HomeNav, PromoModal, shouldShowPromo } from '../ui/kit.js';

export async function mount(root) {
  const stops = [];
  const screen = el('div', { class: 'screen screen-home' });
  const bg = el('div', { class: 'home-bg', 'aria-hidden': 'true' });
  try {
    const url = new URL('../assets/bg-home.webp', import.meta.url).href;
    bg.style.backgroundImage = `url("${url}")`;
  } catch { /* css fallback */ }
  const veil = el('div', { class: 'home-veil', 'aria-hidden': 'true' });
  const top = el('header', { class: 'home-top' });
  const topRow = el('div', { class: 'home-top-row' });
  const main = el('main', { class: 'col home-main' });
  const h1 = el('h1', { class: 'sr-only', text: t('home.section') });
  screen.append(bg, veil, top, main);
  root.append(screen);

  function paint() {
    clear(topRow);
    topRow.append(LangPills(), el('span', { class: 'row' }, [BalancePill(), BellButton()]));
    clear(top);
    top.append(topRow);
    clear(main);
    const section = el('h2', { class: 'section-title' });
    section.append(document.createTextNode(t('home.section')), el('span', { class: 'gold-stub' }));
    const grid = el('div', { class: 'grid-2' });
    for (const tile of TILES) {
      grid.append(Tile({
        icon: new URL(`../assets/tiles/${tile.icon}.webp`, import.meta.url).href,
        label: t(tile.key),
        href: tile.hash,
      }));
    }
    main.append(h1, ProfileCard(), section, grid);
    h1.textContent = t('home.section');
    screen.querySelector('.floating-nav')?.remove();
    screen.append(HomeNav('home'));
  }
  paint();
  stops.push(onLang(paint));

  if (shouldShowPromo()) {
    const app = document.getElementById('app');
    app?.setAttribute('inert', '');
    const modal = PromoModal({
      onDismiss() { app?.removeAttribute('inert'); },
    });
    // PromoModal dismiss removes inert itself; keep a second path.
    document.body.append(modal);
    stops.push(() => modal.remove());
  }

  const offline = el('div', { class: 'offline-banner', hidden: navigator.onLine, text: t('offline.banner') });
  screen.prepend(offline);
  const onOff = () => { offline.hidden = navigator.onLine; };
  window.addEventListener('online', onOff);
  window.addEventListener('offline', onOff);
  stops.push(() => {
    window.removeEventListener('online', onOff);
    window.removeEventListener('offline', onOff);
  });

  queueMicrotask(() => h1.focus?.());
  return {
    unmount() {
      for (const stop of stops) stop();
      screen.remove();
      document.querySelector('.scrim')?.remove();
      document.getElementById('app')?.removeAttribute('inert');
    },
  };
}
