import { formatNumber } from './i18n.js';
import { PLANET_MY, PLANET_EN, SIGN_MY, SIGN_EN, WEEKDAY_MY } from '../config/constants.js';

export function normDeg(lon) {
  const x = Number(lon) % 360;
  return x < 0 ? x + 360 : x;
}

export function dms(lon) {
  const x = normDeg(lon);
  const signIdx = Math.floor(x / 30) % 12;
  const inSign = x - signIdx * 30;
  const deg = Math.floor(inSign);
  const minFloat = (inSign - deg) * 60;
  const min = Math.floor(minFloat);
  const sec = Math.round((minFloat - min) * 60);
  return { signIdx, deg, min, sec: sec === 60 ? 0 : sec };
}

export function pad(n) {
  return String(n).padStart(2, '0');
}

export function formatDms(lon, { labels = 'mm', seconds = false } = {}) {
  const { signIdx, deg, min, sec } = dms(lon);
  const sign = labels === 'mm' ? SIGN_MY[signIdx] : SIGN_EN[signIdx];
  const body = seconds ? `${pad(deg)}°${pad(min)}′${pad(sec)}″` : `${pad(deg)}°${pad(min)}′`;
  return { sign, signIdx, text: `${sign} ${body}`, deg, min, sec };
}

export function formatDateDMY(y, m, d) {
  return `${pad(d)}/${pad(m)}/${y}`;
}

export function formatIsoToDMY(iso) {
  if (!iso) return '';
  const [y, m, d] = String(iso).slice(0, 10).split('-');
  return `${d}/${m}/${y}`;
}

export function planetLabel(id, { labels = 'mm', retro = false } = {}) {
  const name = labels === 'mm' ? PLANET_MY[id] : PLANET_EN[id];
  return retro ? `${name}(ဝ)` : name;
}

export function weekdayName(index, lang = 'my') {
  const i = ((index % 7) + 7) % 7;
  return lang === 'my' ? WEEKDAY_MY[i] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][i];
}

export function mmk(amount, lang = 'my') {
  const n = formatNumber(amount, { my: lang === 'my' && false });
  return lang === 'my' ? `${n} ကျပ်` : `MMK ${n}`;
}

export function balanceLine(amount, lang = 'my') {
  const n = String(amount ?? 0);
  return lang === 'my' ? `💵 ${n} ကျပ်` : `💵 MMK ${n}`;
}
