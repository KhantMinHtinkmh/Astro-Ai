import { PLANET_ORDER } from './kp-chart.js';

function byId(chart, id) {
  return chart.planets.find((planet) => planet.id === id);
}

function uniq(list) {
  return [...new Set(list.filter(Boolean))];
}

export function fourStep(chart) {
  const byPlanet = {};
  for (const planet of chart.planets) {
    const star = byId(chart, planet.lords.star);
    byPlanet[planet.id] = {
      L1: uniq([star?.house]),
      L2: uniq([planet.house]),
      L3: uniq(star?.owns || []),
      L4: uniq(planet.owns || []),
    };
  }
  const byHouse = {};
  for (let house = 1; house <= 12; house += 1) {
    const occupants = chart.planets.filter((planet) => planet.house === house).map((planet) => planet.id);
    const signLord = chart.cusps[house - 1].lords.sign;
    const inStarOf = (ids) => chart.planets.filter((planet) => ids.includes(planet.lords.star)).map((planet) => planet.id);
    byHouse[house] = {
      L1: uniq(inStarOf(occupants)),
      L2: uniq(occupants),
      L3: uniq(inStarOf([signLord])),
      L4: uniq([signLord]),
    };
  }
  for (const planet of chart.planets) {
    byPlanet[planet.id].agent = agentOf(chart, planet);
  }
  return { method: 'four-step', byPlanet, byHouse };
}

function agentOf(chart, planet) {
  if (planet.id === 'Ra' || planet.id === 'Ke') {
    const signLord = planet.lords.sign;
    const conjunct = chart.planets.filter((other) => other.id !== planet.id && other.signIdx === planet.signIdx).map((other) => other.id);
    return uniq([signLord, ...conjunct]);
  }
  const star = planet.lords.star;
  return star === 'Ra' || star === 'Ke' ? [star] : [];
}

export function getSignificators(chart, methodId = 'four-step') {
  const base = fourStep(chart);
  if (methodId === 'four-step') return base;
  if (methodId === 'baskaran') {
    const byPlanet = {};
    for (const id of PLANET_ORDER) {
      const row = base.byPlanet[id];
      byPlanet[id] = { L1: row.L1, L2: row.L3, L3: row.L2, L4: row.L4, agent: row.agent };
    }
    return { method: methodId, byPlanet, byHouse: base.byHouse };
  }
  if (methodId === 'nadi') {
    const byPlanet = {};
    for (const planet of chart.planets) {
      const star = byId(chart, planet.lords.star);
      const conjunct = chart.planets.filter((other) => other.lords.star === planet.lords.star && other.id !== planet.id).map((other) => other.id);
      byPlanet[planet.id] = {
        L1: uniq([...(star ? [star.house] : []), ...(star?.owns || [])]),
        L2: uniq([planet.house, ...planet.owns]),
        L3: conjunct,
        L4: [],
        agent: base.byPlanet[planet.id].agent,
      };
    }
    return { method: methodId, byPlanet, byHouse: base.byHouse };
  }
  if (methodId === 'khullar') {
    return { ...base, method: methodId };
  }
  if (methodId === 'devaraj') {
    const byPlanet = {};
    for (const planet of chart.planets) {
      const sub = byId(chart, planet.lords.sub);
      const extra = uniq([...(sub ? [sub.house] : []), ...(sub?.owns || [])]);
      const row = base.byPlanet[planet.id];
      byPlanet[planet.id] = { ...row, L4: uniq([...row.L4, ...extra]) };
    }
    return { method: methodId, byPlanet, byHouse: base.byHouse };
  }
  if (methodId === 'multi-stellar') {
    const byPlanet = {};
    for (const planet of chart.planets) {
      const inStar = chart.planets.filter((other) => other.lords.star === planet.id);
      const deeper = chart.planets.filter((other) => inStar.some((item) => other.lords.star === item.id));
      const houses = uniq([...inStar, ...deeper].flatMap((item) => [item.house, ...item.owns]));
      const row = base.byPlanet[planet.id];
      byPlanet[planet.id] = { ...row, L1: uniq([...row.L1, ...houses]) };
    }
    return { method: methodId, byPlanet, byHouse: base.byHouse };
  }
  if (methodId === 'five-step') {
    const byPlanet = {};
    for (const planet of chart.planets) {
      const occupants = chart.planets.filter((other) => other.house === planet.house);
      const subs = chart.planets.filter((other) => occupants.some((item) => other.lords.sub === item.id)).map((other) => other.id);
      const row = base.byPlanet[planet.id];
      byPlanet[planet.id] = { L0: subs, L1: row.L1, L2: row.L2, L3: row.L3, L4: row.L4, agent: row.agent };
    }
    return { method: methodId, byPlanet, byHouse: base.byHouse };
  }
  throw Object.assign(new Error(`unknown method ${methodId}`), { code: 'UNKNOWN_METHOD' });
}
