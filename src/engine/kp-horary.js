import { initEphemeris, julianDayUT, ayanamsaDeg, placidusHouses, norm360 } from './ephemeris.js';
import { rowStartDeg, subSubStartDeg } from './kp-tables.js';
import { computeChart } from './kp-chart.js';

function crossed(prev, next, target) {
  const moved = (next - prev + 360) % 360;
  const need = (target - prev + 360) % 360;
  return need <= moved + 1e-9;
}

async function siderealAsc(jd, lat, lon, ayanamsa) {
  const ay = ayanamsaDeg(jd, ayanamsa);
  const houses = placidusHouses(jd, lat, lon);
  return norm360(houses.asc - ay);
}

export async function horaryAscendantJd(input) {
  await initEphemeris();
  const jd = julianDayUT(input);
  const extended = Boolean(input.horary?.extended);
  const number = input.horary?.number || 1;
  const target = extended ? subSubStartDeg(number) : rowStartDeg(number);
  const span = 0.99727;
  const steps = 72;
  let prevT = jd;
  let prev = await siderealAsc(jd, input.lat, input.lon, input.ayanamsa);
  let lo = jd;
  let hi = jd + span;
  for (let i = 1; i <= steps; i += 1) {
    const t = jd + (span * i) / steps;
    const asc = await siderealAsc(t, input.lat, input.lon, input.ayanamsa);
    if (crossed(prev, asc, target)) {
      lo = prevT;
      hi = t;
      break;
    }
    prev = asc;
    prevT = t;
  }
  for (let i = 0; i < 28; i += 1) {
    const mid = (lo + hi) / 2;
    const asc = await siderealAsc(mid, input.lat, input.lon, input.ayanamsa);
    const startAsc = await siderealAsc(lo, input.lat, input.lon, input.ayanamsa);
    if (crossed(startAsc, asc, target)) hi = mid;
    else lo = mid;
  }
  return { jd: hi, target };
}

export async function horaryChart(input) {
  if (input.horary && input.horary.tsp === false) return computeChart({ ...input, mode: 'horary' });
  const found = await horaryAscendantJd(input);
  const natal = await computeChart(input);
  const ay = ayanamsaDeg(found.jd, input.ayanamsa);
  const houses = placidusHouses(found.jd, input.lat, input.lon);
  const { houseOf, ownsHouses } = await import('./kp-chart.js');
  const { lordsAt } = await import('./kp-tables.js');
  const { signIndex } = await import('./zodiac.js');
  const cuspsLon = houses.cusps.map((lon) => norm360(lon - ay));
  const planets = natal.planets.map((planet) => ({
    ...planet,
    house: houseOf(planet.lon, cuspsLon),
    owns: ownsHouses(planet.id, cuspsLon),
  }));
  const cusps = cuspsLon.map((lon, index) => ({
    n: index + 1,
    lon,
    signIdx: signIndex(lon),
    lords: lordsAt(lon),
    occupants: planets.filter((planet) => planet.house === index + 1).map((planet) => planet.id),
  }));
  return {
    ...natal,
    input: { ...input, mode: 'horary' },
    meta: { ...natal.meta, houseJd: found.jd, horaryTarget: found.target },
    asc: { lon: cuspsLon[0], signIdx: signIndex(cuspsLon[0]), degInSign: cuspsLon[0] % 30 },
    mc: cuspsLon[9],
    planets,
    cusps,
  };
}
