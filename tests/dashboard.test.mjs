import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JourneyFileError, parseCsv, parseDate, parseAmount, parseTravelClass, readJourneyFile, rowsToTrips, locationsFromDescription } from '../site/js/parse.js';
import { buildReference, tariffDistance, enrichTrips, namesNeedingGeocode, namesNeedingClarification, geocodeNames, prepareGeocodeCache, LookupError } from '../site/js/distances.js';
import { kpis, monthlyKmByMode, monthlyKmByClass, topRoutes, tripsByHour, isPeak, classSummary, insights } from '../site/js/analytics.js';
import { compareCostOptions, travelPeriod, routeFee } from '../site/js/savings.js';
import { createShareImage } from '../site/js/share.js';
import { translate, translatePage } from '../site/js/i18n.js';
import { readFileSync } from 'node:fs';

const HEADER = ['Dag', 'Datum', 'Product', 'klasse', 'Check in', 'Vertrek', 'Check uit', 'Bestemming', 'From', 'To', 'Prijs (excl. btw)'];
const row = (date, product, checkIn, checkOut, from, to, fare) => ['', date, product, '', checkIn, from, checkOut, to, from, to, fare];
const stopHit = (lat, lon, label) => ({ lat: String(lat), lon: String(lon), display_name: label, category: 'highway', type: 'bus_stop' });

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

  text.length = 0;
  assert.equal(createShareImage(trips, 'all', 'nl').name, 'my-public-transport-all-years.png');
  assert.deepEqual(text, [
    'Mijn Nederlandse OV-jaar', 'Alle jaren (2024, 2025)', '1.013 km', '4', 'Totale afstand', 'Reizen',
    '1 reis zonder afstand',
    'https://fokkoveegens.github.io/dutch-public-transport-infographic/',
  ]);
});

test('share image reports an unavailable canvas', (t) => {
  replaceGlobal(t, 'document', { createElement: () => ({ getContext: () => null }) });
  assert.throws(() => createShareImage([], '2025'), /could not create/);
  assert.throws(() => createShareImage([], '2025', 'nl'), /kon de afbeelding/);
});

test('static page translations switch text, markup and accessible names in both directions', () => {
  const elements = {
    '[data-i18n]': [{ dataset: { i18n: 'title' } }],
    '[data-i18n-html]': [{ dataset: { i18nHtml: 'guide3' } }],
    '[data-i18n-aria-label]': [{ dataset: { i18nAriaLabel: 'githubLabel' }, setAttribute(name, value) { this[name] = value; } }],
    '[data-i18n-alt]': [{ dataset: { i18nAlt: 'summaryAlt' }, setAttribute(name, value) { this[name] = value; } }],
  };
  const doc = { documentElement: {}, querySelectorAll: (selector) => elements[selector] };
  translatePage('nl', doc);
  assert.equal(doc.documentElement.lang, 'nl');
  assert.equal(doc.title, 'Mijn Nederlandse OV-jaar');
  assert.equal(elements['[data-i18n]'][0].textContent, 'Mijn Nederlandse OV-jaar');
  assert.match(elements['[data-i18n-html]'][0].innerHTML, /<strong>Kaarthouder<\/strong>/);
  assert.equal(elements['[data-i18n-aria-label]'][0]['aria-label'], 'Bekijk dit project op GitHub');
  assert.match(elements['[data-i18n-alt]'][0].alt, /^Overzicht/);
  translatePage('en', doc);
  assert.equal(doc.documentElement.lang, 'en');
  assert.match(elements['[data-i18n-html]'][0].innerHTML, /<strong>Cardholder<\/strong>/);
  assert.equal(elements['[data-i18n-aria-label]'][0]['aria-label'], 'View this project on GitHub');

  const html = readFileSync(new URL('../site/index.html', import.meta.url), 'utf8');
  for (const [, key] of html.matchAll(/data-i18n(?:-html|-aria-label|-alt)?="([^"]+)"/g)) {
    assert.equal(typeof translate('en', key), 'string', key);
    assert.equal(typeof translate('nl', key), 'string', key);
  }
});

test('the Umami tracker keeps its domain restriction and privacy flags', () => {
  const html = readFileSync(new URL('../site/index.html', import.meta.url), 'utf8');
  const tag = html.match(/<script[^>]*cloud\.umami\.is[^>]*>/)?.[0];
  assert.ok(tag, 'Umami script tag');
  for (const attribute of ['data-domains="fokkoveegens.github.io"', 'data-exclude-search="true"',
    'data-exclude-hash="true"', 'data-do-not-track="true"']) {
    assert.ok(tag.includes(attribute), attribute);
  }
});

