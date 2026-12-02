import { PLANET_MY } from '../config/constants.js';

export function buildChartModel(chart, { style = 'east-indian', theme = 'classic', title = '', rotation = 1, overlay = null, labels = 'mm' } = {}) {
  const toPlanet = (planet, transit = false) => ({
    id: planet.id,
    label: labels === 'mm' ? (PLANET_MY[planet.id] || planet.id) : planet.id,
    deg: `${Math.floor(planet.degInSign)}°`,
    retro: Boolean(planet.retro),
    lon: planet.lon,
    signIdx: planet.signIdx,
    house: planet.house,
    transit,
  });
  const planets = chart.planets.map((planet) => toPlanet(planet, false));
  const extra = (overlay?.planets || []).map((planet) => toPlanet({ ...planet, id: planet.id }, true));
  const all = planets.concat(extra);
  const houses = (chart.cusps || []).map((cusp) => ({
    n: cusp.n,
    signIdx: cusp.signIdx,
    cuspLon: cusp.lon,
    planets: all.filter((planet) => planet.house === cusp.n),
  }));
  return {
    style, theme, title, rotation, size: 400,
    ascLon: chart.asc.lon,
    houses,
    planets: all,
  };
}
