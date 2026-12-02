import { norm360 } from './ephemeris.js';
import { PLANET_ORDER } from './kp-chart.js';

const SPECIAL = {
  Ma: [4, 7, 8],
  Ju: [5, 7, 9],
  Sa: [3, 7, 10],
  Ra: [5, 7, 9],
  Ke: [5, 7, 9],
};

function counts(id) {
  return SPECIAL[id] || [7];
}

function signDistance(from, to) {
  return ((to - from + 12) % 12) + 1;
}

export function vedicAspects(chart, { nodes = true } = {}) {
  const planets = chart.planets.filter((planet) => nodes || (planet.id !== 'Ra' && planet.id !== 'Ke'));
  const planetToPlanet = [];
  for (const from of planets) {
    for (const to of planets) {
      if (from.id === to.id || from.signIdx === to.signIdx) continue;
      const n = signDistance(from.signIdx, to.signIdx);
      if (counts(from.id).includes(n)) planetToPlanet.push({ from: from.id, to: to.id, n });
    }
  }
  const planetToHouse = [];
  for (const from of planets) {
    for (const n of counts(from.id)) {
      const house = ((from.house - 1 + (n - 1)) % 12) + 1;
      planetToHouse.push({ from: from.id, house, n });
    }
  }
  return { planetToPlanet, planetToHouse };
}

const WEST = [
  { type: 'conjunction', angle: 0, orb: 8 },
  { type: 'sextile', angle: 60, orb: 6 },
  { type: 'square', angle: 90, orb: 8 },
  { type: 'trine', angle: 120, orb: 8 },
  { type: 'opposition', angle: 180, orb: 8 },
];

export function westernAspects(chart, { orbs } = {}) {
  const limits = Object.fromEntries(WEST.map((row) => [row.type, orbs?.[row.type] ?? row.orb]));
  const rows = [];
  // [DESIGNED] The golden western list is the seven planets. Rahu and Ketu stay 180° apart, so they are left to the Vedic table.
  const planets = chart.planets.filter((planet) => planet.id !== 'Ra' && planet.id !== 'Ke');
  for (let i = 0; i < planets.length; i += 1) {
    for (let j = i + 1; j < planets.length; j += 1) {
      const delta = Math.abs(norm360(planets[i].lon) - norm360(planets[j].lon));
      const sep = Math.min(delta, 360 - delta);
      for (const aspect of WEST) {
        const orb = Math.abs(sep - aspect.angle);
        if (orb <= limits[aspect.type] && !(aspect.angle === 0 && sep > limits.conjunction)) {
          if (aspect.angle === 0 || orb <= limits[aspect.type]) {
            rows.push({ a: planets[i].id, b: planets[j].id, type: aspect.type, orb: Math.round(orb * 100) / 100 });
            break;
          }
        }
      }
    }
  }
  return rows.filter((row, index, list) => list.findIndex((item) => item.a === row.a && item.b === row.b) === index);
}

export const PLANET_IDS = PLANET_ORDER;