test('all dynamic interface messages exist in both languages', () => {
  const values = {
    count: 1, measured: 1, total: 1, unknown: 1, stops: 1, done: 1, wait: 1, peak: 1, matched: 1, share: 1,
    fileName: 'test.csv', imported: '', distance: '1', detail: 'error', status: 500, weekday: 'Monday', hour: '08',
    a: 'A', b: 'B', saving: '€1', name: 'option', link: 'link', route: '', description: 'description',
    trips: '1 trip', period: '1 month', baseline: '€1', fees: '€1', firstClass: '', validFrom: '',
    source: 'source', speed: '1', amount: '1', years: '2025',
  };
  const keys = new Set(['noWorksheet', 'invalidHeaders', 'noJourneys', 'unsavedFormula',
    'modeTrain', 'modeBus', 'firstClass', 'secondClass']);
  for (const file of ['app.js', 'analytics.js', 'share.js']) {
    const source = readFileSync(new URL(`../site/js/${file}`, import.meta.url), 'utf8');
    for (const [, key] of source.matchAll(/\bt\('([^']+)'/g)) keys.add(key);
  }
  for (const key of keys) {
    for (const language of ['en', 'nl']) {
      assert.equal(typeof translate(language, key, values), 'string', `${language}: ${key}`);
    }
  }
});

test('charts and insights use Dutch labels and number formatting without changing aggregations', () => {
  const trips = [{
    date: '2025-03-03', weekday: 0, mode: 'Train', product: 'Treinreizen', travelClass: 1,
    from: 'A', to: 'B', checkIn: '08:00', durationMin: 60, distanceKm: 1234.5, fare: 20.55,
  }];
  const en = monthlyKmByMode(trips, '2025');
  const nl = monthlyKmByMode(trips, '2025', 'nl');
  assert.equal(en.labels[2], 'Mar');
  assert.equal(nl.labels[2], 'mrt');
  assert.deepEqual(nl.series, en.series);
  assert.equal(monthlyKmByMode(trips, 'all', 'nl').labels[0], 'mrt 25');
  assert.equal(monthlyKmByClass(trips, '2025', 'nl').labels[2], 'mrt');

  const cards = insights(trips, 'nl');
  assert.deepEqual(cards.find((card) => card.title === 'Favoriete dag'), {
    title: 'Favoriete dag', value: 'maandag', detail: '1 van 1 reizen',
  });
  assert.equal(cards.find((card) => card.title === 'Drukste maand').value, 'mrt 2025');
  assert.equal(cards.find((card) => card.title === 'Langste reis').value, '1.234,5 km');
  assert.equal(cards.find((card) => card.title === 'Reistijd').value, '1,0 uur');
  assert.match(cards.find((card) => card.title === 'Reistijd').detail, /1 reis.*gem\./);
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
    await assert.rejects(readJourneyFile(new File([bytes], name)),
      (err) => err instanceof JourneyFileError && err.code === 'unsavedFormula' && /formula has no saved result/i.test(err.message));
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
  assert.throws(() => rowsToTrips([['foo', 'bar'], [1, 2]]),
    (err) => err instanceof JourneyFileError && err.code === 'invalidHeaders' && /Datum/.test(err.message));
});

test('tariff distances resolve aliases and same-station trips', () => {
  assert.equal(tariffDistance(ref, 'Den Haag Laan van NOI', "'s-Hertogenbosch"), 91);
  assert.equal(tariffDistance(ref, 'Den Haag Centraal', 'Den Haag C.'), 0);
  assert.equal(tariffDistance(ref, 'Den Haag Centraal', 'Nowhere'), null);
});

test('CSV and spreadsheet rows exclude Intercity Direct surcharges but keep the journey', async () => {
  const rows = [
    ['Datum', 'Check in', 'Vertrek', 'Check uit', 'Bestemming', 'Prijs (excl. btw)', 'btw', 'Omschrijving', 'klasse', 'Product'],
    ['13-01-2026', '18:33', 'Den Haag Centraal', '19:33', "'s-Hertogenbosch", '20,00', '', 'Reis', 2, 'Treinreizen'],
    ['13-01-2026', '18:33', 'Amsterdam Zuid', '18:33', 'Onbekend', '€ 1,92', '€0,00', 'Product op de kaart laden', 2, 'Intercity Direct Toeslag'],
  ];
  const csv = rows.map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(',')).join('\n');
  for (const trips of [rowsToTrips(rows), await readJourneyFile(new File([csv], 'journeys.csv'))]) {
    assert.equal(trips.length, 1);
    const enriched = enrichTrips(trips, ref);
    assert.equal(kpis(enriched).totalKm, 93);
    assert.deepEqual(namesNeedingGeocode(enriched, ref), []);
  }
});

