import { el, clear, trapFocus } from '../core/dom.js';
import { t, setLang, currentLang, formatNumber } from '../core/i18n.js';
import { get, subscribe } from '../core/store.js';
import { navigate } from '../core/router.js';
import { features } from '../config/features.js';
import { BRAND, safeHttp, trialLabel } from '../config/brand.js';
import { Icon } from './Icon.js';
import { Logo } from './Logo.js';
import { balanceLine } from '../core/format.js';
import { emit } from '../core/bus.js';
import { writeRaw } from '../core/storage.js';

export { Icon, Logo };

function listen(node, event, fn) {
  if (fn) node.addEventListener(event, fn);
  return node;
}

export function Button({ variant = 'primary', label = '', onClick, loading = false, disabled = false, full = false, type = 'button', icon }) {
  const btn = el('button', {
    class: `btn btn-${variant}${full ? ' btn-full' : ''}`,
    type,
    disabled: disabled || loading || undefined,
    'aria-busy': loading ? 'true' : 'false',
  });
  if (icon) btn.append(Icon(icon, 18));
  btn.append(document.createTextNode(loading ? t('loading.generic') : label));
  listen(btn, 'click', onClick);
  return btn;
}

export function AppHeader({ title, subtitle, onBack, showBack = true }) {
  const header = el('header', { class: 'sticky-header' });
  const inner = el('div', { class: 'col header-inner' });
  const back = el('button', { class: 'icon-btn plain', type: 'button', 'aria-label': t('header.back') });
  back.append(Icon('back'));
  back.addEventListener('click', () => (onBack ? onBack() : navigate('#home')));
  if (!showBack) back.hidden = true;
  const titles = el('div', { class: 'header-title' });
  titles.append(el('span', { text: title || BRAND.name }));
  if (subtitle) titles.append(el('span', { class: 'header-sub', text: subtitle }));
  const session = get('session');
  const account = el('button', {
    class: 'icon-btn plain',
    type: 'button',
    'aria-label': t('header.loginAria'),
    text: session ? String(session.email || 'A').slice(0, 1).toUpperCase() : '',
  });
  if (!session) account.append(document.createTextNode(t('header.login')));
  account.addEventListener('click', () => navigate('#profile'));
  inner.append(back, titles, account);
  header.append(inner);
  return header;
}

export function SubNav({ items, active }) {
  const nav = el('nav', { class: 'subnav glass', 'aria-label': 'sub' });
  for (const item of items) {
    if (item.hidden) continue;
    const a = el('a', {
      class: `nav-item${item.id === active ? ' active' : ''}`,
      href: item.href,
      text: item.label,
    });
    nav.append(a);
  }
  return nav;
}

export function HomeNav(active = 'home') {
  const nav = el('nav', { class: 'floating-nav glass', 'aria-label': 'home' });
  const items = [
    { id: 'home', href: '#home', key: 'nav.home', icon: 'home' },
    { id: 'topup', href: '#plans?topup=1', key: 'nav.topup', icon: 'wallet' },
    { id: 'profile', href: '#profile', key: 'nav.profile', icon: 'user' },
  ];
  for (const item of items) {
    const a = el('a', { class: `nav-item${item.id === active ? ' active' : ''}`, href: item.href });
    a.append(Icon(item.icon, 18), el('span', { text: t(item.key) }));
    nav.append(a);
  }
  return nav;
}

export function LangPills() {
  const wrap = el('div', { class: 'pills', role: 'group' });
  const draw = () => {
    clear(wrap);
    for (const lang of ['my', 'en']) {
      const b = el('button', {
        class: `pill${currentLang() === lang ? ' active' : ''}`,
        type: 'button',
        'aria-pressed': currentLang() === lang ? 'true' : 'false',
        text: t(lang === 'my' ? 'lang.my' : 'lang.en'),
      });
      b.addEventListener('click', () => setLang(lang));
      wrap.append(b);
    }
  };
  draw();
  subscribe('lang', draw);
  return wrap;
}

