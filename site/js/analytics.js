// Pure aggregation functions over enriched trips (see distances.enrichTrips).

import { formatNumber, monthsFor, translate, weekdaysFor } from './i18n.js?v=language-switch-1';
import { isTrainTrip } from './parse.js?v=train-on-account-1';

export const WEEKDAYS = weekdaysFor('en');
export const MONTHS = monthsFor('en');

const yearOf = (t) => Number(t.date.slice(0, 4));
const hourOf = (t) => Number(t.checkIn.slice(0, 2));
const sum = (xs) => xs.reduce((a, b) => a + b, 0);

export function availableYears(trips) {
  return [...new Set(trips.map(yearOf))].sort((a, b) => b - a);
}

export function filterYear(trips, year) {
  return year === 'all' ? trips : trips.filter((t) => yearOf(t) === Number(year));
}

export function modesOf(trips) {
  const counts = new Map();
  for (const t of trips) counts.set(t.mode, (counts.get(t.mode) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([m]) => m);
}

export function kpis(trips) {
  const measured = trips.filter((t) => t.distanceKm != null);
  const totalKm = sum(measured.map((t) => t.distanceKm));
  const estimatedKm = sum(measured.filter((t) => t.distanceSource === 'estimate').map((t) => t.distanceKm));
  return {
    trips: trips.length,
    totalKm,
    avgKm: measured.length ? totalKm / measured.length : null,
    measuredTrips: measured.length,
    unknownTrips: trips.length - measured.length,
    estimatedKm,
  };
}

/** Kilometres per month split by mode. A single year yields Jan–Dec; 'all' yields every month in range. */
export function monthlyKmByMode(trips, year, language = 'en') {
  const months = monthsFor(language);
  let keys;
  if (year === 'all') {
    keys = [];
    if (trips.length) {
      const months = trips.map((t) => t.date.slice(0, 7)).sort();
      let [y, m] = months[0].split('-').map(Number);
      const last = months[months.length - 1];
      for (;;) {
        const key = `${y}-${String(m).padStart(2, '0')}`;
        keys.push(key);
        if (key >= last) break;
        if (++m > 12) { m = 1; y++; }
      }
    }
  } else {
    keys = MONTHS.map((_, i) => `${year}-${String(i + 1).padStart(2, '0')}`);
  }
  const labels = year === 'all'
    ? keys.map((k) => `${months[Number(k.slice(5)) - 1]} ${k.slice(2, 4)}`)
    : [...months];
  const index = new Map(keys.map((k, i) => [k, i]));
  const series = {};
  for (const mode of modesOf(trips)) series[mode] = keys.map(() => 0);
  for (const t of trips) {
    if (t.distanceKm == null) continue;
    const i = index.get(t.date.slice(0, 7));
    if (i != null) series[t.mode][i] += t.distanceKm;
  }
  return { labels, series };
}

/** Check-in counts per hour of day, split by mode. Trips without a check-in time are counted separately. */
export function tripsByHour(trips) {
  const series = {};
  let untimed = 0;
  for (const t of trips) {
    if (!t.checkIn) { untimed++; continue; }
    (series[t.mode] ??= Array(24).fill(0))[hourOf(t)]++;
  }
  return { series, timed: trips.length - untimed, untimed };
}

/** 7 × 24 matrix (Monday first) of check-ins. */
export function weekdayHourMatrix(trips) {
  const matrix = WEEKDAYS.map(() => Array(24).fill(0));
  for (const t of trips) if (t.checkIn) matrix[t.weekday][hourOf(t)]++;
  return matrix;
}

/** Most frequent connections, treating A → B and B → A as the same route. */
export function topRoutes(trips, limit = 5) {
  const routes = new Map();
  for (const t of trips) {
    if (!t.from || !t.to) continue;
    const [a, b] = [t.from, t.to].sort((x, y) => x.localeCompare(y));
    const key = `${a}\u0000${b}`;
    const r = routes.get(key) ?? { a, b, mode: t.mode, count: 0, km: 0 };
    r.count++;
    r.km += t.distanceKm ?? 0;
    routes.set(key, r);
  }
  return [...routes.values()].sort((x, y) => y.count - x.count || y.km - x.km).slice(0, limit);
}

// NS off-peak discounts don't apply on weekdays 06:30–09:00 and 16:00–18:30.
export function isPeak(t) {
  if (!t.checkIn || t.weekday > 4) return false;
  const [h, m] = t.checkIn.split(':').map(Number);
  const min = h * 60 + m;
  return (min >= 390 && min < 540) || (min >= 960 && min < 1110);
}

export const CLASS_LABELS = { 1: '1st class', 2: '2nd class' };

const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
};

/**
 * Train travel split by class. Trips without a class (older stored data) count as 2nd class.
 * The extra paid for 1st class compares each 1st class fare with the median 2nd class fare
 * on the same route in the same year and period (peak/off-peak); unmatched trips are skipped.
 */