test('CSV and spreadsheet imports report and exclude rows with an unknown endpoint', async () => {
  const rows = [
    ['Datum', 'Product', 'Check in', 'Vertrek', 'Check uit', 'Bestemming', 'From', 'To', 'Omschrijving'],
    ['13-01-2026', 'Treinreizen', '08:00', 'Den Haag Centraal', '09:00', "'s-Hertogenbosch", 'Den Haag Centraal', "'s-Hertogenbosch", ''],
    ['14-01-2026', 'Bus, Tram en Metroreizen', '09:00', 'onBekend', '09:30', 'Stop B', 'Stop A', 'Stop B', ''],
    ['15-01-2026', 'Treinreizen', '10:00', 'Stop A', '11:00', 'Onbekend (halte)', 'Stop A', 'Onbekend (halte)', ''],
    ['16-01-2026', 'Intercity Direct Toeslag', '18:33', 'Amsterdam Zuid', '18:33', 'Onbekend', 'Amsterdam Zuid', 'Onbekend', 'Product op de kaart laden'],
    ['17-01-2026', 'Bus, Tram en Metroreizen', '', '', '', '', '', '', 'Check-in en -uit: Stop A - Onbekend'],
    ['', '', '', 'Onbekend', '', 'Stop B', '', 'Stop B', ''],
  ];
  const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n');
  const html = `<table>${rows.map((row) => `<tr>${row.map((value) => `<td>${value}</td>`).join('')}</tr>`).join('')}</table>`;
  for (const file of [new File([csv], 'journeys.csv'), new File([html], 'journeys.xls')]) {
    const ignored = [];
    const trips = await readJourneyFile(file, { onIgnored: (row) => ignored.push(row) });
    assert.equal(trips.length, 1, file.name);
    assert.equal(enrichTrips(trips, ref)[0].distanceKm, 93);
    assert.deepEqual(ignored.map(({ from, to }) => [from, to]), [
      ['onBekend', 'Stop B'], ['Stop A', 'Onbekend (halte)'],
      ['Stop A', 'Onbekend'], ['Onbekend', 'Stop B'],
    ]);
    assert.equal(ignored.some((row) => row.product === 'Intercity Direct Toeslag'), false);
    assert.equal(ignored[3].date, null);
  }
  const ignored = [];
  assert.deepEqual(rowsToTrips([rows[0], rows[2]], { onIgnored: (row) => ignored.push(row) }), []);
  assert.equal(ignored.length, 1);
  assert.deepEqual(rowsToTrips([rows[0], rows[2]]), []);
  const surchargeIgnored = [];
  assert.throws(() => rowsToTrips([rows[0], rows[4]], { onIgnored: (row) => surchargeIgnored.push(row) }),
    (err) => err instanceof JourneyFileError && err.code === 'noJourneys');
  assert.deepEqual(surchargeIgnored, []);
  assert.throws(() => rowsToTrips([['Datum', 'Product'], ['01-01-2026', 'Correctietarieven']]),
    (err) => err instanceof JourneyFileError && err.code === 'noJourneys');
});

test('ambiguous and missing stops can be clarified repeatedly under their original names', async () => {
  const trips = rowsToTrips([HEADER, row('01-01-25', 'Bus, Tram en Metroreizen', '', '', 'Stop A', 'Stop B', 2)]);
  const cache = {};
  const hit = (lat, label) => stopHit(lat, 4, label);
  const responses = [[hit('52', 'A, City One'), hit('53', 'A, City Two')], [], [], [hit('52.1', 'B, City One')]];
  const urls = [];
  const fetchFn = async (url) => {
    urls.push(new URL(url));
    return { ok: true, json: async () => responses.shift() };
  };
  await geocodeNames(['Stop A', 'Stop B'], cache, { fetchFn, delayMs: 0 });
  let enriched = enrichTrips(trips, ref, cache);
  assert.equal(enriched[0].distanceKm, null);
  assert.deepEqual(namesNeedingGeocode(enriched, ref, cache), []);
  assert.deepEqual(namesNeedingClarification(enriched, ref, cache), ['Stop A', 'Stop B']);
  assert.equal(cache['stop a'].candidates[1].label, 'A, City Two');
  assert.equal(urls[0].searchParams.get('limit'), '40');
  assert.equal(urls[0].searchParams.get('layer'), 'poi,railway');

  const { lat, lng } = cache['stop a'].candidates[0];
  cache['stop a'] = { lat, lng };
  const queries = { 'stop b': 'Stop B, City One' };
  await geocodeNames(['Stop B'], cache, { fetchFn, delayMs: 0, queries });
  assert.equal(cache['stop b'].query, queries['stop b']);
  assert.equal(enrichTrips(trips, ref, cache)[0].distanceKm, null);
  await geocodeNames(['Stop B'], cache, { fetchFn, delayMs: 0, queries });
  assert.equal(urls[3].searchParams.get('q'), queries['stop b']);
  assert.equal(cache['stop b, city one'], undefined);
  enriched = enrichTrips(trips, ref, cache);
  assert.equal(enriched[0].distanceKm, 11.1);
  assert.deepEqual(namesNeedingClarification(enriched, ref, cache), []);

  const missing = [{ ...trips[0], from: '', to: 'Old miss' }];
  assert.deepEqual(namesNeedingClarification(enrichTrips(missing, ref, { 'old miss': null }), ref, { 'old miss': null }), ['', 'Old miss']);
});

