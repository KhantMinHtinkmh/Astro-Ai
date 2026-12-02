import { el } from '../../core/dom.js';
import { t } from '../../core/i18n.js';
import { navigate } from '../../core/router.js';
import { PLANET_MY, SIGN_MY } from '../../config/constants.js';
import { AppHeader } from '../../ui/AppHeader.js';
import { TabStrip } from '../../ui/TabStrip.js';
import { DataTable } from '../../ui/DataTable.js';
import { ChartCard } from '../../ui/ChartCard.js';
import { FixedCTA } from '../../ui/FixedCTA.js';
import { InfoCard } from '../../ui/InfoCard.js';
import { FortunaCard } from '../../ui/FortunaCard.js';
import { AspectLegend } from '../../ui/AspectLegend.js';
import { buildChartModel } from '../../charts/chart-model.js';
import { vimshottari, currentAt, utcDate, balanceLabel } from '../../engine/kp-dasha.js';
import { getSignificators } from '../../engine/kp-significators.js';
import { rulingPlanets } from '../../engine/kp-ruling.js';
import { partOfFortune } from '../../engine/kp-fortune.js';
import { vedicAspects, westernAspects } from '../../engine/kp-aspects.js';
import { formatDms } from '../../core/format.js';

const TABS = [
  ['chart1', 'tab.1'], ['summary', 'tab.2'], ['planets', 'tab.3'], ['houses', 'tab.4'],
  ['dasha', 'tab.5'], ['ruling', 'tab.6'], ['sigp', 'tab.7'], ['sigh', 'tab.8'],
  ['methods', 'tab.9'], ['east', 'tab.10'], ['west', 'tab.11'], ['fortuna', 'tab.12'],
];

function planetName(id, retro) {
  return `${PLANET_MY[id] || id}${retro ? '(ဝ)' : ''}`;
}

function lordsText(lords) {
  return [lords.sign, lords.star, lords.sub, lords.subSub].map((id) => PLANET_MY[id] || id).join(' · ');
}

