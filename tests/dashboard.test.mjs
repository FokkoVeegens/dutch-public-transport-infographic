import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCsv, parseDate, parseAmount, parseTravelClass, readJourneyFile, rowsToTrips, locationsFromDescription } from '../site/js/parse.js';
import { buildReference, tariffDistance, enrichTrips, namesNeedingGeocode, geocodeNames, LookupError } from '../site/js/distances.js';
import { kpis, monthlyKmByMode, topRoutes, tripsByHour, isPeak, classSummary } from '../site/js/analytics.js';
import { compareCostOptions, travelPeriod, routeFee } from '../site/js/savings.js';
import { createShareImage } from '../site/js/share.js';
import { readFileSync } from 'node:fs';

const HEADER = ['Dag', 'Datum', 'Product', 'klasse', 'Check in', 'Vertrek', 'Check uit', 'Bestemming', 'From', 'To', 'Prijs (excl. btw)'];
const row = (date, product, checkIn, checkOut, from, to, fare) => ['', date, product, '', checkIn, from, checkOut, to, from, to, fare];

const STATIONS = [
  'id,code,uic,name_short,name_medium,name_long,slug,country,type,geo_lat,geo_lng',
  '1,GVC,1,"Den Haag C","Den Haag C.","Den Haag Centraal",den-haag-centraal,NL,x,52.08,4.32',
  '2,LAA,2,"Laan v NOI","Laan v NOI","Den Haag Laan v NOI",den-haag-laan-v-noi,NL,x,52.08,4.34',
  "3,HT,3,\"Den Bosch\",'s-Hertogenbosch,'s-Hertogenbosch,s-hertogenbosch,NL,x,51.69,5.29",
].join('\n');
const TARIFFS = ['Station,GVC,LAA,HT', 'GVC,XXX,2,93', 'LAA,2,XXX,91', 'HT,93,91,XXX'].join('\r\n');
const ref = buildReference(STATIONS, TARIFFS);

function replaceGlobal(t, name, value) {
  const original = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, { configurable: true, value });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, name, original);
    else delete globalThis[name];
  });
}

test('share image uses the selected year and includes totals, caveats and site URL only', async (t) => {
  const text = [];
  const canvas = {
    getContext: () => ({ fillRect() {}, fillText: (value) => text.push(value) }),
    toDataURL: (type) => { assert.equal(type, 'image/png'); return 'data:image/png;base64,AQID'; },
  };
  replaceGlobal(t, 'document', { createElement: () => canvas });
  const trips = [
    { date: '2025-01-01', distanceKm: 100, distanceSource: 'tariff', from: 'Private station' },
    { date: '2025-02-01', distanceKm: 12.6, distanceSource: 'estimate' },
    { date: '2025-03-01', distanceKm: null },
    { date: '2024-01-01', distanceKm: 900 },
  ];
  const file = createShareImage(trips, '2025');
  assert.equal(file.name, 'my-public-transport-2025.png');
  assert.equal(file.type, 'image/png');
  assert.equal(canvas.width, 1200);
  assert.equal(canvas.height, 630);
  assert.deepEqual([...new Uint8Array(await file.arrayBuffer())], [1, 2, 3]);
  assert.deepEqual(text, [
    'My Dutch public transport year', '2025', '113 km', '3', 'Total distance', 'Trips',
    '1 trip without distance',
    'https://fokkoveegens.github.io/dutch-public-transport-infographic/',
  ]);
  assert.ok(!text.some((line) => line.toLowerCase().includes('straight line')));
  text.length = 0;
  assert.equal(createShareImage(trips, 'all').name, 'my-public-transport-all-years.png');
  assert.ok(text.includes('All years (2024, 2025)'));
  assert.ok(text.includes('1,013 km'));
  assert.ok(text.includes('4'));
});

test('share image reports an unavailable canvas', (t) => {
  replaceGlobal(t, 'document', { createElement: () => ({ getContext: () => null }) });
  assert.throws(() => createShareImage([], '2025'), /could not create/);
});

test('parses NS export values', () => {
  assert.equal(parseDate('11-12-25'), '2025-12-11');
  assert.equal(parseDate(45658), '2025-01-01');
  assert.equal(parseAmount('€ 1.234,56'), 1234.56);
  assert.equal(parseAmount(15.87), 15.87);
  assert.deepEqual(parseCsv('a;"b;c"\r\n1;2\n'), [['a', 'b;c'], ['1', '2']]);
  assert.deepEqual(['1e', '2e', '1', '', null].map(parseTravelClass), [1, 2, 1, null, null]);
});