export function BalancePill() {
  const b = el('button', { class: 'balance-pill', type: 'button' });
  const draw = () => {
    const n = get('wallet')?.balanceMmk ?? 0;
    b.textContent = balanceLine(n, currentLang());
  };
  draw();
  b.addEventListener('click', () => navigate('#plans'));
  subscribe('lang', draw);
  subscribe('wallet', draw);
  return b;
}

export function BellButton() {
  const b = el('button', { class: 'bell', type: 'button', 'aria-label': t('home.bell') });
  const draw = () => {
    clear(b);
    b.append(Icon('bell', 18));
    const count = get('session') ? (get('unreadCount') || 0) : 0;
    if (count > 0) b.append(el('span', { class: 'badge', text: count > 99 ? '99+' : String(count) }));
  };
  draw();
  b.addEventListener('click', () => navigate('#notifications'));
  subscribe('unreadCount', draw);
  subscribe('session', draw);
  return b;
}

export function ProfileCard() {
  const btn = el('button', { class: 'profile-card glass', type: 'button' });
  const draw = () => {
    clear(btn);
    const session = get('session');
    const initial = (session?.name || session?.email || BRAND.name || 'A').trim().slice(0, 1).toUpperCase();
    const avatar = el('span', { class: 'avatar', text: initial });
    const cam = el('span', { class: 'cam' });
    cam.append(Icon('camera', 12));
    avatar.append(cam);
    const text = el('span', { class: 'stack' });
    const name = session?.name || `✦ ${BRAND.name}`;
    text.append(el('strong', { text: name }));
    text.append(el('span', { text: t('home.tagline') }));
    text.append(el('span', { class: 'version-pill', text: t('home.version', { v: BRAND.version }) }));
    btn.append(avatar, text);
  };
  draw();
  btn.addEventListener('click', () => navigate('#profile'));
  subscribe('lang', draw);
  subscribe('session', draw);
  return btn;
}

export function Tile({ icon, label, href, locked = false }) {
  const a = el('a', { class: 'tile glass', href });
  const img = el('img', { src: icon, alt: '', width: '64', height: '64', loading: 'lazy' });
  a.append(img, el('span', { text: label }));
  if (locked) a.append(Icon('lock', 16));
  return a;
}

export function Modal({ title, onClose, children, wide = false }) {
  const scrim = el('div', { class: 'scrim', role: 'dialog', 'aria-modal': 'true', 'aria-label': title || '' });
  const card = el('div', { class: `modal-card card${wide ? '' : ''}` });
  const head = el('div', { class: 'spread' });
  head.append(el('h2', { text: title || '', style: { margin: '0', fontSize: 'var(--fs-lg)' } }));
  const close = el('button', { class: 'icon-btn plain', type: 'button', 'aria-label': t('common.close') });
  close.append(Icon('close', 18));
  close.addEventListener('click', () => onClose?.());
  head.append(close);
  card.append(head);
  const body = el('div', {});
  const nodes = Array.isArray(children) ? children : [children];
  for (const child of nodes) if (child) body.append(child);
  card.append(body);
  scrim.append(card);
  card.addEventListener('click', (e) => e.stopPropagation());
  scrim.addEventListener('click', () => onClose?.());
  const release = trapFocus(scrim, { onEscape: () => onClose?.() });
  scrim.release = release;
  return scrim;
}

export function WelcomeModal() { return PromoModal(); }

let promoRelease = null;

export function PromoModal({ onDismiss } = {}) {
  const scrim = el('div', { class: 'scrim', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('promo.title') });
  const card = el('div', { class: 'welcome-card' });
  const moon = el('div', { class: 'moon-badge' });
  moon.append(Icon('moon', 28));
  card.append(moon);
  card.append(el('div', { class: 'eyebrow', text: t('modal.eyebrow', { app: BRAND.name }) }));
  card.append(el('h2', { text: t('promo.title') }));
  card.append(el('p', { text: t('modal.body') }));
  const join = el('a', {
    class: 'btn btn-gold btn-full',
    href: safeHttp(features.promo.channelUrl),
    target: '_blank',
    rel: 'noopener',
    text: t('promo.join'),
  });
  join.addEventListener('click', () => dismiss(true));
  const later = el('button', { class: 'btn btn-ghost btn-full', type: 'button', text: t('promo.later'), style: { color: 'var(--gold)' } });
  later.addEventListener('click', () => dismiss(false));
  card.append(join, later);
  scrim.append(card);
  card.addEventListener('click', (e) => e.stopPropagation());
  scrim.addEventListener('click', () => dismiss(false));
  function dismiss() {
    const until = Date.now() + features.promo.intervalDays * 86400000;
    writeRaw('kpc:welcome', String(until));
    promoRelease?.();
    scrim.remove();
    document.getElementById('app')?.removeAttribute('inert');
    onDismiss?.();
  }
  promoRelease = trapFocus(scrim, { onEscape: () => dismiss() });
  return scrim;
}

