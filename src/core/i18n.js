import my from '../i18n/my.json' with { type: 'json' };
import en from '../i18n/en.json' with { type: 'json' };
import { get, set, subscribe } from './store.js';
import { BRAND } from '../config/brand.js';

const DICTS = { my, en };
const MY_DIGITS = '၀၁၂၃၄၅၆၇၈၉';

export function formatNumber(n, { my: useMy = false } = {}) {
  const text = String(n);
  if (!useMy) return text;
  return text.replace(/\d/g, (d) => MY_DIGITS[Number(d)]);
}

function applyParams(template, params) {
  return String(template).replace(/\{(\w+)\}/g, (_, name) => {
    if (params && params[name] != null) return String(params[name]);
    if (name === 'app') return BRAND.name;
    if (name === 'version' || name === 'v') return params?.v ?? BRAND.version;
    return `{${name}}`;
  });
}

export function t(key, params) {
  const lang = get('lang') === 'en' ? 'en' : 'my';
  const primary = DICTS[lang][key];
  const fallback = lang === 'en' ? DICTS.my[key] : DICTS.en[key];
  const value = primary ?? fallback ?? key;
  return applyParams(value, params);
}

export function setLang(lang) {
  const next = lang === 'en' ? 'en' : 'my';
  set('lang', next);
  if (typeof document !== 'undefined') document.documentElement.lang = next;
}

export function currentLang() {
  return get('lang') === 'en' ? 'en' : 'my';
}

export function onLang(cb) {
  return subscribe('lang', cb);
}

export function dictKeys(lang) {
  return Object.keys(DICTS[lang] || {});
}
