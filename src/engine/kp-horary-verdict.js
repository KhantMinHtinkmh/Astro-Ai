import { getSignificators } from './kp-significators.js';
import { rulingPlanets } from './kp-ruling.js';

const WEIGHT = { L1: 4, L2: 3, L3: 2, L4: 1 };

export function judgeHorary(chart, question) {
  const asc = chart.asc.degInSign;
  const moon = chart.planets.find((planet) => planet.id === 'Mo');
  const ruling = rulingPlanets(chart);
  const rulingIds = Object.values(ruling);
  const checks = [
    { id: 'ascDegree', pass: asc > 3 && asc < 27 },
    { id: 'moonCondition', pass: moon.degInSign < 27 && moon.house !== 12 },
    { id: 'rulingAgreement', pass: rulingIds.includes(chart.cusps[0].lords.star) || rulingIds.includes(chart.cusps[0].lords.sub) || rulingIds.includes(moon.lords.star) },
  ];
  const sig = getSignificators(chart, 'four-step');
  const cusp = chart.cusps[question.primaryHouse - 1];
  const subLord = cusp.lords.sub;
  const row = sig.byPlanet[subLord];
  let supportScore = 0;
  let obstructScore = 0;
  for (const level of ['L1', 'L2', 'L3', 'L4']) {
    const houses = row[level] || [];
    supportScore += WEIGHT[level] * houses.filter((house) => question.supportHouses.includes(house)).length;
    obstructScore += WEIGHT[level] * houses.filter((house) => question.obstructHouses.includes(house)).length;
  }
  let verdict = 'mixed';
  if (supportScore >= 1.5 * obstructScore && supportScore > 0) verdict = 'yes';
  else if (obstructScore >= 1.5 * supportScore && obstructScore > 0) verdict = 'no';
  return {
    questionId: question.id,
    checks,
    radical: checks.every((check) => check.pass),
    primaryHouse: question.primaryHouse,
    cuspSub: { star: cusp.lords.star, sub: cusp.lords.sub },
    signification: { L1: row.L1, L2: row.L2, L3: row.L3, L4: row.L4 },
    supportScore,
    obstructScore,
    verdict,
    timing: [],
    rationale: [
      { step: 1, id: 'sincerity' },
      { step: 2, id: 'houses' },
      { step: 3, id: 'cuspSub' },
      { step: 4, id: 'verdict' },
      { step: 5, id: 'timing' },
    ],
  };
}