export async function mount(root, ctx) {
  const id = ctx.route.id;
  const raw = sessionStorage.getItem(`kpc:chart:${id}`);
  const screen = el('div', { class: 'screen has-cta' });
  screen.append(AppHeader({ subtitle: t('result.header') }));
  const main = el('main', { class: 'col tool-main stack' });
  if (!raw) {
    main.append(el('h1', { text: t('result.header') }), el('p', { text: t('saved.empty') }));
    screen.append(main);
    root.append(screen);
    return { unmount() { screen.remove(); } };
  }
  const chart = JSON.parse(raw);
  const lagna = formatDms(chart.asc.lon, { labels: 'mm' });
  const chips = el('div', { class: 'result-chips' });
  chips.append(el('span', { class: 'chip', text: `↗ လဂ် ${SIGN_MY[chart.asc.signIdx]} ${String(lagna.deg).padStart(2, '0')}° ${String(lagna.min).padStart(2, '0')}′` }));
  chips.append(el('span', { class: 'chip', text: `◎ အယနံသ ${chart.meta.ayanamsaDeg.toFixed(4)}°` }));
  main.append(el('h1', { class: 'sr-only', text: t('result.header') }), chips);
  main.append(el('p', { class: 'place-line', text: chart.input.city || `${chart.input.lat}, ${chart.input.lon} · UTC+${chart.input.tz}` }));
  let active = ctx.route.query.tab || 'chart1';
  const body = el('div');
  function render() {
    body.replaceChildren();
    if (active === 'chart1') {
      const model = buildChartModel(chart, { style: 'east-indian', theme: 'classic', title: t('chart.radix'), rotation: 1 });
      body.append(ChartCard({ model, title: t('chart.radix') }));
    } else if (active === 'summary') {
      body.append(InfoCard({
        title: t('info.panel'),
        rows: chart.planets.map((planet) => ({ label: planetName(planet.id, planet.retro), value: `${SIGN_MY[planet.signIdx]} ${planet.house}` })),
      }));
    } else if (active === 'planets') {
      body.append(DataTable({
        cols: [
          { key: 'planet', label: t('planets.col.planet') },
          { key: 'deg', label: t('planets.col.deg') },
          { key: 'sign', label: t('planets.col.sign') },
          { key: 'star', label: t('planets.col.star') },
          { key: 'sub', label: t('planets.col.sub') },
          { key: 'ss', label: t('planets.col.ss') },
        ],
        rows: chart.planets.map((planet) => {
          const d = formatDms(planet.lon);
          return {
            planet: planetName(planet.id, planet.retro),
            deg: `${d.deg}°${d.min}′`,
            sign: PLANET_MY[planet.lords.sign],
            star: PLANET_MY[planet.lords.star],
            sub: PLANET_MY[planet.lords.sub],
            ss: PLANET_MY[planet.lords.subSub],
            retro: planet.retro,
          };
        }),
      }));
    } else if (active === 'houses') {
      body.append(DataTable({
        cols: [
          { key: 'house', label: t('houses.col.house') },
          { key: 'deg', label: t('planets.col.deg') },
          { key: 'sign', label: t('planets.col.sign') },
          { key: 'star', label: t('planets.col.star') },
          { key: 'sub', label: t('planets.col.sub') },
          { key: 'ss', label: t('planets.col.ss') },
        ],
        rows: chart.cusps.map((cusp) => {
          const d = formatDms(cusp.lon);
          return { house: String(cusp.n), deg: `${d.deg}°${d.min}′`, sign: PLANET_MY[cusp.lords.sign], star: PLANET_MY[cusp.lords.star], sub: PLANET_MY[cusp.lords.sub], ss: PLANET_MY[cusp.lords.subSub] };
        }),
      }));
    } else if (active === 'dasha') {
      const dasha = vimshottari(chart);
      const label = balanceLabel(dasha.balance.yearsExact);
      const now = currentAt(dasha, Date.now());
      body.append(el('section', { class: 'card' }, [
        el('h2', { text: t('dasha.birth') }),
        el('p', { text: t('dasha.nak', { n: dasha.birthNakshatra, lord: PLANET_MY[dasha.balance.lord] }) }),
        el('p', { text: `${label.y} နှစ် ${label.m} လ` }),
      ]));
      body.append(el('section', { class: 'card premium-line' }, [
        el('h2', { text: t('dasha.current') }),
        el('p', { text: `${PLANET_MY[now.maha.lord]} / ${PLANET_MY[now.bhukti.lord]} / ${PLANET_MY[now.antara.lord]} / ${PLANET_MY[now.sookshma.lord]}` }),
        el('p', { text: `${utcDate(now.bhukti.startMs)} → ${utcDate(now.bhukti.endMs)}` }),
      ]));
    } else if (active === 'ruling') {
      const ruling = rulingPlanets(chart);
      const rows = [
        ['ruling.day', ruling.dayLord], ['ruling.moonSign', ruling.moonSignLord], ['ruling.moonStar', ruling.moonStarLord],
        ['ruling.moonSub', ruling.moonSubLord], ['ruling.lagnaSign', ruling.lagnaSignLord], ['ruling.lagnaStar', ruling.lagnaStarLord], ['ruling.lagnaSub', ruling.lagnaSubLord],
      ];
      body.append(InfoCard({ title: t('ruling.block'), rows: rows.map(([key, id]) => ({ label: t(key), value: PLANET_MY[id] || id })) }));
    } else if (active === 'sigp' || active === 'sigh' || active === 'methods') {
      const sig = getSignificators(chart, 'four-step');
      const showPlanet = (id, row) => `${planetName(id)}: ${['L1', 'L2', 'L3', 'L4'].map((level) => row[level].join(',') || '—').join(' | ')}`;
      if (active !== 'sigh') {
        body.append(el('div', { class: 'card stack' }, Object.entries(sig.byPlanet).map(([id, row]) => el('p', { text: showPlanet(id, row) }))));
      }
      if (active !== 'sigp') {
        body.append(el('div', { class: 'card stack' }, Object.entries(sig.byHouse).map(([house, row]) => el('p', { text: `${house}: ${['L1', 'L2', 'L3', 'L4'].map((level) => (row[level] || []).map((id) => PLANET_MY[id] || id).join(',') || '—').join(' | ')}` }))));
      }
    } else if (active === 'east') {
      const vedic = vedicAspects(chart);
      body.append(el('h2', { text: t('aspects.east.s1') }));
      body.append(el('ul', {}, vedic.planetToPlanet.map((row) => el('li', { text: `${PLANET_MY[row.from]} → ${PLANET_MY[row.to]} (${row.n})` }))));
      body.append(el('h2', { text: t('aspects.east.s2') }));
      body.append(el('ul', {}, vedic.planetToHouse.slice(0, 20).map((row) => el('li', { text: `${PLANET_MY[row.from]} → ${row.house}` }))));
    } else if (active === 'west') {
      const west = westernAspects(chart);
      body.append(el('ul', {}, west.map((row) => el('li', { text: `${PLANET_MY[row.a]} – ${PLANET_MY[row.b]} ${t(`aspects.${row.type === 'conjunction' ? 'conj' : row.type === 'opposition' ? 'opp' : row.type}`)} (${row.orb}°)` }))));
      body.append(AspectLegend());
    } else if (active === 'fortuna') {
      const pof = partOfFortune(chart);
      const place = formatDms(pof.lon);
      body.append(FortunaCard({
        pof: {
          position: `${SIGN_MY[pof.signIdx]} ${String(place.deg).padStart(2, '0')}°${String(place.min).padStart(2, '0')}′`,
          sign: PLANET_MY[pof.lords.sign],
          star: PLANET_MY[pof.lords.star],
          sub: PLANET_MY[pof.lords.sub],
          subSub: PLANET_MY[pof.lords.subSub],
        },
      }));
    }
  }
  const tabs = TabStrip({
    tabs: TABS.map(([id, key]) => ({ id, label: t(key) })),
    active,
    onChange(next) { active = next; render(); },
  });
  main.append(tabs, body);
  render();
  screen.append(main, FixedCTA({ label: t('cta.natalReadings'), onClick: () => navigate(`#readings/${id}`) }));
  root.append(screen);
  return { unmount() { screen.remove(); } };
}

void lordsText;