export function classSummary(trips) {
  const train = trips.filter(isTrainTrip);
  const classOf = (t) => (t.travelClass === 1 ? 1 : 2);
  const byClass = { 1: { trips: 0, km: 0, fare: 0, peak: 0 }, 2: { trips: 0, km: 0, fare: 0, peak: 0 } };
  const secondFares = new Map();
  const key = (t) => `${[t.from, t.to].sort().join('|')}|${t.date.slice(0, 4)}|${isPeak(t)}`;
  for (const t of train) {
    const c = byClass[classOf(t)];
    c.trips++;
    c.km += t.distanceKm ?? 0;
    c.fare += t.fare ?? 0;
    if (isPeak(t)) c.peak++;
    if (classOf(t) === 2 && t.fare > 0) {
      if (!secondFares.has(key(t))) secondFares.set(key(t), []);
      secondFares.get(key(t)).push(t.fare);
    }
  }
  let extraFare = 0;
  let matched = 0;
  for (const t of train) {
    if (classOf(t) !== 1 || !(t.fare > 0) || !secondFares.has(key(t))) continue;
    extraFare += t.fare - median(secondFares.get(key(t)));
    matched++;
  }
  return { train: train.length, first: byClass[1], second: byClass[2], extraFare, matched };
}

/** Train kilometres per month split by class, in the same shape as monthlyKmByMode. */
export function monthlyKmByClass(trips, year, language = 'en') {
  const train = trips
    .filter(isTrainTrip)
    .map((t) => ({ ...t, mode: CLASS_LABELS[t.travelClass === 1 ? 1 : 2] }));
  const result = monthlyKmByMode(train, year, language);
  const ordered = {};
  for (const label of [CLASS_LABELS[2], CLASS_LABELS[1]]) if (result.series[label]) ordered[label] = result.series[label];
  return { labels: result.labels, series: ordered };
}

/** Human-readable insight cards. Each entry: { title, value, detail }. */
export function insights(trips, language = 'en') {
  const out = [];
  if (!trips.length) return out;
  const t = (key, values) => translate(language, key, values);
  const fmt = (n, digits = 0) => formatNumber(language, n, digits);
  const months = monthsFor(language);
  const weekdays = weekdaysFor(language);

  const byMonth = new Map();
  for (const t of trips) byMonth.set(t.date.slice(0, 7), (byMonth.get(t.date.slice(0, 7)) ?? 0) + (t.distanceKm ?? 0));
  const [bestMonth, bestKm] = [...byMonth.entries()].sort((a, b) => b[1] - a[1])[0];
  if (bestKm > 0) {
    out.push({ title: t('busiestMonth'), value: `${months[Number(bestMonth.slice(5)) - 1]} ${bestMonth.slice(0, 4)}`, detail: t('kmTravelled', { distance: fmt(bestKm) }) });
  }

  const perDay = WEEKDAYS.map(() => 0);
  for (const t of trips) perDay[t.weekday]++;
  const favDay = perDay.indexOf(Math.max(...perDay));
  out.push({ title: t('favouriteDay'), value: weekdays[favDay], detail: t('tripsOf', { count: perDay[favDay], total: trips.length }) });

  const timed = trips.filter((t) => t.checkIn);
  if (timed.length) {
    const hours = Array(24).fill(0);
    for (const t of timed) hours[hourOf(t)]++;
    const favHour = hours.indexOf(Math.max(...hours));
    out.push({ title: t('favouriteHour'), value: `${String(favHour).padStart(2, '0')}:00–${String(favHour + 1).padStart(2, '0')}:00`, detail: t('checkins', { count: hours[favHour] }) });
    const peak = timed.filter(isPeak).length;
    out.push({ title: t('peakHourTravel'), value: `${Math.round((peak / timed.length) * 100)}%`, detail: t('peakHourDetail') });
  }

  const longest = trips.filter((t) => t.distanceKm != null).sort((a, b) => b.distanceKm - a.distanceKm)[0];
  if (longest) {
    out.push({ title: t('longestTrip'), value: `${fmt(longest.distanceKm, longest.distanceKm % 1 ? 1 : 0)} km`, detail: `${longest.from} → ${longest.to}` });
  }

  const withDuration = trips.filter((t) => t.durationMin != null);
  if (withDuration.length) {
    const minutes = sum(withDuration.map((t) => t.durationMin));
    const both = withDuration.filter((t) => t.distanceKm != null && t.durationMin > 0);
    const speed = both.length ? sum(both.map((t) => t.distanceKm)) / (sum(both.map((t) => t.durationMin)) / 60) : null;
    out.push({
      title: t('timeInTransit'),
      value: `${fmt(minutes / 60, 1)} ${t('hoursUnit')}`,
      detail: t('transitDetail', { count: withDuration.length, speed: speed ? t('averageSpeed', { speed: fmt(speed) }) : '' }),
    });
  }

  const days = new Set(trips.map((t) => t.date)).size;
  out.push({ title: t('travelDaysHeading'), value: fmt(days), detail: t('tripsPerDay', { count: fmt(trips.length / days, 1) }) });

  const places = new Set(trips.flatMap((t) => [t.from, t.to]).filter(Boolean)).size;
  out.push({ title: t('placesVisited'), value: fmt(places), detail: t('distinctStops') });

  const paid = trips.filter((t) => t.fare != null);
  if (paid.length) {
    const total = sum(paid.map((t) => t.fare));
    const perKmTrips = paid.filter((t) => t.distanceKm > 0);
    const perKm = perKmTrips.length ? sum(perKmTrips.map((t) => t.fare)) / sum(perKmTrips.map((t) => t.distanceKm)) : null;
    out.push({
      title: t('faresExVat'),
      value: `€ ${fmt(total, 2)}`,
      detail: perKm != null ? t('perKm', { amount: fmt(perKm, 2) }) : t('pricedTrips', { count: paid.length }),
    });
  }
  return out;
}