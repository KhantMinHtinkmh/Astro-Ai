/** [DESIGNED] Mahabote station offsets. r = 6 is the published sample. */
const STATIONS = [
  { id: 'adhipati', my: 'အဓိပတိ', offset: 0 },
  { id: 'raza', my: 'ရာဇ', offset: 1 },
  { id: 'thike', my: 'သိုက်', offset: 5 },
  { id: 'atun', my: 'ထွန်း', offset: 2 },
  { id: 'binga', my: 'ဘင်္ဂ', offset: 3 },
  { id: 'marana', my: 'မရဏ', offset: 6 },
  { id: 'puti', my: 'ပုတိ', offset: 4 },
];

export function mahabote({ meYear, weekdayNo }) {
  const remainder = ((Number(meYear) + Number(weekdayNo)) % 7 + 7) % 7;
  return stationsFromRemainder(remainder);
}

export function stationsFromRemainder(remainder) {
  const r = ((Number(remainder) % 7) + 7) % 7;
  const stations = {};
  for (const station of STATIONS) stations[station.id] = (r + station.offset) % 7;
  return { remainder: r, stations, order: STATIONS.map((station) => station.id), labels: Object.fromEntries(STATIONS.map((station) => [station.id, station.my])) };
}

export function angavijja({ weekdayNo, hour, minute }) {
  const grid = [];
  for (let row = 0; row < 7; row += 1) {
    const line = [];
    for (let col = 0; col < 5; col += 1) {
      line.push((Number(weekdayNo) + Number(hour) + Number(minute) + row * 3 + col) % 7);
    }
    grid.push(line);
  }
  return grid;
}
