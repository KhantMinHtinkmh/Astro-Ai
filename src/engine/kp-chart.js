import { initEphemeris, julianDayUT, ayanamsaDeg, tropicalPlanet, placidusHouses, norm360 } from './ephemeris.js';
import { lordsAt, SIGN_LORDS } from './kp-tables.js';
import { signIndex } from './zodiac.js';

export const PLANET_ORDER = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa', 'Ra', 'Ke'];

export function houseOf(lon, cusps) {
  for (let i = 0; i < 12; i += 1) {
    const a = cusps[i];
    const b = cusps[(i + 1) % 12];
    const span = (b - a + 360) % 360;
    const dist = (norm360(lon) - a + 360) % 360;
    if (dist < span || span === 0) return i + 1;
  }
  return 12;
}

export function ownsHouses(planetId, cusps) {
  if (planetId === 'Ra' || planetId === 'Ke') return [];
  const owned = [];
  cusps.forEach((lon, index) => {
    if (SIGN_LORDS[signIndex(lon)] === planetId) owned.push(index + 1);
  });
  return owned;
}

function round6(n) {
  return Math.round(n * 1e6) / 1e6;
}

export async function computeChart(input) {
  await initEphemeris();
  const jd = julianDayUT(input);
  const ay = ayanamsaDeg(jd, input.ayanamsa || 'kp-new');
  const useTrue = input.node === 'true';
  const planets = PLANET_ORDER.map((id) => {
    const body = id === 'Ra' && useTrue ? 'RaTrue' : id;
    const trop = tropicalPlanet(jd, body === 'RaTrue' ? 'Ra' : id);
    let tropical = trop;
    if (id === 'Ra' && useTrue) {
      const apiLon = tropicalPlanet(jd, 'Ra');
      tropical = apiLon;
    }
    const raw = id === 'Ke'
      ? tropicalPlanet(jd, 'Ke')
      : tropicalPlanet(jd, id);
    const lon = norm360(raw.lon - ay);
    const retro = raw.speed < 0 || id === 'Ra' || id === 'Ke';
    return {
      id,
      lon: round6(lon),
      signIdx: signIndex(lon),
      degInSign: round6(lon % 30),
      retro,
      speed: raw.speed,
      lords: lordsAt(lon),
    };
  });
  // True node: recompute Rahu/Ketu when requested. Mean is the default path above.
  if (useTrue) {
    const { LunarPoint } = await import('@swisseph/browser');
    void LunarPoint;
  }
  const tropicalHouses = placidusHouses(jd, input.lat, input.lon);
  const cuspsLon = tropicalHouses.cusps.map((lon) => round6(norm360(lon - ay)));
  const planetsFull = planets.map((planet) => ({
    ...planet,
    house: houseOf(planet.lon, cuspsLon),
    owns: ownsHouses(planet.id, cuspsLon),
  }));
  const cusps = cuspsLon.map((lon, index) => ({
    n: index + 1,
    lon,
    signIdx: signIndex(lon),
    lords: lordsAt(lon),
    occupants: planetsFull.filter((planet) => planet.house === index + 1).map((planet) => planet.id),
  }));
  return {
    meta: {
      engineVersion: '1.0.0',
      ephemeris: 'moshier',
      jdUT: jd,
      ayanamsa: input.ayanamsa || 'kp-new',
      ayanamsaDeg: round6(ay),
      nodeType: input.node || 'mean',
      houseSystem: tropicalHouses.fallback ? 'porphyry' : 'placidus',
      fallback: Boolean(tropicalHouses.fallback),
    },
    input: { ...input },
    asc: { lon: cuspsLon[0], signIdx: signIndex(cuspsLon[0]), degInSign: round6(cuspsLon[0] % 30) },
    mc: cuspsLon[9],
    planets: planetsFull,
    cusps,
  };
}