export function shouldShowPromo() {
  if (!features.promo.enabled) return false;
  const raw = localStorage.getItem('kpc:welcome');
  if (!raw) return true;
  const until = Number(raw);
  return !Number.isFinite(until) || Date.now() >= until;
}

export function Field({ label, value = '', type = 'text', placeholder = '', hint, error, disabled = false, onInput, id, name, suffix }) {
  const wrap = el('div', { class: 'field' });
  const box = el('div', { class: 'field-box' });
  const inputId = id || `f-${Math.random().toString(36).slice(2, 7)}`;
  box.append(el('label', { class: 'mini-label', for: inputId, text: label || '' }));
  const row = el('div', { class: 'row' });
  const input = el('input', { id: inputId, name: name || inputId, type, value, placeholder, disabled: disabled || undefined });
  if (error) input.setAttribute('aria-invalid', 'true');
  if (onInput) input.addEventListener('input', (e) => onInput(e.target.value, e));
  row.append(input);
  if (suffix) row.append(suffix);
  box.append(row);
  wrap.append(box);
  if (hint) wrap.append(el('div', { class: 'note', text: hint }));
  if (error) wrap.append(el('div', { class: 'error', text: error }));
  wrap.input = input;
  return wrap;
}

export function NumberStepper({ value, step = 0.0001, min = -180, max = 180, suffix = '', onChange, label }) {
  const wrap = el('div', { class: 'field' });
  wrap.append(el('div', { class: 'mini-label', text: label || '' }));
  const row = el('div', { class: 'stepper' });
  const input = el('input', { type: 'text', value: String(value), inputmode: 'decimal' });
  const minus = el('button', { type: 'button', 'aria-label': 'minus', text: '−' });
  const plus = el('button', { type: 'button', 'aria-label': 'plus', text: '+' });
  let hold = step;
  function set(next) {
    const n = Math.min(max, Math.max(min, Number(next)));
    if (!Number.isFinite(n)) return;
    input.value = String(Math.round(n * 10000) / 10000);
    onChange?.(Number(input.value));
  }
  minus.addEventListener('click', () => set(Number(input.value) - hold));
  plus.addEventListener('click', () => set(Number(input.value) + hold));
  input.addEventListener('change', () => set(input.value));
  row.append(minus, input, plus);
  if (suffix) row.append(el('span', { text: suffix }));
  wrap.append(row);
  wrap.input = input;
  return wrap;
}

export function DateTriple({ day, month, year, onChange }) {
  const wrap = el('div', { class: 'date-triple' });
  const refs = {};
  for (const [key, label, val] of [['day', t('entry.day'), day], ['month', t('entry.month'), month], ['year', t('entry.year'), year]]) {
    const field = Field({ label, value: val ?? '', type: 'number', onInput: (v) => { refs[key] = v; emitChange(); } });
    refs[key] = val;
    wrap.append(field);
  }
  function emitChange() {
    onChange?.({ day: Number(refs.day), month: Number(refs.month), year: Number(refs.year) });
  }
  const err = el('div', { class: 'error' });
  wrap.append(err);
  wrap.setError = (msg) => { err.textContent = msg || ''; };
  return wrap;
}

