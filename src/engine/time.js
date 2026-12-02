/** Civil local time to a UT hour and a normalised civil date. */

export function civilToUt({ y, m, d, hh = 0, mm = 0, ss = 0, tz = 0 }) {
  let ut = hh + mm / 60 + ss / 3600 - tz;
  const date = new Date(Date.UTC(y, m - 1, d));
  while (ut < 0) {
    ut += 24;
    date.setUTCDate(date.getUTCDate() - 1);
  }
  while (ut >= 24) {
    ut -= 24;
    date.setUTCDate(date.getUTCDate() + 1);
  }
  return {
    y: date.getUTCFullYear(),
    m: date.getUTCMonth() + 1,
    d: date.getUTCDate(),
    utHours: ut,
  };
}

export function utcMillis({ y, m, d, hh = 0, mm = 0, ss = 0, tz = 0 }) {
  const ut = civilToUt({ y, m, d, hh, mm, ss, tz });
  const ms = Date.UTC(ut.y, ut.m - 1, ut.d) + ut.utHours * 3600000;
  return ms;
}
