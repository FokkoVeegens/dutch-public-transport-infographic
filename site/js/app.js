import { parseCsv, rowsToTrips } from './parse.js';
import { buildReference, enrichTrips, namesNeedingGeocode, geocodeNames } from './distances.js';
import {
  availableYears, filterYear, kpis, monthlyKmByMode, tripsByHour, weekdayHourMatrix,
  topRoutes, insights, classSummary, monthlyKmByClass, WEEKDAYS,
} from './analytics.js';
import { compareCostOptions } from './savings.js';
import { createShareImage } from './share.js';

const STORAGE = {
  trips: 'ptd.trips.v1',
  meta: 'ptd.meta.v1',
  geocache: 'ptd.geocache.v1',
};

const MODE_COLOURS = {
  Train: '#ffc917',
  '2nd class': '#ffc917',
  '1st class': '#003082',
  'Bus/tram/metro': '#003082',
};
const FALLBACK_COLOURS = ['#e05a2b', '#2e9e6a', '#8e44ad', '#5d6475'];

const $ = (id) => document.getElementById(id);
const state = { trips: null, meta: null, geocache: {}, ref: null, costConfig: undefined, bannerClosed: false, year: null, charts: {}, abort: null };
let summaryFile = null;
let summaryUrl = null;

const tripCount = (n) => `${n} trip${n === 1 ? '' : 's'}`;
const km = (n, digits = 0) => n.toLocaleString('en-GB', { minimumFractionDigits: digits, maximumFractionDigits: digits });
const euro = (n, digits = 0) => n.toLocaleString('en-GB', { style: 'currency', currency: 'EUR', minimumFractionDigits: digits, maximumFractionDigits: digits });

function colourFor(mode, i) {
  return MODE_COLOURS[mode] ?? FALLBACK_COLOURS[i % FALLBACK_COLOURS.length];
}

function showError(message) {
  $('error').textContent = message;
  $('error').hidden = !message;
}

function readJson(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable (private mode); the dashboard still works for this session.
  }
}

async function loadReference() {
  if (state.ref) return state.ref;
  const [stations, tariffs] = await Promise.all([
    fetch('data/stations-2023-09.csv').then((r) => { if (!r.ok) throw new Error('stations'); return r.text(); }),
    fetch('data/tariff-distances-2022-01.csv').then((r) => { if (!r.ok) throw new Error('tariffs'); return r.text(); }),
  ]);
  state.ref = buildReference(stations, tariffs);
  return state.ref;
}

// Missing or invalid price configuration only hides the savings card.
async function loadCostConfig() {
  if (state.costConfig !== undefined) return state.costConfig;
  try {
    const r = await fetch('data/ns-cost-options.json');
    state.costConfig = r.ok ? await r.json() : null;
  } catch {
    state.costConfig = null;
  }
  return state.costConfig;
}

async function readFileRows(file) {
  const buffer = await file.arrayBuffer();
  if (/\.csv$/i.test(file.name)) return parseCsv(new TextDecoder('utf-8').decode(buffer));
  const XLSX = await import('../vendor/xlsx.esm.js');
  const wb = XLSX.read(buffer, { cellDates: true });
  const sheet = wb.Sheets[wb.SheetNames[0]];
  return XLSX.utils.sheet_to_json(sheet, { header: 1, raw: true, defval: null });
}

async function handleFile(file) {
  if (!file) return;
  showError('');
  try {
    const trips = rowsToTrips(await readFileRows(file));
    state.trips = trips;
    state.meta = { fileName: file.name, importedAt: new Date().toISOString() };
    state.year = null;
    writeJson(STORAGE.trips, trips);
    writeJson(STORAGE.meta, state.meta);
    await render();
  } catch (err) {
    console.error(err);
    showError(`Could not read "${file.name}": ${err.message}`);
  }
}

function clearData() {
  if (!confirm('Remove your journey data and cached place lookups from this browser?')) return;
  state.abort?.abort();
  for (const key of Object.values(STORAGE)) localStorage.removeItem(key);
  Object.assign(state, { trips: null, meta: null, geocache: {}, year: null });
  render();
}

function destroyCharts() {
  for (const chart of Object.values(state.charts)) chart.destroy();
  state.charts = {};
}