test('geocoding combines candidates within one kilometre but retains distinct locations', async () => {
  const degreePerKm = 180 / (Math.PI * 6371.0088);
  const hit = (lat, label) => stopHit(lat, 0, label);
  const responses = {
    Nearby: [hit(0, 'First'), hit(degreePerKm * 0.5, 'Near'), hit(degreePerKm, 'At limit')],
    Outside: [hit(0, 'First'), hit(degreePerKm * 1.001, 'Outside limit')],
    Mixed: [hit(0, 'First'), hit(degreePerKm * 0.5, 'Near'), hit(degreePerKm * 5, 'Far'), hit(degreePerKm * 5.5, 'Near far')],
    'Mixed, more detail': [hit(0, 'First refined'), hit(degreePerKm * 0.5, 'Near refined')],
  };
  const fetchFn = async (url) => ({ ok: true, json: async () => responses[new URL(url).searchParams.get('q')] });
  const cache = {};
  const progress = [];
  await geocodeNames(['Nearby', 'Outside', 'Mixed'], cache, {
    fetchFn, delayMs: 0, onProgress: (done, total, name, resolved) => progress.push([name, resolved]),
  });
  assert.deepEqual(cache.nearby, { lat: 0, lng: 0 });
  assert.deepEqual(cache.outside.candidates.map((candidate) => candidate.label), ['First', 'Outside limit']);
  assert.deepEqual(cache.mixed.candidates.map((candidate) => candidate.label), ['First', 'Far']);
  assert.deepEqual(progress, [['Nearby', true], ['Outside', false], ['Mixed', false]]);

  const trips = [
    { product: 'Bus, Tram en Metroreizen', from: 'Nearby', to: 'Den Haag Centraal' },
    { product: 'Bus, Tram en Metroreizen', from: 'Mixed', to: 'Den Haag Centraal' },
  ];
  const enriched = enrichTrips(trips, ref, cache);
  assert.equal(enriched[0].distanceSource, 'estimate');
  assert.deepEqual(namesNeedingClarification(enriched, ref, cache), ['Mixed']);

  await geocodeNames(['Mixed'], cache, { fetchFn, delayMs: 0, queries: { mixed: 'Mixed, more detail' } });
  assert.deepEqual(cache.mixed, { lat: 0, lng: 0 });
  assert.deepEqual(namesNeedingClarification(enrichTrips(trips, ref, cache), ref, cache), []);
});

test('geocoding finds transit stops and does not use unrelated points of interest', async () => {
  const types = {
    Bus: ['highway', 'bus_stop'],
    Tram: ['railway', 'tram_stop'],
    Metro: ['railway', 'station'],
    Train: ['railway', 'stop'],
    BusPlatform: ['highway', 'platform'],
    Platform: ['public_transport', 'platform'],
    BusStation: ['amenity', 'bus_station'],
  };
  const other = { lat: '53', lon: '5', display_name: 'Unrelated shop', category: 'shop', type: 'supermarket' };
  const cache = {};
  const fetchFn = async (url) => {
    const name = new URL(url).searchParams.get('q');
    const tag = types[name];
    const hits = tag ? [other, { ...stopHit(52, 4, name), category: tag[0], type: tag[1] }] : [other];
    return { ok: true, json: async () => hits };
  };
  await geocodeNames([...Object.keys(types), 'Unknown'], cache, { fetchFn, delayMs: 0 });
  for (const name of Object.keys(types)) assert.deepEqual(cache[name.toLowerCase()], { lat: 52, lng: 4 }, name);
  assert.deepEqual(cache.unknown, { query: 'Unknown', candidates: [] });
  const trips = [{ product: 'Bus, Tram en Metroreizen', from: 'Unknown', to: 'Den Haag Centraal' }];
  assert.deepEqual(namesNeedingClarification(enrichTrips(trips, ref, cache), ref, cache), ['Unknown']);
});

test('saved unresolved matches are consolidated or searched again when unclassified', () => {
  const candidate = (lat, label) => ({ lat, lng: 4, label, category: 'highway', type: 'bus_stop' });
  const cache = {
    nearby: { query: 'Nearby', candidates: [candidate(52, 'First'), candidate(52.005, 'Near')] },
    mixed: { query: 'Mixed', candidates: [candidate(52, 'First'), candidate(52.005, 'Near'),
      candidate(53, 'Far'), { ...candidate(54, 'Shop'), category: 'shop', type: 'supermarket' }] },
    legacy: { query: 'Legacy, City', candidates: [{ lat: 52, lng: 4, label: 'Unknown type' }] },
    missing: { query: 'Missing', candidates: [] },
    oldMiss: null,
    selected: { lat: 52, lng: 4 },
  };
  assert.equal(prepareGeocodeCache(cache), true);
  assert.deepEqual(cache.nearby, { lat: 52, lng: 4 });
  assert.deepEqual(cache.mixed.candidates.map((item) => item.label), ['First', 'Far']);
  assert.deepEqual(cache.legacy, { query: 'Legacy, City', candidates: [], needsStopLookup: true });
  assert.deepEqual(cache.missing, { query: 'Missing', candidates: [] });
  assert.equal(cache.oldMiss, null);
  assert.deepEqual(cache.selected, { lat: 52, lng: 4 });
  assert.equal(prepareGeocodeCache(cache), false);
});

