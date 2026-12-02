import { SwissEphemeris, HouseSystem, LunarPoint } from '@swisseph/browser';
import { civilToUt } from './time.js';

const SIDEREAL = { lahiri: 1, raman: 3, 'kp-new': 5, 'kp-old': 45 };
const BODY = { Su: 0, Mo: 1, Me: 2, Ve: 3, Ma: 4, Ju: 5, Sa: 6, Ra: LunarPoint.MeanNode, RaTrue: LunarPoint.TrueNode };

let swe;

export async function initEphemeris() {
  if (swe?.ready) return swe;
  swe = new SwissEphemeris();
  const wasmUrl = import.meta.env?.BASE_URL
    ? `${import.meta.env.BASE_URL}swisseph.wasm`
    : new URL('../../node_modules/@swisseph/browser/dist/swisseph.wasm', import.meta.url).href;
  await swe.init(wasmUrl);
  return swe;
}

function ready() {
  if (!swe?.ready) throw new Error('Call initEphemeris() first');
  return swe;
}

export function julianDayUT({ y, m, d, hh = 0, mm = 0, ss = 0, tz = 0 }) {
  const ut = civilToUt({ y, m, d, hh, mm, ss, tz });
  return ready().julianDay(ut.y, ut.m, ut.d, ut.utHours);
}

export function ayanamsaDeg(jdUT, id) {
  const mode = SIDEREAL[id];
  if (mode == null) throw new Error(`unknown ayanamsa ${id}`);
  const api = ready();
  api.setSiderealMode(mode);
  return api.getAyanamsa(jdUT);
}

export function tropicalPlanet(jdUT, planetId) {
  const api = ready();
  if (planetId === 'Ke') {
    const ra = tropicalPlanet(jdUT, 'Ra');
    return { lon: (ra.lon + 180) % 360, lat: -ra.lat, speed: ra.speed };
  }
  const body = BODY[planetId];
  if (body == null) throw new Error(`unknown planet ${planetId}`);
  const pos = api.calculatePosition(jdUT, body);
  return { lon: pos.longitude, lat: pos.latitude, speed: pos.longitudeSpeed };
}

export function placidusHouses(jdUT, lat, lon) {
  const api = ready();
  let fallback = Math.abs(lat) > 66;
  let system = fallback ? HouseSystem.Porphyrius : HouseSystem.Placidus;
  let houses;
  try {
    houses = api.calculateHouses(jdUT, lat, lon, system);
    if (!houses?.cusps || houses.cusps.length < 13) throw new Error('bad cusps');
  } catch {
    houses = api.calculateHouses(jdUT, lat, lon, HouseSystem.Porphyrius);
    fallback = true;
  }
  const cusps = houses.cusps.slice(1, 13);
  return {
    cusps,
    asc: houses.ascendant,
    mc: houses.mc,
    system: fallback ? 'porphyry' : 'placidus',
    fallback,
  };
}

export function norm360(lon) {
  const x = lon % 360;
  return x < 0 ? x + 360 : x;
}