async function render() {
  const hasData = Array.isArray(state.trips) && state.trips.length > 0;
  $('empty-state').hidden = hasData;
  $('dashboard').hidden = !hasData;
  if (!hasData) { destroyCharts(); return; }

  let ref;
  try {
    ref = await loadReference();
  } catch {
    showError('The station reference data could not be loaded. Open this page through a web server (not as a local file) and try again.');
    return;
  }
  const enriched = enrichTrips(state.trips, ref, state.geocache);

  const years = availableYears(enriched);
  if (state.year == null) state.year = String(years[0]);
  const select = $('year-select');
  select.innerHTML = [...years.map((y) => `<option value="${y}">${y}</option>`), '<option value="all">All years</option>'].join('');
  select.value = state.year;

  const imported = state.meta?.importedAt ? new Date(state.meta.importedAt).toLocaleDateString('en-GB') : '';
  $('data-info').textContent = `${state.trips.length} trips loaded${state.meta?.fileName ? ` from ${state.meta.fileName}` : ''}${imported ? ` on ${imported}` : ''}`;

  const trips = filterYear(enriched, state.year);
  renderKpis(trips);
  renderEstimatePanel(enriched, ref);
  renderCharts(trips);
  renderClass(trips);
  renderHeatmap(trips);
  renderInsights(trips);
  renderSavings(trips, await loadCostConfig());
  renderRoutes(trips);
}

function renderKpis(trips) {
  const k = kpis(trips);
  $('kpi-trips').textContent = km(k.trips);
  const days = new Set(trips.map((t) => t.date)).size;
  $('kpi-trips-sub').textContent = `on ${km(days)} travel days`;
  $('kpi-total').textContent = `${km(k.totalKm)} km`;
  const notes = [];
  if (k.estimatedKm > 0) notes.push(`incl. ${km(k.estimatedKm)} km straight-line estimate`);
  if (k.unknownTrips > 0) notes.push(`${tripCount(k.unknownTrips)} without distance`);
  $('kpi-total-sub').textContent = notes.join(' · ');
  $('kpi-avg').textContent = k.avgKm == null ? '–' : `${km(k.avgKm, 1)} km`;
  $('kpi-avg-sub').textContent = k.unknownTrips > 0 ? `based on ${k.measuredTrips} of ${k.trips} trips` : 'per trip';
}

function showSummary() {
  showError('');
  try {
    const trips = enrichTrips(state.trips, state.ref, state.geocache);
    summaryFile = createShareImage(trips, state.year);
    summaryUrl = URL.createObjectURL(summaryFile);
    $('summary-image').src = summaryUrl;
    $('summary-download').href = summaryUrl;
    $('summary-download').download = summaryFile.name;
    $('summary-share').hidden = !(navigator.share && navigator.canShare?.({ files: [summaryFile] }));
    $('summary-error').hidden = true;
    $('summary-dialog').showModal();
  } catch (err) {
    if (summaryUrl) URL.revokeObjectURL(summaryUrl);
    summaryFile = null;
    summaryUrl = null;
    console.error(err);
    showError(`Could not create your summary image: ${err.message}`);
  }
}

async function shareSummary() {
  const button = $('summary-share');
  button.disabled = true;
  $('summary-error').hidden = true;
  try {
    await navigator.share({ files: [summaryFile] });
  } catch (err) {
    if (err.name !== 'AbortError') {
      console.error(err);
      $('summary-error').textContent = `Could not share your summary image: ${err.message}`;
      $('summary-error').hidden = false;
    }
  } finally {
    button.disabled = false;
  }
}

function closeSummary() {
  $('summary-image').removeAttribute('src');
  $('summary-download').removeAttribute('href');
  if (summaryUrl) URL.revokeObjectURL(summaryUrl);
  summaryFile = null;
  summaryUrl = null;
}

function renderEstimatePanel(enriched, ref) {
  const unknown = enriched.filter((t) => t.distanceKm == null).length;
  const names = namesNeedingGeocode(enriched, ref, state.geocache);
  const running = Boolean(state.abort);
  $('estimate-panel').hidden = unknown === 0 && !running;
  if (running) return;
  $('estimate-cancel').hidden = true;
  $('estimate-progress').textContent = '';
  if (names.length) {
    const stopNames = names.length === 1 ? '1 stop name' : `${names.length} stop names`;
    $('estimate-text').textContent = `No known distance for ${tripCount(unknown)}, mostly bus, tram and metro: NS tariff distances only cover train stations. `
      + `You can estimate these as straight-line distances by looking up ${stopNames} at OpenStreetMap (Nominatim). `
      + 'Only the stop names are sent. Dates, times, fares and card details stay on your device. '
      + `To respect OpenStreetMap's usage policy, this runs at one lookup per second (about ${names.length === 1 ? '1 second' : `${names.length} seconds`}).`;
    $('estimate-button').hidden = false;
    $('estimate-button').textContent = `Look up ${stopNames}`;
  } else {
    $('estimate-text').textContent = `Distance still unknown for ${tripCount(unknown)}: the stations or stops could not be located.`;
    $('estimate-button').hidden = true;
  }
}