test('imports synthetic XLS and XLSX exports with cached values and both date systems', async () => {
  const expected = [
    { date: '2025-01-01', weekday: 2, product: 'Treinreizen', mode: 'Train', from: 'Den Haag Centraal',
      to: "'s-Hertogenbosch", checkIn: '08:15', checkOut: '09:30', durationMin: 75, fare: 20.55, travelClass: 1 },
    { date: '2025-01-02', weekday: 3, product: 'Bus, Tram en Metroreizen', mode: 'Bus/tram/metro', from: 'Rotterdam Centraal',
      to: 'Leiden Centraal', checkIn: '23:30', checkOut: '00:15', durationMin: 45, fare: 4.25, travelClass: null },
  ];
  const { default: parseWorkbook } = await import('../site/vendor/tabularjs.esm.js');
  for (const name of ['ns-synthetic.xls', 'ns-synthetic.xlsx', 'ns-synthetic-1904.xls', 'ns-synthetic-1904.xlsx']) {
    const bytes = readFileSync(new URL(`./fixtures/${name}`, import.meta.url));
    const workbook = await parseWorkbook(new Uint8Array(bytes), { firstRowAsHeader: false });
    assert.equal(workbook.worksheets[0].data[2][11], '&apos; & < > "', name);
    if (name === 'ns-synthetic.xlsx') {
      assert.equal(workbook.worksheets[0].data[2][12], '');
      assert.equal(workbook.worksheets[0].cells.M3.format, '0 &lt;');
      assert.equal(workbook.definedNames.EscapedEntity, '"&lt;"');
    }
    assert.deepEqual(await readJourneyFile(new File([bytes], name)), expected, name);
  }
});

test('imports CSV and HTML tables saved with an XLS extension', async () => {
  const csv = new File(['Datum;Product;From;To;Prijs (excl. btw)\n01-01-25;Treinreizen;A;B;3,50\n'], 'journeys.CSV');
  const html = new File(['<html><body><table><tr><th>Datum</th><th>Product</th><th>From</th><th>To</th></tr>'
    + '<tr><td>01-01-25</td><td>Treinreizen</td><td>A</td><td>B</td></tr></table></body></html>'], 'journeys.xls');
  assert.equal((await readJourneyFile(csv))[0].fare, 3.5);
  assert.equal((await readJourneyFile(html))[0].from, 'A');
});

test('rejects unreadable workbooks and formulas without saved results', async () => {
  await assert.rejects(readJourneyFile(new File([new Uint8Array([0, 1, 2])], 'bad.xls')));
  for (const name of ['ns-synthetic-uncached.xls', 'ns-synthetic-invalid-number.xls',
    'ns-synthetic-uncached.xlsx', 'ns-synthetic-uncached-empty.xlsx']) {
    const bytes = readFileSync(new URL(`./fixtures/${name}`, import.meta.url));
    await assert.rejects(readJourneyFile(new File([bytes], name)), /formula has no saved result/i);
  }
});

test('rowsToTrips normalises rows and rejects other files', () => {
  const trips = rowsToTrips([HEADER,
    row('02-01-25', 'Treinreizen', '23:30', '00:15', 'Den Haag Centraal', "'s-Hertogenbosch", '€ 20,55'),
    row('01-01-25', 'Bus, Tram en Metroreizen', '', '', 'Eindhoven, Station', 'Veldhoven, Asml-gebouw 4', 1.5),
  ]);
  assert.equal(trips.length, 2);
  assert.equal(trips[0].mode, 'Bus/tram/metro');
  assert.equal(trips[0].checkIn, null);
  assert.equal(trips[1].durationMin, 45);
  assert.equal(trips[1].weekday, 3);
  assert.throws(() => rowsToTrips([['foo', 'bar'], [1, 2]]), /Datum/);
});

test('tariff distances resolve aliases and same-station trips', () => {
  assert.equal(tariffDistance(ref, 'Den Haag Laan van NOI', "'s-Hertogenbosch"), 91);
  assert.equal(tariffDistance(ref, 'Den Haag Centraal', 'Den Haag C.'), 0);
  assert.equal(tariffDistance(ref, 'Den Haag Centraal', 'Nowhere'), null);
});

