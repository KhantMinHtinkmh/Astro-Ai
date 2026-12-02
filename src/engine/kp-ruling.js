const WEEK = ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa'];

export function rulingPlanets(chart, atMoment = chart.input) {
  const y = atMoment.y ?? chart.input.y;
  const m = atMoment.m ?? chart.input.m;
  const d = atMoment.d ?? chart.input.d;
  let day = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  if (atMoment.rulingUseSunriseDay && atMoment.beforeSunrise) day = (day + 6) % 7;
  const moon = chart.planets.find((planet) => planet.id === 'Mo');
  const lagna = chart.cusps[0];
  return {
    dayLord: WEEK[day],
    moonSignLord: moon.lords.sign,
    moonStarLord: moon.lords.star,
    moonSubLord: moon.lords.sub,
    lagnaSignLord: lagna.lords.sign,
    lagnaStarLord: lagna.lords.star,
    lagnaSubLord: lagna.lords.sub,
  };
}