test('malformed geocoding responses do not save invalid coordinates', async () => {
  for (const response of [{}, [null], [{ lat: '52', lon: '4' }], [{ ...stopHit(52, 4, 'Invalid'), category: '' }],
    [stopHit('', 4, 'Invalid')], [stopHit('oops', 4, 'Invalid')], [stopHit(91, 4, 'Invalid')]]) {
    const cache = {};
    await assert.rejects(geocodeNames(['Stop'], cache, {
      fetchFn: async () => ({ ok: true, json: async () => response }), delayMs: 0,
    }), (err) => err instanceof LookupError && err.kind === 'http');
    assert.deepEqual(cache, {});
  }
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
    json: async () => (url.includes('Stop%20A') ? [stopHit(52, 4, 'A')] : [stopHit(52.1, 4, 'B')]),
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

test('train-on-account journeys behave like train journeys throughout the report', () => {
  const tripFor = (product) => rowsToTrips([HEADER,
    row('06-01-25', product, '08:00', '09:00', 'Den Haag Centraal', "'s-Hertogenbosch", 20),
  ])[0];
  const regular = tripFor('Treinreizen');
  const account = tripFor('Reizen op Rekening Trein');
  const [regularEnriched, accountEnriched] = enrichTrips([regular, account], ref);
  assert.equal(account.product, 'Reizen op Rekening Trein');
  assert.equal(account.mode, 'Train');
  assert.equal(accountEnriched.distanceSource, 'tariff');
  assert.equal(accountEnriched.distanceKm, 93);
  assert.deepEqual({ ...accountEnriched, product: regular.product }, regularEnriched);
  assert.deepEqual(monthlyKmByMode([accountEnriched], '2025'), monthlyKmByMode([regularEnriched], '2025'));
  assert.deepEqual(classSummary([accountEnriched]), classSummary([regularEnriched]));
  assert.deepEqual(monthlyKmByClass([accountEnriched], '2025'), monthlyKmByClass([regularEnriched], '2025'));
  assert.deepEqual(compareCostOptions([accountEnriched], COST_CONFIG), compareCostOptions([regularEnriched], COST_CONFIG));

  const cache = { 'unlisted stop': { lat: 52.1, lng: 4.4 } };
  const [regularFallback, accountFallback] = enrichTrips(
    [{ ...regular, from: 'Unlisted stop' }, { ...account, from: 'Unlisted stop' }], ref, cache,
  );
  assert.equal(accountFallback.distanceSource, 'estimate');
  assert.deepEqual({ ...accountFallback, product: regular.product }, regularFallback);
});

test('cost options config is complete', () => {
  assert.ok(COST_CONFIG.peakHours.windows.length > 0);
  assert.ok(COST_CONFIG.groups[COST_CONFIG.defaultGroup]);
  for (const o of COST_CONFIG.options) {
    assert.ok(o.id && o.name && o.nameNl && o.descriptionNl && o.url, o.id);
    assert.ok(COST_CONFIG.groups[o.group], `${o.id} group`);
    for (const p of ['peak', 'offPeak', 'weekend']) assert.ok(o.discounts[p] >= 0 && o.discounts[p] <= 1, `${o.id} ${p}`);
    for (const p of ['peak', 'offPeak', 'weekend']) assert.ok(o.firstClassFactors[p] >= 0, `${o.id} 1st ${p}`);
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
  const r = compareCostOptions(offPeak, COST_CONFIG, 'personal');
  assert.equal(r.recommendation.id, 'dal-voordeel');
  assert.ok(Math.abs(r.recommendation.saving - (109 * 0.4 - 6.65)) < 0.01);
  assert.ok(r.options.every((o) => !o.id.startsWith('business-')));

  // Business options are the default and compared excl. VAT: 40% off €100 minus the €5.83 fee.
  const business = compareCostOptions(offPeak, COST_CONFIG);
  assert.equal(business.group, 'business');
  assert.equal(business.baseline, 100);
  assert.equal(business.recommendation.id, 'business-dal');
  assert.ok(Math.abs(business.recommendation.saving - (100 * 0.4 - 5.83)) < 1e-9);
  assert.ok(business.options.every((o) => o.id.startsWith('business-')));
  const trajectVrij = business.options.find((o) => o.id === 'business-traject-vrij');
  assert.equal(trajectVrij.monthlyFee, 366.7);
  assert.equal(trajectVrij.tripCost, 0);

  // Peak-only travel gets no discount from any affordable option.
  const peak = offPeak.map((t) => ({ ...t, checkIn: '08:00' }));
  assert.equal(compareCostOptions(peak, COST_CONFIG, 'personal').recommendation, null);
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

  const dal = compareCostOptions([trip(1, '12:00', 18)], COST_CONFIG, 'personal').options.find((o) => o.id === 'dal-voordeel');
  assert.ok(Math.abs(dal.firstClassCost - 18 * 1.09 * (1.08 / 1.8)) < 1e-9);
  const altijd = compareCostOptions([trip(1, '08:00', 18)], COST_CONFIG, 'personal').options.find((o) => o.id === 'altijd-vrij');
  assert.ok(Math.abs(altijd.firstClassCost - 18 * 1.09 * (0.64 / 1.8)) < 1e-9);
  const business = compareCostOptions([trip(1, '08:00', 18), trip(1, '12:00', 18)], COST_CONFIG).options;
  assert.equal(business.find((o) => o.id === 'business-trein-vrij-1st').firstClassCost, 0);
  assert.equal(business.find((o) => o.id === 'business-traject-vrij-1st').firstClassCost, 0);
  assert.ok(Math.abs(business.find((o) => o.id === 'business-dal').firstClassCost - 18 * (1 + 1.08 / 1.8)) < 1e-9);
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
  const ok = { ok: true, status: 200, json: async () => [stopHit(52, 4, 'Stop')] };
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
  await assert.rejects(
    geocodeNames(['A'], {}, { fetchFn: async () => ({ ok: false, status: 500 }), delayMs: 0 }),
    (err) => err instanceof LookupError && err.kind === 'http' && err.status === 500,
  );
});

test('ignoring and restoring clarification locations updates the report and survives reload', async (t) => {
  class Element {
    constructor(tag = 'div') {
      this.tag = tag;
      this.children = [];
      this.listeners = {};
      this.classList = { add() {}, remove() {}, toggle() {} };
    }
    set innerHTML(value) { this.html = value; this.children = []; }
    get innerHTML() { return this.html ?? ''; }
    append(...children) { this.children.push(...children); }
    addEventListener(type, listener) { this.listeners[type] = listener; }
    setAttribute() {}
    dispatch(type) { this.listeners[type]?.({ target: this, preventDefault() {} }); }
    querySelectorAll() { return []; }
    showModal() {}
  }
  const nodes = new Map();
  const node = (id) => {
    if (!nodes.has(id)) nodes.set(id, new Element());
    return nodes.get(id);
  };
  const imageText = [];
  const doc = {
    documentElement: {},
    getElementById: node,
    querySelectorAll: () => [],
    createElement: (tag) => tag === 'canvas' ? {
      getContext: () => ({ fillRect() {}, fillText: (text) => imageText.push(text) }),
      toDataURL: () => 'data:image/png;base64,AQID',
    } : new Element(tag),
  };
  const bus = {
    date: '2025-01-01', weekday: 2, product: 'Bus, Tram en Metroreizen', mode: 'Bus/tram/metro',
    checkIn: '08:00', checkOut: '09:00', durationMin: 60, fare: 2, travelClass: null,
  };
  const trips = [
    { ...bus, from: 'Shared stop', to: 'Den Haag Centraal' },
    { ...bus, from: "'s-Hertogenbosch", to: 'Shared  stop' },
    { ...bus, from: '', to: 'Den Haag Centraal' },
    { ...bus, product: 'Treinreizen', mode: 'Train', from: 'Den Haag Centraal', to: "'s-Hertogenbosch" },
  ];
  const values = new Map([
    ['ptd.trips.v1', JSON.stringify(trips)],
    ['ptd.geocache.v1', JSON.stringify({ 'shared stop': { query: 'Shared stop', candidates: [] } })],
  ]);
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
  replaceGlobal(t, 'document', doc);
  replaceGlobal(t, 'localStorage', storage);
  replaceGlobal(t, 'navigator', {});
  replaceGlobal(t, 'URL', { createObjectURL: () => 'blob:test', revokeObjectURL() {} });
  replaceGlobal(t, 'getComputedStyle', () => ({ fontFamily: 'sans-serif' }));
  replaceGlobal(t, 'Chart', class { static defaults = { font: {} }; destroy() {} });
  replaceGlobal(t, 'fetch', async (url) => {
    assert.ok(!url.startsWith('https://nominatim.openstreetmap.org/'), 'ignoring must not trigger a lookup');
    return { ok: true, text: async () => url.includes('stations-') ? STATIONS : TARIFFS, json: async () => COST_CONFIG };
  });
  const settled = () => new Promise((resolve) => setImmediate(resolve));
  const descendants = (element) => [element, ...element.children.flatMap(descendants)];
  const button = (element, text) => descendants(element).find((child) => child.tag === 'button' && child.textContent === text);

  await import('../site/js/app.js?ignore-location-test');
  await settled();
  assert.equal(node('kpi-trips').textContent, '4');
  let forms = node('estimate-clarifications').children;
  assert.equal(forms.length, 2);
  assert.ok(forms.every((form) => button(form, 'Search again') && button(form, 'Ignore')));
  const shared = forms.find((form) => descendants(form).some((child) => /shared/i.test(child.textContent ?? '')));
  button(shared, 'Ignore').dispatch('click');
  await settled();
  assert.equal(node('kpi-trips').textContent, '2');
  assert.match(node('estimate-ignored-selected-summary').textContent, /2 rows were excluded/);
  assert.match(node('estimate-ignored-list').innerHTML, /&#39;s-Hertogenbosch/);
  assert.doesNotMatch(node('routes-body').innerHTML, /Shared/i);

  forms = node('estimate-clarifications').children;
  assert.equal(forms.length, 1);
  button(forms[0], 'Ignore').dispatch('click');
  await settled();
  assert.equal(node('kpi-trips').textContent, '1');
  assert.equal(node('kpi-total').textContent, '93 km');
  assert.equal(node('estimate-text').hidden, true);
  assert.deepEqual(JSON.parse(storage.getItem('ptd.ignoredLocations.v1')), ['Shared  stop', '']);
  node('share-button').dispatch('click');
  assert.ok(imageText.includes('1'));
  assert.ok(!imageText.includes('4'));

  await import('../site/js/app.js?ignore-location-reload-test');
  await settled();
  assert.equal(node('kpi-trips').textContent, '1');
  const restore = node('estimate-ignored-locations').children.find((item) => /shared/i.test(item.textContent));
  restore.dispatch('click');
  await settled();
  assert.equal(node('kpi-trips').textContent, '3');
  node('estimate-ignored-locations').children[0].dispatch('click');
  await settled();
  assert.equal(node('kpi-trips').textContent, '4');
  assert.deepEqual(JSON.parse(storage.getItem('ptd.ignoredLocations.v1')), []);
  forms = node('estimate-clarifications').children;
  const sharedAgain = forms.find((form) => descendants(form).some((child) => /shared/i.test(child.textContent ?? '')));
  button(sharedAgain, 'Ignore').dispatch('click');
  await settled();
  const csv = "Datum;Product;From;To\n01-01-2025;Treinreizen;Den Haag Centraal;'s-Hertogenbosch";
  node('replace-input').files = [new File([csv], 'replacement.csv')];
  node('replace-input').dispatch('change');
  await settled();
  await settled();
  assert.equal(JSON.parse(storage.getItem('ptd.meta.v1')).fileName, 'replacement.csv');
  assert.deepEqual(JSON.parse(storage.getItem('ptd.ignoredLocations.v1')), []);
  assert.equal(node('kpi-trips').textContent, '1');
  node('replace-input').files = [new File(['Datum;Product;Vertrek;Bestemming\n;Treinreizen;Onbekend;A'], 'unknown.csv')];
  node('replace-input').dispatch('change');
  await settled();
  await settled();
  assert.equal(node('kpi-trips').textContent, '0');
  assert.equal(node('year-select').value, 'all');
  assert.equal(node('share-button').disabled, true);
  assert.equal(node('estimate-panel').hidden, false);
  assert.equal(node('estimate-text').hidden, true);
  assert.match(node('estimate-ignored-list').innerHTML, /Unknown date.*Onbekend/);
});

test('flag controls preserve the selected year and language preference when switching and clearing data', async (t) => {
  class Element {
    constructor(dataset = {}) {
      this.dataset = dataset;
      this.listeners = {};
      this.attributes = {};
      this.classList = { add() {}, remove() {}, toggle() {} };
    }
    addEventListener(type, listener) { this.listeners[type] = listener; }
    setAttribute(name, value) { this.attributes[name] = value; }
    dispatch(type) { this.listeners[type]({ target: this }); }
  }
  const nodes = new Map();
  const node = (id) => {
    if (!nodes.has(id)) nodes.set(id, new Element());
    return nodes.get(id);
  };
  const flags = [new Element({ language: 'en' }), new Element({ language: 'nl' })];
  const heading = new Element({ i18n: 'title' });
  const doc = {
    documentElement: {},
    getElementById: node,
    querySelectorAll: (selector) => {
      if (selector === '[data-language]') return flags;
      if (selector === '[data-i18n]') return [heading];
      return [];
    },
  };
  const trip = {
    weekday: 0, mode: 'Train', product: 'Treinreizen', travelClass: 2,
    from: 'Den Haag Centraal', to: "'s-Hertogenbosch", checkIn: '08:00',
    checkOut: '09:00', durationMin: 60, fare: 20,
  };
  const values = new Map([
    ['ptd.trips.v1', JSON.stringify([
      { ...trip, date: '2024-01-01', product: 'Reizen op Rekening Trein', mode: 'Reizen op Rekening Trein' },
      { ...trip, date: '2025-01-01', weekday: 2 },
      { ...trip, date: '2025-01-01', product: 'Intercity Direct Toeslag', to: 'Onbekend' },
      { ...trip, date: '2025-01-01', to: 'Onbekend (halte)' },
    ])],
    ['ptd.ignored.v1', JSON.stringify([
      { ...trip, date: '2025-01-01', product: 'Intercity Direct Toeslag', to: 'Onbekend' },
      { ...trip, date: '2025-01-01', from: 'onbekend vertrek' },
    ])],
    ['ptd.meta.v1', JSON.stringify({ fileName: 'synthetic.csv', importedAt: '2025-01-02T12:00:00Z' })],
    ['ptd.geocache.v1', JSON.stringify({
      'saved stop': { query: 'Saved stop', candidates: [
        { lat: 52, lng: 4, label: 'First', category: 'highway', type: 'bus_stop' },
        { lat: 52.005, lng: 4, label: 'Near', category: 'highway', type: 'bus_stop' },
      ] },
      'legacy stop': { query: 'Legacy stop', candidates: [{ lat: 52, lng: 4, label: 'Unknown' }] },
    })],
  ]);
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
  replaceGlobal(t, 'document', doc);
  replaceGlobal(t, 'localStorage', storage);
  replaceGlobal(t, 'confirm', () => true);
  replaceGlobal(t, 'getComputedStyle', () => ({ fontFamily: 'sans-serif' }));
  replaceGlobal(t, 'Chart', class {
    static defaults = { font: {} };
    destroy() {}
  });
  const pendingConfigs = [];
  replaceGlobal(t, 'fetch', async (url) => {
    if (url.startsWith('data/ns-cost-options.json')) await new Promise((resolve) => pendingConfigs.push(resolve));
    return {
      ok: true,
      text: async () => url.includes('stations-') ? STATIONS : TARIFFS,
      json: async () => COST_CONFIG,
    };
  });
  const settled = () => new Promise((resolve) => setImmediate(resolve));

  await import('../site/js/app.js?language-test');
  await settled();
  const savedTrips = JSON.parse(storage.getItem('ptd.trips.v1'));
  assert.equal(savedTrips.length, 2);
  assert.equal(savedTrips[0].product, 'Reizen op Rekening Trein');
  assert.equal(savedTrips[0].mode, 'Train');
  const savedIgnored = JSON.parse(storage.getItem('ptd.ignored.v1'));
  assert.deepEqual(savedIgnored.map((row) => row.product), ['Treinreizen', 'Treinreizen']);
  assert.equal(node('estimate-panel').hidden, false);
  assert.match(node('estimate-ignored-summary').textContent, /2 rows were ignored/);
  assert.match(node('estimate-ignored-list').innerHTML, /onbekend vertrek/);
  assert.match(node('estimate-ignored-list').innerHTML, /Onbekend \(halte\)/);
  assert.doesNotMatch(node('estimate-ignored-list').innerHTML, /Intercity Direct Toeslag/);
  assert.deepEqual(JSON.parse(storage.getItem('ptd.geocache.v1'))['saved stop'], { lat: 52, lng: 4 });
  assert.deepEqual(JSON.parse(storage.getItem('ptd.geocache.v1'))['legacy stop'],
    { query: 'Legacy stop', candidates: [], needsStopLookup: true });
  assert.equal(doc.documentElement.lang, 'en');
  assert.equal(flags[0].attributes['aria-pressed'], 'true');
  node('year-select').value = 'all';
  node('year-select').dispatch('change');
  await settled();
  assert.equal(node('kpi-trips').textContent, '2');
  assert.equal(node('kpi-total').textContent, '186 km');
  assert.doesNotMatch(node('kpi-total-sub').textContent, /straight-line/);

  flags[1].dispatch('click');
  await settled();
  assert.equal(pendingConfigs.length, 3);
  pendingConfigs[2]();
  await settled();
  pendingConfigs[0]();
  await settled();
  assert.match(node('savings-summary').innerHTML, /2 treinreizen over 13 maanden/);
  pendingConfigs[1]();
  await settled();
  assert.equal(doc.documentElement.lang, 'nl');
  assert.equal(heading.textContent, 'Mijn Nederlandse OV-jaar');
  assert.equal(flags[1].attributes['aria-pressed'], 'true');
  assert.equal(node('year-select').value, 'all');
  assert.equal(node('kpi-trips').textContent, '2');
  assert.match(node('data-info').textContent, /^2 reizen geladen/);
  assert.match(node('routes-body').innerHTML, /Trein/);
  assert.match(node('savings-summary').innerHTML, /Geen abonnement aanbevolen/);
  assert.equal(node('savings-group-business').attributes['aria-pressed'], 'true');
  assert.match(node('savings-note').innerHTML, /exclusief btw/);
  node('savings-group-personal').dispatch('click');
  assert.equal(node('savings-group-personal').attributes['aria-pressed'], 'true');
  assert.equal(node('savings-group-business').attributes['aria-pressed'], 'false');
  assert.match(node('savings-note').innerHTML, /inclusief 9% btw/);
  assert.doesNotMatch(node('savings-body').innerHTML, /NS-Business Card/);
  node('savings-group-business').dispatch('click');
  assert.match(node('savings-body').innerHTML, /NS-Business Card met Dal/);
  assert.equal(storage.getItem('ptd.language.v1'), '"nl"');

  flags[0].dispatch('click');
  await settled();
  assert.equal(doc.documentElement.lang, 'en');
  assert.equal(node('year-select').value, 'all');
  assert.match(node('data-info').textContent, /^2 trips loaded/);
  flags[1].dispatch('click');
  await settled();
  node('clear-button').dispatch('click');
  assert.equal(storage.getItem('ptd.trips.v1'), null);
  assert.equal(storage.getItem('ptd.ignored.v1'), null);
  assert.equal(storage.getItem('ptd.ignoredLocations.v1'), null);
  assert.equal(storage.getItem('ptd.geocache.v1'), null);
  assert.equal(storage.getItem('ptd.language.v1'), '"nl"');
  await import('../site/js/app.js?language-reload-test');
  await settled();
  assert.equal(doc.documentElement.lang, 'nl');
  assert.equal(flags[1].attributes['aria-pressed'], 'true');
  assert.equal(node('empty-state').hidden, false);
});