export function TimeInput({ h, m, s, onChange, label }) {
  const wrap = Field({
    label: label || t('entry.time'),
    value: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`,
    onInput: (v) => {
      const [hh, mm, ss] = v.split(':').map((x) => Number(x));
      onChange?.({ h: hh || 0, m: mm || 0, s: ss || 0 });
    },
  });
  wrap.input.setAttribute('inputmode', 'numeric');
  return wrap;
}

export function Select({ options, value, onChange, label, id }) {
  const wrap = el('div', { class: 'field' });
  const box = el('div', { class: 'field-box' });
  if (label) box.append(el('label', { class: 'mini-label', text: label }));
  const select = el('select', { id: id || undefined });
  for (const opt of options) {
    const o = el('option', { value: opt.value, text: opt.label });
    if (opt.value === value) o.selected = true;
    select.append(o);
  }
  select.addEventListener('change', () => onChange?.(select.value));
  box.append(select);
  wrap.append(box);
  wrap.select = select;
  return wrap;
}

export function LocationButton({ city, onPick }) {
  const btn = el('button', { class: 'btn btn-secondary btn-full', type: 'button' });
  const name = city ? `${city.en || city.name || ''}${city.country ? `, ${city.country}` : ''}` : 'Yangon, Myanmar';
  btn.append(document.createTextNode(`${name} ▾`));
  btn.addEventListener('click', () => onPick?.());
  return btn;
}

export function Segmented({ items, active, onChange }) {
  const wrap = el('div', { class: 'segmented', role: 'tablist' });
  for (const item of items) {
    const b = el('button', {
      type: 'button', role: 'tab',
      class: item.id === active ? 'active' : '',
      'aria-selected': item.id === active ? 'true' : 'false',
      text: item.label,
    });
    b.addEventListener('click', () => onChange?.(item.id));
    wrap.append(b);
  }
  return wrap;
}

export function Toggle({ label, on = false, onChange }) {
  const row = el('div', { class: 'toggle' });
  row.append(el('span', { text: label }));
  const sw = el('button', { class: `switch${on ? ' on' : ''}`, type: 'button', role: 'switch', 'aria-checked': on ? 'true' : 'false', 'aria-label': label });
  sw.append(el('i'));
  sw.addEventListener('click', () => onChange?.(!on));
  row.append(sw);
  return row;
}

export function Chip({ label, active = false, color, onClick }) {
  const b = el('button', { class: `chip${active ? ' active' : ''}${color ? ` ${color}` : ''}`, type: 'button', text: label });
  if (onClick) b.addEventListener('click', onClick);
  return b;
}

export function TabStrip({ tabs, active, onChange, label }) {
  const wrap = el('div', { class: 'tabs hscroll', role: 'tablist', 'aria-label': label || 'tabs' });
  tabs.forEach((tab, index) => {
    const b = el('button', {
      class: 'tab', role: 'tab', id: `tab-${tab.id}`,
      'aria-selected': tab.id === active ? 'true' : 'false',
      tabindex: tab.id === active ? '0' : '-1',
      text: tab.label,
    });
    b.addEventListener('click', () => onChange?.(tab.id));
    b.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      const next = tabs[(index + dir + tabs.length) % tabs.length];
      onChange?.(next.id);
    });
    wrap.append(b);
    if (tab.id === active) queueMicrotask(() => b.scrollIntoView({ inline: 'center', block: 'nearest' }));
  });
  return wrap;
}

export function Accordion({ items }) {
  const wrap = el('div', { class: 'accordion card' });
  for (const item of items) {
    const d = el('details', {});
    if (item.open) d.open = true;
    const s = el('summary', {});
    s.append(document.createTextNode(item.title), Icon('chevron-down', 16));
    d.append(s);
    const body = el('div', {});
    if (typeof item.body === 'string') body.append(document.createTextNode(item.body));
    else if (item.body) body.append(item.body);
    d.append(body);
    wrap.append(d);
  }
  return wrap;
}

export function InfoCard({ title, rows = [], tone = 'purple' }) {
  const card = el('section', { class: `info-card card ${tone}` });
  card.append(el('header', { text: title || '' }));
  const body = el('div', { class: 'rows' });
  for (const row of rows) {
    const line = el('div');
    line.append(el('span', { text: row.label }), el('strong', { text: row.value }));
    body.append(line);
  }
  card.append(body);
  return card;
}

export function DataTable({ cols, rows, caption }) {
  const wrap = el('div', { class: 'table-wrap' });
  const table = el('table');
  if (caption) table.append(el('caption', { class: 'sr-only', text: caption }));
  const thead = el('thead');
  const hr = el('tr');
  cols.forEach((c, i) => hr.append(el('th', { text: c.label, scope: 'col', style: i === 0 ? { position: 'sticky', left: '0' } : undefined })));
  thead.append(hr);
  const tb = el('tbody');
  for (const row of rows) {
    const tr = el('tr');
    cols.forEach((c) => {
      const value = row[c.key];
      const td = el('td', { class: row.retro && c.key === 'planet' ? 'retro' : '', text: value == null ? '' : String(value) });
      tr.append(td);
    });
    tb.append(tr);
  }
  table.append(thead, tb);
  wrap.append(table);
  return wrap;
}

export function ChartCard({ model, title }) {
  const theme = ['classic', 'midnight', 'lavender', 'emerald'].includes(model?.theme) ? model.theme : 'classic';
  const card = el('section', { class: `chart-frame chart-theme-${theme}` });
  card.append(el('h3', { text: title || model?.title || '', style: { textAlign: 'center', margin: '4px 0' } }));
  const host = el('div', { class: 'chart-host' });
  card.append(host);
  const legend = el('div', { class: 'legend' });
  legend.append(el('span', { text: t('chart.legend.moon') }), el('span', { text: t('chart.legend.retro') }));
  card.append(legend);
  if (model) {
    import('../charts/index.js').then(({ renderChart }) => {
      const svg = renderChart(model);
      if (svg.startsWith('<svg') && !/script|javascript:/i.test(svg)) host.innerHTML = svg;
      const tip = el('div', { class: 'note', role: 'status' });
      card.append(tip);
      host.addEventListener('click', (e) => {
        const planet = e.target.closest?.('[data-planet]');
        const house = e.target.closest?.('[data-house],[data-sign]');
        if (planet) tip.textContent = planet.getAttribute('data-planet');
        else if (house) tip.textContent = house.getAttribute('data-house') || house.getAttribute('data-sign');
      });
    }).catch(() => host.append(el('p', { text: title || '' })));
    const table = el('table', { class: 'sr-table' });
    const tb = el('tbody');
    for (const house of model.houses || []) {
      const tr = el('tr');
      tr.append(el('td', { text: String(house.n) }), el('td', { text: String(house.signIdx) }), el('td', { text: (house.planets || []).map((p) => p.label).join(' ') }));
      tb.append(tr);
    }
    table.append(tb);
    card.append(table);
  }
  return card;
}

export function Spinner({ caption, sub }) {
  const wrap = el('div', { class: 'spinner-wrap', 'aria-live': 'polite' });
  wrap.append(el('div', { class: 'spinner', role: 'progressbar' }));
  if (caption) wrap.append(el('strong', { text: caption }));
  if (sub) wrap.append(el('div', { class: 'sub', text: sub }));
  return wrap;
}

export function EmptyState({ icon = 'search', text }) {
  const wrap = el('div', { class: 'empty' });
  wrap.append(Icon(icon, 28), el('p', { text: text || '' }));
  return wrap;
}

let toastTimer;
export function Toast(message) {
  document.querySelector('.toast')?.remove();
  const node = el('div', { class: 'toast', role: 'status', text: message });
  document.body.append(node);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.remove(), 3000);
  return node;
}

export function PremiumLine({ module }) {
  return el('div', { class: 'premium-line', text: t('plans.premiumLine', { module }) });
}

export function Paywall({ module, priceMmk }) {
  const box = el('div', { class: 'paywall' });
  box.append(el('p', { text: t('num.paywall', { n: priceMmk ?? features.numerologyPriceMmk }) }));
  const link = el('a', { href: `#plans`, text: 'Plans ›' });
  box.append(link);
  box.dataset.module = module || '';
  return box;
}

export function PlanCard({ plan }) {
  const card = el('article', { class: 'plan-card card' });
  card.append(el('h3', { text: plan.name?.my || plan.name || plan.id }));
  const price = plan.priceMmk === 0 ? t('plans.freePrice') : (plan.priceMmk ? t('plans.price', { n: plan.priceMmk }) : '');
  if (price) card.append(el('p', { text: price }));
  const list = el('ul');
  for (const feature of plan.features || []) {
    const li = el('li', { class: feature.included ? 'tick' : 'cross', text: `${feature.included ? '✓' : '✗'} ${feature.label}` });
    list.append(li);
  }
  card.append(list);
  if (plan.current) card.append(el('p', { class: 'premium-line', text: t('plans.current') }));
  else if (plan.priceMmk !== 0) card.append(Button({ label: t('plans.buy'), onClick: () => emit('buy-plan', plan) }));
  return card;
}

export function BookCard({ book, onRead, onDownload }) {
  const card = el('article', { class: 'book-card card' });
  card.append(el('img', { src: book.cover || '/img/cover-generic.svg', alt: '', loading: 'lazy', width: '280', height: '140' }));
  card.append(el('h3', { text: book.title }));
  card.append(el('p', { text: book.description || '' }));
  card.append(el('p', { class: 'note', text: t('books.meta', { n: book.pages, mb: book.sizeMb }) }));
  card.append(el('strong', { text: book.priceMmk ? t('books.price', { n: book.priceMmk }) : t('books.free') }));
  const row = el('div', { class: 'row' });
  row.append(Button({ label: t('books.read'), onClick: () => onRead?.(book) }));
  row.append(Button({ variant: 'secondary', label: t('books.download'), onClick: () => onDownload?.(book) }));
  card.append(row);
  return card;
}

export function PdfReader({ title, onClose, page = 1, pages = 1, onPrev, onNext, canvas }) {
  const dialog = el('div', { class: 'reader-dialog', role: 'dialog', 'aria-modal': 'true', 'aria-label': title });
  const bar = el('div', { class: 'reader-toolbar' });
  bar.append(el('strong', { text: title }));
  const close = el('button', { class: 'icon-btn plain', type: 'button', 'aria-label': t('books.close') });
  close.append(Icon('close'));
  close.addEventListener('click', () => onClose?.());
  bar.append(close);
  const tools = el('div', { class: 'reader-toolbar' });
  tools.append(Button({ variant: 'secondary', label: t('books.prev'), onClick: onPrev }));
  tools.append(el('span', { text: t('books.page', { i: page, n: pages }) }));
  tools.append(Button({ variant: 'secondary', label: t('books.next'), onClick: onNext }));
  const stage = el('div', { class: 'reader-canvas' });
  if (canvas) stage.append(canvas);
  dialog.append(bar, tools, stage);
  return dialog;
}

export function CourseCard({ n, title, level, group = 'violet', onClick }) {
  const btn = el('button', { class: `course-card card ${group}`, type: 'button' });
  btn.append(el('strong', { text: `${String(n).padStart(2, '0')}  ${title}` }));
  btn.append(el('div', { class: 'note', text: level || '' }));
  btn.append(Icon('chevron-right', 18));
  btn.addEventListener('click', onClick);
  return btn;
}

export function NotificationCard({ title, body, time, unread }) {
  const card = el('article', { class: 'card' });
  const head = el('div', { class: 'spread' });
  head.append(el('strong', { text: title }));
  if (unread) head.append(el('span', { class: 'dot', 'aria-label': 'unread' }));
  card.append(head, el('p', { text: body || '' }), el('div', { class: 'note', text: time || '' }));
  return card;
}

export function ColorSwatchRow({ colors, value, onChange, label }) {
  const wrap = el('div', {});
  wrap.append(el('div', { class: 'mini-label', text: label || t('ebook.color') }));
  const row = el('div', { class: 'swatches', role: 'radiogroup' });
  for (const color of colors) {
    const b = el('button', {
      class: 'swatch', type: 'button', role: 'radio',
      'aria-checked': color === value ? 'true' : 'false',
      'aria-label': color,
      style: { background: color },
    });
    b.addEventListener('click', () => onChange?.(color));
    row.append(b);
  }
  wrap.append(row);
  return wrap;
}

export function AvatarPicker({ label, onPick }) {
  const b = Button({ variant: 'secondary', label: label || t('profile.photo'), onClick: onPick, icon: 'camera' });
  return b;
}

export function HouseBadges({ support = [], obstruct = [] }) {
  const row = el('div', { class: 'row', style: { flexWrap: 'wrap' } });
  for (const n of support) row.append(Chip({ label: String(n), color: 'ok' }));
  for (const n of obstruct) row.append(Chip({ label: String(n), color: 'bad' }));
  return row;
}

export function QuestionPicker({ bank, onPick, query = '', onQuery }) {
  const wrap = el('div', { class: 'stack' });
  wrap.append(el('h1', { text: t('horary.q.title') }));
  wrap.append(el('p', { text: t('horary.q.count', { n: bank?.count || 0 }) }));
  const search = el('input', { placeholder: t('horary.q.search'), value: query, 'aria-label': t('horary.q.search') });
  search.addEventListener('input', () => onQuery?.(search.value));
  wrap.append(search);
  const list = el('div');
  const q = (query || '').trim().toLowerCase();
  const questions = (bank?.questions || []).filter((item) => {
    if (!q) return true;
    const blob = `${item.text.my} ${item.text.en} ${item.categoryId}`.toLowerCase();
    return q.split(/\s+/).every((token) => blob.includes(token));
  });
  if (!questions.length) list.append(EmptyState({ text: t('horary.q.empty') }));
  for (const item of questions.slice(0, 80)) {
    const row = el('button', { class: 'list-btn', type: 'button' });
    row.append(el('div', { text: currentLang() === 'en' ? item.text.en : item.text.my }));
    row.append(HouseBadges({ support: item.supportHouses, obstruct: item.obstructHouses }));
    row.addEventListener('click', () => onPick?.(item));
    list.append(row);
  }
  wrap.append(list);
  return wrap;
}

export function SavedChartsSheet({ title, rows = [], onLoad, onDelete, empty }) {
  const wrap = el('div', { class: 'stack' });
  wrap.append(el('h2', { text: title }));
  if (!rows.length) wrap.append(EmptyState({ text: empty || t('saved.empty') }));
  for (const row of rows) {
    const line = el('div', { class: 'saved-row' });
    const open = el('button', { type: 'button', class: 'saved-row', style: { display: 'contents' } });
    const initial = el('span', { class: 'avatar', style: { width: '36px', height: '36px' }, text: (row.name || '?').slice(0, 1) });
    const meta = el('span');
    meta.append(el('strong', { text: row.name || '' }), el('div', { class: 'note', text: row.sub || '' }));
    open.append(initial, meta);
    open.addEventListener('click', () => onLoad?.(row));
    const del = el('button', { type: 'button', 'aria-label': t('common.delete'), text: '×' });
    del.addEventListener('click', () => onDelete?.(row));
    line.append(open, del);
    wrap.append(line);
  }
  return wrap;
}

export function AspectLegend() {
  const box = el('aside', { class: 'card' });
  box.append(el('h3', { text: t('aspects.west.legend') }));
  for (const key of ['aspects.legend.trine', 'aspects.legend.sextile', 'aspects.legend.square', 'aspects.legend.opp']) {
    box.append(el('p', { text: t(key) }));
  }
  return box;
}

export function FortunaCard({ pof }) {
  const card = el('section', { class: 'card' });
  card.append(el('h3', { text: t('fortuna.title') }));
  const cells = [
    ['fortuna.pos', pof?.position || ''],
    ['fortuna.sign', pof?.sign || ''],
    ['fortuna.star', pof?.star || ''],
    ['fortuna.sub', pof?.sub || ''],
    ['fortuna.ss', pof?.subSub || ''],
  ];
  const grid = el('div', { class: 'grid-2' });
  for (const [key, value] of cells) {
    grid.append(el('div', { class: 'field-box' }, [el('div', { class: 'mini-label', text: t(key) }), el('strong', { text: value })]));
  }
  card.append(grid);
  return card;
}

export function VerdictCard({ verdict, text }) {
  const card = el('section', { class: 'card' });
  card.append(el('h3', { text: t('horary.verdict') }));
  const chip = el('span', { class: `chip verdict-${verdict || 'mixed'}`, text: t(`horary.verdict.${verdict || 'mixed'}`) });
  card.append(chip, el('p', { text: text || '' }));
  return card;
}

export function RationaleSteps({ steps = [] }) {
  const items = steps.map((step) => ({
    title: t(`horary.step.${step.step || step.id}` ) || step.title,
    body: step.text || step.note || '',
  }));
  if (!items.length) {
    items.push(
      { title: t('horary.step.1'), body: '' },
      { title: t('horary.step.2'), body: '' },
      { title: t('horary.step.3'), body: '' },
      { title: t('horary.step.4'), body: '' },
      { title: t('horary.step.5'), body: '' },
    );
  }
  return Accordion({ items });
}

export function EbookBlock({ kind = 'natal', color = '#4f46e5', onColor, onExport }) {
  const card = el('section', { class: 'card' });
  const title = kind === 'horary' ? t('ebook.horary.title') : t('ebook.natal.title');
  const button = kind === 'horary' ? t('ebook.horary.btn') : t('ebook.natal.btn');
  card.append(el('h3', { text: title }));
  card.append(ColorSwatchRow({
    colors: ['#4f46e5', '#7c3aed', '#0f766e', '#b45309', '#be123c', '#1d4ed8', '#334155', '#a16207'],
    value: color,
    onChange: onColor,
  }));
  card.append(Button({ label: button, full: true, onClick: onExport }));
  return card;
}

export function TarotSlotGrid({ n = 12, cards = [] }) {
  const grid = el('div', { class: 'tarot-grid' });
  for (let i = 0; i < n; i += 1) {
    const card = cards[i];
    grid.append(el('div', { class: 'tarot-slot', text: card ? card.name : (i === cards.length ? '…' : '') }));
  }
  return grid;
}

export function TarotMonthReading({ items = [], source = 'static' }) {
  const wrap = el('div', { class: 'stack' });
  wrap.append(Chip({ label: source === 'ai' ? t('tarot.source.ai') : t('tarot.source.static'), active: true }));
  for (const item of items) {
    wrap.append(el('h3', { text: item.title }));
    wrap.append(el('p', { text: item.paragraph || '' }));
  }
  return wrap;
}

export function KeyRedeemCard({ onSubmit, status, message }) {
  const card = el('section', { class: 'card stack' });
  card.append(el('h2', { text: t('key.title') }));
  card.append(el('p', { text: t('key.help') }));
  const input = el('input', { placeholder: t('key.placeholder', { prefix: BRAND.keyPrefix }), 'aria-label': t('key.title') });
  card.append(input);
  card.append(Button({ label: t('key.btn'), full: true, onClick: () => onSubmit?.(input.value) }));
  if (status === 'ok') {
    card.append(el('div', { class: 'premium-line', text: t('key.ok') }));
    card.append(Icon('crown', 22));
    card.append(el('a', { href: '#plans', text: t('key.plans') }));
  } else if (message) card.append(el('p', { class: 'error', text: message }));
  return card;
}

export function FixedCTA({ label, onClick }) {
  const bar = el('div', { class: 'cta-bar' });
  bar.append(Button({ label, full: true, onClick }));
  return bar;
}

export function ErrorCard({ title, reason, onRetry, onBack }) {
  const card = el('section', { class: 'card stack' });
  card.append(el('h2', { text: title || t('error.title') }));
  if (reason) card.append(el('p', { text: reason }));
  const row = el('div', { class: 'row' });
  row.append(Button({ label: t('error.retry'), onClick: onRetry }));
  row.append(Button({ variant: 'secondary', label: t('error.back'), onClick: onBack }));
  card.append(row);
  return card;
}

export function formatCounter(i, n) {
  if (currentLang() === 'my') return `${formatNumber(i, { my: true })} / ${formatNumber(n, { my: true })}`;
  return `${i} / ${n}`;
}
