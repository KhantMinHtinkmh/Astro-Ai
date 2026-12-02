import '@fontsource/noto-sans-myanmar/myanmar-400.css';
import '@fontsource/noto-sans-myanmar/myanmar-700.css';
import '@fontsource/padauk/myanmar-400.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-700.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/screens.css';
import './styles/print.css';
import { startRouter, onRoute, navigate } from './core/router.js';
import { setLang, currentLang } from './core/i18n.js';
import { features } from './config/features.js';

const root = document.getElementById('app');
let active = null;
let spinnerTimer = null;

const LOADERS = {
  home: () => import('./screens/home.js'),
  entry: () => import('./screens/entry.js').catch(() => import('./screens/stub.js')),
  calculating: () => import('./screens/calculating.js').catch(() => import('./screens/stub.js')),
  result: () => import('./screens/result/index.js').catch(() => import('./screens/stub.js')),
  readings: () => import('./screens/readings.js').catch(() => import('./screens/stub.js')),
  numerology: () => import('./screens/numerology.js').catch(() => import('./screens/stub.js')),
  trisakka: () => import('./screens/trisakka/index.js').catch(() => import('./screens/stub.js')),
  msann: () => import('./screens/msann/index.js').catch(() => import('./screens/stub.js')),
  muhurat: () => import('./screens/muhurat/index.js').catch(() => import('./screens/stub.js')),
  tarot: () => import('./screens/tarot.js').catch(() => import('./screens/stub.js')),
  sarodaya: () => import('./screens/sarodaya.js').catch(() => import('./screens/stub.js')),
  vargas: () => import('./screens/vargas.js').catch(() => import('./screens/stub.js')),
  books: () => import('./screens/books.js').catch(() => import('./screens/stub.js')),
  book: () => import('./screens/reader.js').catch(() => import('./screens/stub.js')),
  courses: () => import('./screens/courses.js').catch(() => import('./screens/stub.js')),
  course: () => import('./screens/courses.js').catch(() => import('./screens/stub.js')),
  plans: () => import('./screens/plans.js').catch(() => import('./screens/stub.js')),
  profile: () => import('./screens/profile.js').catch(() => import('./screens/stub.js')),
  notifications: () => import('./screens/notifications.js').catch(() => import('./screens/stub.js')),
  key: () => import('./screens/key.js').catch(() => import('./screens/stub.js')),
  'horary-questions': () => import('./screens/horary-questions.js').catch(() => import('./screens/stub.js')),
};

function known(name) {
  if (name === 'key' && !features.redeemKeys) return false;
  return Boolean(LOADERS[name]);
}

async function render(route) {
  if (spinnerTimer) clearTimeout(spinnerTimer);
  const started = performance.now();
  spinnerTimer = setTimeout(() => {
    if (!root.querySelector('.spinner')) {
      const s = document.createElement('div');
      s.className = 'spinner';
      s.setAttribute('role', 'progressbar');
      root.append(s);
    }
  }, 150);
  const name = known(route.name) ? route.name : 'missing';
  const loader = LOADERS[name] || (() => import('./screens/stub.js'));
  const mod = await loader();
  if (performance.now() - started < 150 && spinnerTimer) clearTimeout(spinnerTimer);
  clearTimeout(spinnerTimer);
  active?.unmount?.();
  document.querySelectorAll('.scrim').forEach((node) => node.remove());
  document.getElementById('app')?.removeAttribute('inert');
  root.replaceChildren();
  document.documentElement.lang = currentLang();
  try {
    active = await mod.mount(root, { route, navigate });
  } catch (error) {
    const { ErrorCard } = await import('./ui/kit.js');
    const { t } = await import('./core/i18n.js');
    root.replaceChildren();
    const screen = document.createElement('div');
    screen.className = 'screen';
    const main = document.createElement('main');
    main.className = 'col tool-main stack';
    main.append(ErrorCard({ title: t('error.title'), reason: error.message, onBack: () => navigate('#home') }));
    screen.append(main);
    root.append(screen);
    active = { unmount() { screen.remove(); } };
  }
  const h1 = root.querySelector('h1');
  if (h1) h1.setAttribute('tabindex', '-1');
  h1?.focus?.();
}

setLang(currentLang());
onRoute(render);
startRouter();

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(new URL('../public/sw.js', import.meta.url)).catch(() => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  });
}