test('missing distances are estimated only from looked-up coordinates', async () => {
  const trips = rowsToTrips([HEADER,
    row('01-01-25', 'Treinreizen', '08:00', '09:00', 'Den Haag Centraal', "'s-Hertogenbosch", 20),
    row('01-01-25', 'Bus, Tram en Metroreizen', '', '', 'Stop A', 'Stop B', 2),
  ]);
  let enriched = enrichTrips(trips, ref, {});
  assert.deepEqual(namesNeedingGeocode(enriched, ref, {}), ['Stop A', 'Stop B']);
  const cache = {};
  const fetchFn = async (url) => ({
    ok: true,
    json: async () => (url.includes('Stop%20A') ? [{ lat: '52.0', lon: '4.0' }] : [{ lat: '52.1', lon: '4.0' }]),
  });
  await geocodeNames(['Stop A', 'Stop B'], cache, { fetchFn, delayMs: 0 });
  enriched = enrichTrips(trips, ref, cache);
  const bus = enriched.find((t) => t.mode === 'Bus/tram/metro');
  assert.equal(bus.distanceSource, 'estimate');
  assert.ok(Math.abs(bus.distanceKm - 11.1) < 0.1);
  const k = kpis(enriched);
  assert.equal(k.totalKm, 93 + bus.distanceKm);
  assert.equal(k.unknownTrips, 0);
});

test('aggregations split by month, mode, hour and route', () => {
  const t = (date, mode, distanceKm, from, to, checkIn = '08:10', weekday = 0) => ({ date, mode, distanceKm, from, to, checkIn, weekday });
  const trips = [
    t('2025-01-05', 'Train', 100, 'A', 'B'),
    t('2025-01-06', 'Train', 100, 'B', 'A', '17:00'),
    t('2025-03-01', 'Bus/tram/metro', 5, 'C', 'D', null),
    t('2024-12-31', 'Train', 50, 'A', 'C'),
  ];
  const monthly = monthlyKmByMode(trips.slice(0, 3), '2025');
  assert.equal(monthly.labels.length, 12);
  assert.deepEqual(monthly.series.Train.slice(0, 3), [200, 0, 0]);
  assert.deepEqual(monthly.series['Bus/tram/metro'].slice(0, 3), [0, 0, 5]);
  assert.equal(monthlyKmByMode(trips, 'all').labels.length, 4);
  assert.deepEqual(topRoutes(trips, 1)[0], { a: 'A', b: 'B', mode: 'Train', count: 2, km: 200 });
  const hours = tripsByHour(trips);
  assert.equal(hours.untimed, 1);
  assert.equal(hours.series.Train[8], 2);
  assert.equal(isPeak(trips[0]), true);
  assert.equal(isPeak({ ...trips[0], weekday: 5 }), false);
});

const COST_CONFIG = JSON.parse(readFileSync(new URL('../site/data/ns-cost-options.json', import.meta.url), 'utf8'));

test('cost options config is complete', () => {
  assert.ok(COST_CONFIG.peakHours.windows.length > 0);
  for (const o of COST_CONFIG.options) {
    assert.ok(o.id && o.name && o.url, o.id);
    for (const p of ['peak', 'offPeak', 'weekend']) assert.ok(o.discounts[p] >= 0 && o.discounts[p] <= 1, `${o.id} ${p}`);
    for (const p of ['peak', 'offPeak', 'weekend']) assert.ok(o.firstClassFactors[p] > 0, `${o.id} 1st ${p}`);
    if (o.type === 'route') assert.ok(o.monthlyFeeByFareUnits.table.length > 0);
    else assert.ok(o.monthlyFee > 0, o.id);
  }
});

test('cost comparison recommends only an option that saves money', () => {
  const trip = (date, weekday, checkIn, fare = 20) => ({
    date, weekday, checkIn, fare, product: 'Treinreizen', from: 'A', to: 'B', distanceKm: 77, distanceSource: 'tariff',
  });
  assert.equal(travelPeriod(trip('2025-01-06', 0, '08:59'), COST_CONFIG.peakHours), 'peak');
  assert.equal(travelPeriod(trip('2025-01-06', 0, '09:00'), COST_CONFIG.peakHours), 'offPeak');
  assert.equal(travelPeriod(trip('2025-01-11', 5, '08:00'), COST_CONFIG.peakHours), 'weekend');
  assert.equal(routeFee(COST_CONFIG.options.find((o) => o.id === 'traject-vrij'), 77), 418.5);
  assert.equal(routeFee(COST_CONFIG.options.find((o) => o.id === 'traject-vrij'), 131), 418.7);

  // 5 off-peak trips in one month: 40% off €109 minus the €6.65 fee beats €134 for Dal Vrij.
  const offPeak = Array.from({ length: 5 }, (_, i) => trip(`2025-01-${String(i + 10).padStart(2, '0')}`, 2, '10:00'));
  const r = compareCostOptions(offPeak, COST_CONFIG);
  assert.equal(r.recommendation.id, 'dal-voordeel');
  assert.ok(Math.abs(r.recommendation.saving - (109 * 0.4 - 6.65)) < 0.01);

  // Peak-only travel gets no discount from any affordable option.
  const peak = offPeak.map((t) => ({ ...t, checkIn: '08:00' }));
  assert.equal(compareCostOptions(peak, COST_CONFIG).recommendation, null);
  assert.equal(compareCostOptions([{ ...peak[0], product: 'Bus, Tram en Metroreizen' }], COST_CONFIG), null);
});