async function runEstimate() {
  const ref = await loadReference();
  const enriched = enrichTrips(state.trips, ref, state.geocache);
  const names = namesNeedingGeocode(enriched, ref, state.geocache);
  if (!names.length) return;
  state.abort = new AbortController();
  $('estimate-button').hidden = true;
  $('estimate-cancel').hidden = false;
  showError('');
  try {
    await geocodeNames(names, state.geocache, {
      signal: state.abort.signal,
      onProgress: (done, total) => {
        $('estimate-progress').textContent = `Looked up ${done} of ${total}…`;
        writeJson(STORAGE.geocache, state.geocache);
      },
      onRetry: (waitMs) => {
        $('estimate-progress').textContent = `OpenStreetMap is busy, trying again in ${Math.round(waitMs / 1000)} seconds…`;
      },
    });
  } catch (err) {
    if (err.name !== 'AbortError') showError(`Estimating distances stopped: ${err.message}`);
  } finally {
    writeJson(STORAGE.geocache, state.geocache);
    state.abort = null;
    await render();
  }
}

function renderCharts(trips) {
  destroyCharts();
  if (typeof Chart === 'undefined') {
    showError('The chart library could not be loaded.');
    return;
  }
  Chart.defaults.font.family = getComputedStyle(document.documentElement).fontFamily;
  Chart.defaults.locale = 'en-GB';

  const monthly = monthlyKmByMode(trips, state.year);
  state.charts.monthly = new Chart($('monthly-chart'), {
    type: 'bar',
    data: {
      labels: monthly.labels,
      datasets: Object.entries(monthly.series).map(([mode, data], i) => ({
        label: mode, data, backgroundColor: colourFor(mode, i), borderRadius: 4,
      })),
    },
    options: {
      maintainAspectRatio: false,
      scales: {
        x: { stacked: true, grid: { display: false } },
        y: { stacked: true, beginAtZero: true, title: { display: true, text: 'km' } },
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: (c) => `${c.dataset.label}: ${km(c.parsed.y, c.parsed.y % 1 ? 1 : 0)} km`,
            footer: (items) => `Total: ${km(items.reduce((s, c) => s + c.parsed.y, 0))} km`,
          },
        },
      },
    },
  });

  const hours = tripsByHour(trips);
  $('hours-note').textContent = hours.untimed
    ? `Trips by check-in hour. Not shown: ${tripCount(hours.untimed)} without a check-in time in the export (typically bus, tram and metro).`
    : 'Trips by check-in hour.';
  state.charts.hours = new Chart($('hours-chart'), {
    type: 'bar',
    data: {
      labels: Array.from({ length: 24 }, (_, h) => String(h).padStart(2, '0')),
      datasets: Object.entries(hours.series).map(([mode, data], i) => ({
        label: mode, data, backgroundColor: colourFor(mode, i), borderRadius: 3,
      })),
    },
    options: {
      maintainAspectRatio: false,
      scales: {
        x: { stacked: true, grid: { display: false }, title: { display: true, text: 'Hour of check-in' } },
        y: { stacked: true, beginAtZero: true, ticks: { precision: 0 }, title: { display: true, text: 'Trips' } },
      },
      plugins: {
        tooltip: { callbacks: { title: (items) => `${items[0].label}:00–${items[0].label}:59` } },
      },
    },
  });
}

