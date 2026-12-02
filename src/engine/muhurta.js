/** Sunrise uses the NOAA approximation. Ceremony rules live in JSON later. */
const RAD = Math.PI / 180;

function dayOfYear(y, m, d) {
  const n1 = Math.floor(275 * m / 9);
  const n2 = Math.floor((m + 9) / 12);
  const n3 = 1 + Math.floor((y - 4 * Math.floor(y / 4) + 2) / 3);
  return n1 - n2 * n3 + d - 30;
}

export function solarTimes(y, m, d, lat, lon, tz) {
  const n = dayOfYear(y, m, d);
  const lngHour = lon / 15;
  function time(rising) {
    const t = n + ((rising ? 6 : 18) - lngHour) / 24;
    const M = (0.9856 * t) - 3.289;
    let L = M + (1.916 * Math.sin(M * RAD)) + (0.020 * Math.sin(2 * M * RAD)) + 282.634;
    L = (L + 360) % 360;
    let RA = Math.atan(0.91764 * Math.tan(L * RAD)) / RAD;
    RA = (RA + 360) % 360;
    const Lq = Math.floor(L / 90) * 90;
    const RAq = Math.floor(RA / 90) * 90;
    RA = (RA + (Lq - RAq)) / 15;
    const sinDec = 0.39782 * Math.sin(L * RAD);
    const cosDec = Math.cos(Math.asin(sinDec));
    const cosH = (Math.cos(90.833 * RAD) - sinDec * Math.sin(lat * RAD)) / (cosDec * Math.cos(lat * RAD));
    if (cosH > 1 || cosH < -1) return null;
    const H = (rising ? 360 - Math.acos(cosH) / RAD : Math.acos(cosH) / RAD) / 15;
    const T = H + RA - (0.06571 * t) - 6.622;
    let ut = (T - lngHour) % 24;
    if (ut < 0) ut += 24;
    let local = ut + tz;
    local = ((local % 24) + 24) % 24;
    return local;
  }
  const sunrise = time(true);
  const sunset = time(false);
  const noon = sunrise != null && sunset != null ? (sunrise + sunset) / 2 : 12;
  return { sunrise, noon, sunset };
}

export function formatHour(hours) {
  if (hours == null) return '--:--';
  const h = Math.floor(hours);
  const min = Math.round((hours - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
}

export function muhurtaDay(payload) {
  const sun = solarTimes(payload.y, payload.m, payload.d, payload.lat, payload.lon, payload.tz);
  return { ...sun, sunriseText: formatHour(sun.sunrise), noonText: formatHour(sun.noon), sunsetText: formatHour(sun.sunset) };
}
