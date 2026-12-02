import { norm360 } from './ephemeris.js';
import { lordsAt } from './kp-tables.js';
import { signIndex } from './zodiac.js';

export function partOfFortune(chart, { mode = 'sunHouse' } = {}) {
  const sun = chart.planets.find((planet) => planet.id === 'Su');
  const moon = chart.planets.find((planet) => planet.id === 'Mo');
  const asc = chart.asc.lon;
  const day = mode === 'fixed' ? true : sun.house >= 7;
  const lon = norm360(day ? asc + moon.lon - sun.lon : asc + sun.lon - moon.lon);
  const lords = lordsAt(lon);
  return { lon, signIdx: signIndex(lon), degInSign: lon % 30, lords, day };
}
