// Compares NS cost-reduction options against the train fares actually paid.
// All prices, discounts, 1st class factors and peak hours come from data/ns-cost-options.json.

import { isTrainTrip } from './parse.js?v=train-on-account-1';

const toMinutes = (hhmm) => {
  const [h, m] = String(hhmm).split(':').map(Number);
  return h * 60 + m;
};

/** 'weekend', 'peak' or 'offPeak'. Weekday trips without a check-in time count as peak (no discount). */
export function travelPeriod(trip, peakHours) {
  if (trip.weekday > 4) return 'weekend';
  if (!trip.checkIn) return 'peak';
  const min = toMinutes(trip.checkIn);
  return peakHours.windows.some((w) => min >= toMinutes(w.from) && min < toMinutes(w.to)) ? 'peak' : 'offPeak';
}

/** Number of calendar months from the first to the last date, inclusive. */
export function monthsSpanned(dates) {
  const sorted = [...dates].sort();
  const [y1, m1] = sorted[0].split('-').map(Number);
  const [y2, m2] = sorted.at(-1).split('-').map(Number);
  return (y2 - y1) * 12 + (m2 - m1) + 1;
}

export function routeFee(option, fareUnits) {
  const table = option.monthlyFeeByFareUnits.table;
  return (table.find(([upTo]) => fareUnits <= upTo) ?? table.at(-1))[1];
}

const routeKey = (t) => [t.from, t.to].sort().join('\u0000');

function mostTravelledRoute(trips) {
  const routes = new Map();
  for (const t of trips) {
    if (t.distanceSource !== 'tariff') continue;
    const key = routeKey(t);
    const [a, b] = [t.from, t.to].sort();
    const r = routes.get(key) ?? { key, a, b, fareUnits: t.distanceKm, spend: 0 };
    r.spend += t.fullFare;
    routes.set(key, r);
  }
  return [...routes.values()].sort((x, y) => y.spend - x.spend)[0] ?? null;
}

/**
 * Price of one trip with an option. 2nd class uses the option's discounts. 1st class fares are
 * rescaled from the full 1st class factor to the option's 1st class factor, so a 1st class trip
 * keeps being priced as 1st class.
 */
function tripPrice(t, option, config, onRoute) {
  if (t.travelClass === 1) {
    const full = config.firstClass?.fullFareFactors;
    const factors = (onRoute ? option.routeFirstClassFactors : option.firstClassFactors) ?? full;
    if (!full || !factors) return t.fullFare;
    return t.fullFare * (factors[t.period] / full[t.period]);
  }
  if (onRoute) return 0;
  return t.fullFare * (1 - (option.discounts?.[t.period] ?? 0));
}

/**
 * Estimates what the train trips would have cost with each option of one group ('business' or
 * 'personal', default config.defaultGroup), assuming the fares in the export are full fares
 * excl. VAT (no discount subscription was active). Groups with pricesExclVat are compared
 * excl. VAT, others incl. VAT. Returns null when there are no paid train trips.
 */
export function compareCostOptions(trips, config, group = config.defaultGroup) {
  const vat = config.groups?.[group]?.pricesExclVat ? 1 : 1 + (config.vatRate ?? 0);
  const train = trips
    .filter((t) => isTrainTrip(t) && t.fare > 0)
    .map((t) => ({ ...t, fullFare: t.fare * vat, period: travelPeriod(t, config.peakHours) }));
  if (!train.length) return null;

  const months = monthsSpanned(train.map((t) => t.date));
  const baseline = train.reduce((s, t) => s + t.fullFare, 0);
  const periods = { peak: 0, offPeak: 0, weekend: 0 };
  for (const t of train) periods[t.period]++;
  const firstTrips = train.filter((t) => t.travelClass === 1);
  const firstClass = {
    trips: firstTrips.length,
    peak: firstTrips.filter((t) => t.period === 'peak').length,
    spend: firstTrips.reduce((s, t) => s + t.fullFare, 0),
  };

  const options = [];
  for (const option of config.options.filter((o) => !group || o.group === group)) {
    let fee = option.monthlyFee;
    let route = null;
    if (option.type === 'route') {
      route = mostTravelledRoute(train);
      if (!route) continue;
      fee = routeFee(option, route.fareUnits);
    }
    let tripCost = 0;
    let firstClassCost = 0;
    for (const t of train) {
      const price = tripPrice(t, option, config, route != null && routeKey(t) === route.key);
      tripCost += price;
      if (t.travelClass === 1) firstClassCost += price;
    }
    const fees = fee * months;
    const total = tripCost + fees;
    options.push({
      id: option.id, name: option.name, description: option.description, url: option.url,
      monthlyFee: fee, fees, tripCost, firstClassCost, total, saving: baseline - total,
      route: route && { a: route.a, b: route.b, fareUnits: route.fareUnits },
    });
  }
  options.sort((x, y) => x.total - y.total);

  const threshold = (config.minimumYearlySaving ?? 0) * (months / 12);
  const best = options[0];
  return {
    group, trips: train.length, months, baseline, periods, firstClass, options,
    recommendation: best && best.saving > 0 && best.saving >= threshold ? best : null,
  };
}