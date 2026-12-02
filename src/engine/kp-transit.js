import { initEphemeris, ayanamsaDeg, tropicalPlanet, norm360 } from './ephemeris.js';
import { lordsAt } from './kp-tables.js';
import { computeChart } from './kp-chart.js';

const UNIX_JD = 2440587.5;

export function jdFromMs(ms) {
  return ms / 86400000 + UNIX_JD;
}

export async function siderealLon(jd, planetId, ayanamsa) {
  await initEphemeris();
  const ay = ayanamsaDeg(jd, ayanamsa);
  return norm360(tropicalPlanet(jd, planetId).lon - ay);
}

export async function transitNow(chart, nowMs = Date.now()) {
  const date = new Date(nowMs);
  const input = {
    ...chart.input,
    y: date.getUTCFullYear(),
    m: date.getUTCMonth() + 1,
    d: date.getUTCDate(),
    hh: date.getUTCHours(),
    mm: date.getUTCMinutes(),
    ss: date.getUTCSeconds(),
    tz: 0,
    mode: 'transit',
  };
  return computeChart(input);
}

const STEP = { Mo: 5, Su: 60, Me: 60, Ve: 60, Ma: 60, Ju: 360, Sa: 360, Ra: 360, Ke: 360 };

export async function findLordChanges({ chart, planet, fromMs, toMs }) {
  await initEphemeris();
  const step = (STEP[planet] || 60) * 60000;
  const ayanamsa = chart.input.ayanamsa || 'kp-new';
  const rows = [];
  let prev = null;
  for (let ms = fromMs; ms <= toMs; ms += step) {
    const lords = lordsAt(await siderealLon(jdFromMs(ms), planet, ayanamsa));
    const key = `${lords.sign}|${lords.star}|${lords.sub}`;
    if (!prev || prev.key !== key) {
      let start = ms;
      if (prev) {
        let lo = prev.ms;
        let hi = ms;
        for (let i = 0; i < 12; i += 1) {
          const mid = (lo + hi) / 2;
          const midLords = lordsAt(await siderealLon(jdFromMs(mid), planet, ayanamsa));
          const midKey = `${midLords.sign}|${midLords.star}|${midLords.sub}`;
          if (midKey === prev.key) lo = mid;
          else hi = mid;
        }
        start = hi;
      }
      const at = lordsAt(await siderealLon(jdFromMs(start), planet, ayanamsa));
      rows.push({ startMs: start, signLord: at.sign, starLord: at.star, subLord: at.sub });
      prev = { key, ms: start };
    }
    if (rows.length >= 400) break;
  }
  return rows;
}
