import { readJson, writeJson } from './storage.js';

const PERSIST = {
  lang: 'kpc:lang',
  chartStyle: 'kpc:chartStyle',
  chartTheme: 'kpc:chartTheme',
  ayanamsa: 'kpc:ayanamsa',
  city: 'kpc:city',
  welcome: 'kpc:welcome',
  chartLabels: 'kpc:chartLabels',
};

const state = {
  lang: readJson(PERSIST.lang, 'my') || 'my',
  session: null,
  profile: null,
  wallet: { balanceMmk: 0 },
  entitlements: {},
  unreadCount: 0,
  lastCharts: [],
  settings: {
    chartStyle: readJson(PERSIST.chartStyle, 'east-indian'),
    chartTheme: readJson(PERSIST.chartTheme, 'classic'),
    ayanamsa: readJson(PERSIST.ayanamsa, 'kp-new'),
    node: 'mean',
    yearLen: 365.25,
    chartLabels: readJson(PERSIST.chartLabels, 'mm'),
    city: readJson(PERSIST.city, { id: 'yangon', en: 'Yangon', my: 'ရန်ကုန်', country: 'Myanmar', lat: 16.8409, lon: 96.1735, tz: 6.5 }),
  },
  pending: null,
};

const listeners = new Map();

function persist(key) {
  if (key === 'lang') writeJson(PERSIST.lang, state.lang);
  if (key === 'settings') {
    writeJson(PERSIST.chartStyle, state.settings.chartStyle);
    writeJson(PERSIST.chartTheme, state.settings.chartTheme);
    writeJson(PERSIST.ayanamsa, state.settings.ayanamsa);
    writeJson(PERSIST.city, state.settings.city);
    writeJson(PERSIST.chartLabels, state.settings.chartLabels);
  }
  if (key === 'welcome') writeJson(PERSIST.welcome, state.welcome);
}

export function get(key) {
  return state[key];
}

export function set(key, value) {
  state[key] = value;
  persist(key);
  const setListeners = listeners.get(key);
  if (setListeners) for (const cb of [...setListeners]) cb(value, key);
  const any = listeners.get('*');
  if (any) for (const cb of [...any]) cb(value, key);
}

export function patch(key, partial) {
  const current = state[key];
  const next = current && typeof current === 'object' ? { ...current, ...partial } : partial;
  set(key, next);
  return next;
}

export function subscribe(key, cb) {
  if (!listeners.has(key)) listeners.set(key, new Set());
  listeners.get(key).add(cb);
  return () => listeners.get(key)?.delete(cb);
}