function renderHeatmap(trips) {
  const matrix = weekdayHourMatrix(trips);
  const max = Math.max(1, ...matrix.flat());
  const head = `<thead><tr><th></th>${Array.from({ length: 24 }, (_, h) => `<th scope="col">${h % 3 === 0 ? h : ''}</th>`).join('')}</tr></thead>`;
  const body = matrix.map((row, d) => `<tr><th scope="row">${WEEKDAYS[d].slice(0, 3)}</th>${row.map((n, h) => {
    const style = n ? ` style="background: rgba(0, 48, 130, ${(0.15 + 0.85 * (n / max)).toFixed(2)})"` : '';
    return `<td${style} title="${WEEKDAYS[d]} ${String(h).padStart(2, '0')}:00 – ${n} trip${n === 1 ? '' : 's'}"></td>`;
  }).join('')}</tr>`).join('');
  $('heatmap').innerHTML = head + `<tbody>${body}</tbody>`;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderInsights(trips) {
  $('insights').innerHTML = insights(trips).map((i) => `
    <div class="insight">
      <div class="insight-title">${escapeHtml(i.title)}</div>
      <div class="insight-value">${escapeHtml(i.value)}</div>
      <div class="insight-detail">${escapeHtml(i.detail)}</div>
    </div>`).join('') || '<p class="muted">No trips in this period.</p>';
}

function renderSavings(trips, config) {
  const result = config ? compareCostOptions(trips, config) : null;
  $('savings-card').hidden = !result;
  $('savings-banner').hidden = !result || state.bannerClosed;
  if (!result) return;

  const trainTrips = `${result.trips} train trip${result.trips === 1 ? '' : 's'}`;
  const period = `${result.months} month${result.months === 1 ? '' : 's'}`;
  const perYear = (n) => n * (12 / result.months);
  const best = result.recommendation;
  const peakShare = Math.round((result.periods.peak / result.trips) * 100);
  const fc = result.firstClass;
  const firstClassLine = fc.trips
    ? `${fc.trips} of these trips were in 1st class (${euro(fc.spend)}, ${fc.peak} at peak times). They are priced as 1st class for every option.`
    : '';
  $('savings-card').classList.toggle('has-suggestion', Boolean(best));

  if (best) {
    const where = best.route ? ` for ${escapeHtml(best.route.a)} ↔ ${escapeHtml(best.route.b)}` : '';
    $('savings-banner-text').innerHTML = `You could save about <strong>${euro(perYear(best.saving))} per year</strong> with ${escapeHtml(best.name)}.`;
    $('savings-summary').innerHTML = `
      <div class="savings-hero">
        <div class="savings-amount">
          <span class="savings-amount-label">Estimated saving</span>
          <span class="savings-amount-value">${euro(perYear(best.saving))}</span>
          <span class="savings-amount-label">per year</span>
        </div>
        <div class="savings-pitch">
          <p class="savings-verdict good">Suggestion: <a href="${escapeHtml(best.url)}" target="_blank" rel="noopener">${escapeHtml(best.name)}</a>${where}</p>
          <p>${escapeHtml(best.description)} Your ${trainTrips} over ${period} cost ${euro(result.baseline)} at full fare.
          With this subscription they would have cost about ${euro(best.total)}, including ${euro(best.fees)} in fees: <strong>${euro(best.saving)} less</strong>.</p>
          <p class="muted">${peakShare}% of your train trips were at peak times, when most discounts don't apply. ${firstClassLine}</p>
        </div>
      </div>`;
  } else {
    $('savings-banner-text').innerHTML = 'We checked the NS subscriptions against your trips: paying the full fare is cheapest for you.';
    $('savings-summary').innerHTML = `
      <p class="savings-verdict">No subscription suggested</p>
      <p>None of the NS options would make your ${trainTrips} over ${period} meaningfully cheaper. Paying the full fare is the cheapest option for this travel pattern.</p>
      <p class="muted">${peakShare}% of your train trips were at peak times. ${firstClassLine}</p>`;
  }

  const rows = [{ name: 'No subscription (full fare)', monthlyFee: 0, total: result.baseline, saving: 0, baseline: true }, ...result.options];
  rows.sort((x, y) => x.total - y.total);
  $('savings-body').innerHTML = rows.map((o) => `
    <tr${o === best ? ' class="best"' : ''}>
      <td>${escapeHtml(o.name)}${o === best ? ' <span class="pill">Best</span>' : ''}${o.route ? `<div class="muted">${escapeHtml(o.route.a)} ↔ ${escapeHtml(o.route.b)}, ${o.route.fareUnits} fare units</div>` : ''}</td>
      <td class="num">${o.baseline ? '–' : euro(o.monthlyFee, 2)}</td>
      <td class="num">${euro(o.total)}</td>
      <td class="num ${o.saving > 0 ? 'gain' : o.saving < 0 ? 'loss' : ''}">${o.baseline ? '–' : `${o.saving > 0 ? '−' : '+'}${euro(Math.abs(o.saving))}`}</td>
    </tr>`).join('');

  const validFrom = config.pricesValidFrom ? new Date(config.pricesValidFrom).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  $('savings-note').innerHTML = `Estimate based on the train fares in your export, assuming they are full fares, and on NS prices${validFrom ? ` valid from ${validFrom}` : ''}
    (<a href="${escapeHtml(config.source)}" target="_blank" rel="noopener">ns.nl</a>). Subscription fees are counted for every month of the period.
    The subscriptions are 2nd class; 1st class trips use the NS 1st class prices for each subscription.
    Public holidays, companion discounts and other carriers are not taken into account.
    If your employer pays for your travel or provides a business card, check with them before changing anything.`;
}

function renderClass(trips) {
  const c = classSummary(trips);
  $('class-card').hidden = c.train === 0;
  if (!c.train) return;
  const share = (n) => `${Math.round((n / c.train) * 100)}%`;
  const stat = (label, value, detail) => `<div class="class-stat"><span class="kpi-label">${label}</span><span class="class-value">${value}</span><span class="kpi-sub">${detail}</span></div>`;
  const firstPeak = c.first.trips ? Math.round((c.first.peak / c.first.trips) * 100) : 0;
  $('class-stats').innerHTML = [
    stat('2nd class', km(c.second.trips), `${share(c.second.trips)} of train trips · ${km(c.second.km)} km`),
    stat('1st class', km(c.first.trips), c.first.trips
      ? `${share(c.first.trips)} of train trips · ${km(c.first.km)} km · ${firstPeak}% at peak times`
      : 'No 1st class trips in this period'),
    c.matched
      ? stat('Paid extra for 1st class', euro(c.extraFare), `excl. VAT, compared with your own 2nd class fares on the same route at the same time of day${c.matched < c.first.trips ? ` (${c.matched} of ${c.first.trips} trips)` : ''}`)
      : '',
  ].join('');

  const monthly = monthlyKmByClass(trips, state.year);
  state.charts.class?.destroy();
  if (typeof Chart === 'undefined') return;
  state.charts.class = new Chart($('class-chart'), {
    type: 'bar',
    data: {
      labels: monthly.labels,
      datasets: Object.entries(monthly.series).map(([label, data], i) => ({
        label, data, backgroundColor: colourFor(label, i), borderRadius: 4,
      })),
    },
    options: {
      maintainAspectRatio: false,
      scales: {
        x: { stacked: true, grid: { display: false } },
        y: { stacked: true, beginAtZero: true, title: { display: true, text: 'Train km' } },
      },
      plugins: { tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${km(ctx.parsed.y)} km` } } },
    },
  });
}

function renderRoutes(trips) {
  $('routes-body').innerHTML = topRoutes(trips, 8).map((r) => `
    <tr>
      <td>${escapeHtml(r.a)} ↔ ${escapeHtml(r.b)}</td>
      <td>${escapeHtml(r.mode)}</td>
      <td class="num">${r.count}</td>
      <td class="num">${r.km ? km(r.km) : '–'}</td>
    </tr>`).join('') || '<tr><td colspan="4" class="muted">No trips in this period.</td></tr>';
}

function setupUpload() {
  const input = $('file-input');
  const zone = $('dropzone');
  input.addEventListener('change', () => { handleFile(input.files[0]); input.value = ''; });
  $('replace-input').addEventListener('change', (e) => { handleFile(e.target.files[0]); e.target.value = ''; });
  for (const type of ['dragenter', 'dragover']) {
    zone.addEventListener(type, (e) => { e.preventDefault(); zone.classList.add('dragover'); });
  }
  for (const type of ['dragleave', 'drop']) {
    zone.addEventListener(type, () => zone.classList.remove('dragover'));
  }
  zone.addEventListener('drop', (e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); });
}

function init() {
  setupUpload();
  $('clear-button').addEventListener('click', clearData);
  $('share-button').addEventListener('click', showSummary);
  $('summary-share').addEventListener('click', shareSummary);
  $('summary-dialog').addEventListener('close', closeSummary);
  $('summary-image').addEventListener('error', () => {
    $('summary-error').textContent = 'Could not display your summary image.';
    $('summary-error').hidden = false;
  });
  $('year-select').addEventListener('change', (e) => { state.year = e.target.value; render(); });
  $('estimate-button').addEventListener('click', runEstimate);
  $('estimate-cancel').addEventListener('click', () => state.abort?.abort());
  $('savings-banner-close').addEventListener('click', () => { state.bannerClosed = true; $('savings-banner').hidden = true; });

  state.trips = readJson(STORAGE.trips, null);
  state.meta = readJson(STORAGE.meta, null);
  state.geocache = readJson(STORAGE.geocache, {});
  render();
}

init();