test('1st class trips are split out and priced as 1st class', () => {
  const trip = (travelClass, checkIn, fare) => ({
    date: '2025-01-06', weekday: 0, checkIn, fare, travelClass, product: 'Treinreizen', mode: 'Train',
    from: 'A', to: 'B', distanceKm: 77, distanceSource: 'tariff',
  });
  const trips = [trip(2, '08:00', 16), trip(2, '08:10', 18), trip(1, '08:20', 27), trip(1, '12:00', 27), trip(null, '12:00', 16)];
  const c = classSummary(trips);
  assert.equal(c.first.trips, 2);
  assert.equal(c.second.trips, 3);
  assert.equal(c.first.peak, 1);
  assert.equal(c.matched, 2);
  assert.equal(c.extraFare, (27 - 17) + (27 - 16));

  const dal = compareCostOptions([trip(1, '12:00', 18)], COST_CONFIG).options.find((o) => o.id === 'dal-voordeel');
  assert.ok(Math.abs(dal.firstClassCost - 18 * 1.09 * (1.08 / 1.8)) < 1e-9);
  const altijd = compareCostOptions([trip(1, '08:00', 18)], COST_CONFIG).options.find((o) => o.id === 'altijd-vrij');
  assert.ok(Math.abs(altijd.firstClassCost - 18 * 1.09 * (0.64 / 1.8)) < 1e-9);
});

test('trips without Vertrek/Bestemming use the description; charges are skipped', () => {
  assert.deepEqual(locationsFromDescription('Check-in en -uit: Rotterdam Centraal - Leidschendam-Voorburg'),
    { from: 'Rotterdam Centraal', to: 'Leidschendam-Voorburg' });
  assert.equal(locationsFromDescription('Something else'), null);
  const rows = [
    ['Datum', 'Product', 'Check in', 'Vertrek', 'Check uit', 'Bestemming', 'Omschrijving', 'Prijs (excl. btw)'],
    ['29-07-26', 'Bus, Tram en Metroreizen', '', '', '', '', 'Check-in en -uit: Rotterdam Centraal - Leidschendam-Voorburg', '€ 4.34'],
    ['01-12-26', 'Correctietarieven Treinen', '', '', '', '', '', '€ 20.00'],
  ];
  const trips = rowsToTrips(rows);
  assert.equal(trips.length, 1);
  assert.equal(trips[0].from, 'Rotterdam Centraal');
  assert.equal(trips[0].to, 'Leidschendam-Voorburg');
});


test('lookups retry on rate limits and keep progress when they give up', async () => {
  const ok = { ok: true, status: 200, json: async () => [{ lat: '52.0', lon: '4.0' }] };
  const limited = { ok: false, status: 429, headers: { get: () => null } };
  const responses = [ok, limited, ok];
  const waits = [];
  const cache = {};
  await geocodeNames(['A', 'B'], cache, { fetchFn: async () => responses.shift(), delayMs: 0, retryDelayMs: 1, onRetry: (ms) => waits.push(ms) });
  assert.deepEqual(Object.keys(cache), ['a', 'b']);
  assert.deepEqual(waits, [1]);

  const partial = {};
  const calls = [ok, limited, limited, limited];
  await assert.rejects(
    geocodeNames(['A', 'B'], partial, { fetchFn: async () => calls.shift(), delayMs: 0, retryDelayMs: 1 }),
    (err) => err instanceof LookupError && err.kind === 'rate-limit',
  );
  assert.deepEqual(Object.keys(partial), ['a']);

  await assert.rejects(
    geocodeNames(['A'], {}, { fetchFn: async () => { throw new TypeError('Failed to fetch'); }, delayMs: 0 }),
    (err) => err instanceof LookupError && err.kind === 'network',
  );
});
