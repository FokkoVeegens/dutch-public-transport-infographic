import { JourneyFileError, readJourneyFile, hasUnknownEndpoint, isIntercityDirectSurcharge, isTrainTrip } from './parse.js?v=train-on-account-1';
import { buildReference, enrichTrips, namesNeedingGeocode, namesNeedingClarification, normaliseName, geocodeNames, prepareGeocodeCache, LookupError } from './distances.js?v=train-on-account-1';
import {
  availableYears, filterYear, kpis, monthlyKmByMode, tripsByHour, weekdayHourMatrix,
  topRoutes, insights, classSummary, monthlyKmByClass,
} from './analytics.js?v=train-on-account-1';
import { compareCostOptions } from './savings.js?v=business-offers-1';
import { createShareImage } from './share.js?v=train-on-account-1';
import { formatEuro, formatNumber, localeFor, modeLabel, translate, translatePage, weekdaysFor } from './i18n.js?v=business-offers-2';

const STORAGE = {
  trips: 'ptd.trips.v1',
  ignored: 'ptd.ignored.v1',
  ignoredLocations: 'ptd.ignoredLocations.v1',
  meta: 'ptd.meta.v1',
  geocache: 'ptd.geocache.v1',
};
const LANGUAGE_STORAGE = 'ptd.language.v1';
const SAVINGS_GROUPS = ['business', 'personal'];

const MODE_COLOURS = {
  Train: '#ffc917',
  '2nd class': '#ffc917',
  '1st class': '#003082',
  'Bus/tram/metro': '#003082',
};
const FALLBACK_COLOURS = ['#e05a2b', '#2e9e6a', '#8e44ad', '#5d6475'];

const $ = (id) => document.getElementById(id);
const state = { trips: null, ignored: [], ignoredLocations: [], meta: null, geocache: {}, ref: null, costConfig: undefined, savingsGroup: null, savingsTrips: [], bannerClosed: false, year: null, charts: {}, abort: null, language: 'en' };
const dynamicMessages = new Map();
let renderVersion = 0;
let summaryFile = null;
let summaryUrl = null;

const t = (key, values) => translate(state.language, key, values);
const km = (n, digits = 0) => formatNumber(state.language, n, digits);
const euro = (n, digits = 0) => formatEuro(state.language, n, digits);

function colourFor(mode, i) {
  return MODE_COLOURS[mode] ?? FALLBACK_COLOURS[i % FALLBACK_COLOURS.length];
}

function setMessage(id, message) {
  if (message) dynamicMessages.set(id, message);
  else dynamicMessages.delete(id);
  $(id).textContent = message ? message() : '';
}

function showError(message) {
  setMessage('error', message);
  $('error').hidden = !message;
}

function refreshMessages() {
  for (const [id, message] of dynamicMessages) $(id).textContent = message();
}

function errorDetail(err) {
  return err?.message ?? String(err);
}

function lookupErrorDetail(err) {
  if (!(err instanceof LookupError)) return errorDetail(err);
  if (err.kind === 'network') return t('lookupNetwork');
  if (err.kind === 'rate-limit') return t('lookupRateLimit');
  if (err.kind === 'http') return err.status == null ? t('lookupResponse') : t('lookupHttp', { status: err.status });
  return errorDetail(err);
}

function readJson(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch (err) {
    console.warn(`Could not read local storage key ${key}:`, err);
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    // Storage may be unavailable (private mode); the dashboard still works for this session.
    console.warn(`Could not save local storage key ${key}:`, err);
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
    const r = await fetch('data/ns-cost-options.json?v=business-offers-1');
    state.costConfig = r.ok ? await r.json() : null;
  } catch {
    state.costConfig = null;
  }
  return state.costConfig;
}

async function handleFile(file) {
  if (!file) return;
  showError();
  try {
    const ignored = [];
    const trips = await readJourneyFile(file, { onIgnored: (row) => ignored.push(row) });
    state.abort?.abort();
    state.trips = trips;
    state.ignored = ignored;
    state.ignoredLocations = [];
    state.meta = { fileName: file.name, importedAt: new Date().toISOString() };
    state.year = null;
    writeJson(STORAGE.trips, trips);
    writeJson(STORAGE.ignored, ignored);
    writeJson(STORAGE.ignoredLocations, state.ignoredLocations);
    writeJson(STORAGE.meta, state.meta);
    await render();
  } catch (err) {
    console.error(err);
    showError(() => t('fileError', {
      fileName: file.name,
      detail: err instanceof JourneyFileError ? t(err.code) : t('fileUnexpected', { detail: errorDetail(err) }),
    }));
  }
}

function clearData() {
  if (!confirm(t('clearConfirmation'))) return;
  state.abort?.abort();
  for (const key of Object.values(STORAGE)) localStorage.removeItem(key);
  Object.assign(state, { trips: null, ignored: [], ignoredLocations: [], meta: null, geocache: {}, year: null });
  render();
}

function destroyCharts() {
  for (const chart of Object.values(state.charts)) chart.destroy();
  state.charts = {};
}

function partitionTrips() {
  const keys = new Set(state.ignoredLocations.map(normaliseName));
  const included = [];
  const ignored = [];
  for (const trip of Array.isArray(state.trips) ? state.trips : []) {
    const target = keys.has(normaliseName(trip.from)) || keys.has(normaliseName(trip.to)) ? ignored : included;
    target.push(trip);
  }
  return { included, ignored };
}

async function render() {
  const version = ++renderVersion;
  const { included: sourceTrips, ignored: ignoredTrips } = partitionTrips();
  const hasData = sourceTrips.length > 0 || ignoredTrips.length > 0 || state.ignored.length > 0;
  $('empty-state').hidden = hasData;
  $('dashboard').hidden = !hasData;
  if (!hasData) { destroyCharts(); return; }

  let ref = state.ref;
  if (sourceTrips.length) {
    try {
      ref = await loadReference();
    } catch {
      if (version === renderVersion) {
        showError(() => t('referenceError'));
        renderEstimatePanel([], null, ignoredTrips);
      }
      return;
    }
  }
  if (version !== renderVersion) return;
  const enriched = sourceTrips.length ? enrichTrips(sourceTrips, ref, state.geocache) : [];

  const years = availableYears([...enriched, ...ignoredTrips, ...state.ignored.filter((row) => row.date)]);
  if (state.year == null) state.year = years.length ? String(years[0]) : 'all';
  const select = $('year-select');
  select.innerHTML = [...years.map((y) => `<option value="${y}">${y}</option>`), `<option value="all">${t('allYears')}</option>`].join('');
  select.value = state.year;

  const imported = state.meta?.importedAt ? new Date(state.meta.importedAt).toLocaleDateString(localeFor(state.language)) : '';
  $('data-info').textContent = t('dataInfo', { count: sourceTrips.length, fileName: state.meta?.fileName, imported });

  const trips = filterYear(enriched, state.year);
  $('share-button').disabled = trips.length === 0;
  renderKpis(trips);
  renderEstimatePanel(enriched, ref, ignoredTrips);
  renderCharts(trips);
  renderClass(trips);
  renderHeatmap(trips);
  renderInsights(trips);
  const costConfig = await loadCostConfig();
  if (version !== renderVersion) return;
  renderSavings(trips, costConfig);
  renderRoutes(trips);
}

function renderKpis(trips) {
  const k = kpis(trips);
  $('kpi-trips').textContent = km(k.trips);
  const days = new Set(trips.map((t) => t.date)).size;
  $('kpi-trips-sub').textContent = t('travelDays', { count: days });
  $('kpi-total').textContent = `${km(k.totalKm)} km`;
  const notes = [];
  if (k.estimatedKm > 0) notes.push(t('straightLineNote', { distance: km(k.estimatedKm) }));
  if (k.unknownTrips > 0) notes.push(t('noDistance', { count: k.unknownTrips }));
  $('kpi-total-sub').textContent = notes.join(' · ');
  $('kpi-avg').textContent = k.avgKm == null ? '–' : `${km(k.avgKm, 1)} km`;
  $('kpi-avg-sub').textContent = k.unknownTrips > 0 ? t('basedOnTrips', { measured: k.measuredTrips, total: k.trips }) : t('perTrip');
}

function showSummary() {
  showError();
  try {
    const trips = enrichTrips(partitionTrips().included, state.ref, state.geocache);
    summaryFile = createShareImage(trips, state.year, state.language);
    summaryUrl = URL.createObjectURL(summaryFile);
    $('summary-image').src = summaryUrl;
    $('summary-download').href = summaryUrl;
    $('summary-download').download = summaryFile.name;
    $('summary-share').hidden = !(navigator.share && navigator.canShare?.({ files: [summaryFile] }));
    setMessage('summary-error', null);
    $('summary-error').hidden = true;
    $('summary-dialog').showModal();
  } catch (err) {
    if (summaryUrl) URL.revokeObjectURL(summaryUrl);
    summaryFile = null;
    summaryUrl = null;
    console.error(err);
    showError(() => t('summaryCreateError', {
      detail: err?.code === 'summaryCanvasError' ? t('summaryCanvasError') : errorDetail(err),
    }));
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
      setMessage('summary-error', () => t('summaryShareError', { detail: errorDetail(err) }));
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

function renderEstimatePanel(enriched, ref, ignoredTrips) {
  const unknown = enriched.filter((t) => t.distanceKm == null).length;
  const names = namesNeedingGeocode(enriched, ref, state.geocache);
  const running = Boolean(state.abort);
  $('estimate-panel').hidden = unknown === 0 && state.ignored.length === 0 && ignoredTrips.length === 0 && !running;
  renderIgnoredRows(ignoredTrips);
  if (running) return;
  $('estimate-cancel').hidden = true;
  setMessage('estimate-progress', null);
  renderLocationClarifications(enriched, ref);
  $('estimate-text').hidden = unknown === 0;
  if (!unknown) {
    setMessage('estimate-text', null);
    setMessage('estimate-button', null);
    $('estimate-button').hidden = true;
  } else if (names.length) {
    setMessage('estimate-text', () => t('estimateDescription', { unknown, stops: names.length }));
    $('estimate-button').hidden = false;
    setMessage('estimate-button', () => t('estimateLookup', { stops: names.length }));
  } else {
    setMessage('estimate-text', () => t('estimateUnknown', { unknown }));
    setMessage('estimate-button', null);
    $('estimate-button').hidden = true;
  }
}

function renderIgnoredRows(ignoredTrips) {
  const ignored = [...state.ignored, ...ignoredTrips];
  $('estimate-ignored').hidden = ignored.length === 0;
  $('estimate-ignored-summary').hidden = state.ignored.length === 0;
  $('estimate-ignored-selected-summary').hidden = ignoredTrips.length === 0;
  setMessage('estimate-ignored-summary', state.ignored.length ? () => t('ignoredUnknownRows', { count: state.ignored.length }) : null);
  setMessage('estimate-ignored-selected-summary', ignoredTrips.length ? () => t('ignoredSelectedRows', { count: ignoredTrips.length }) : null);
  $('estimate-ignored-list').innerHTML = ignored.map((row) => {
    const date = row.date
      ? new Date(`${row.date}T00:00:00Z`).toLocaleDateString(localeFor(state.language), { timeZone: 'UTC' })
      : row.dateText || t('unknownDate');
    const details = [`${date}${row.checkIn ? ` ${row.checkIn}` : ''}`, `${row.from || '–'} → ${row.to || '–'}`];
    if (row.product) details.push(row.product);
    return `<li>${escapeHtml(details.join(' · '))}</li>`;
  }).join('');
  const locations = $('estimate-ignored-locations');
  locations.innerHTML = '';
  locations.hidden = state.ignoredLocations.length === 0;
  for (const name of state.ignoredLocations) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'secondary';
    button.textContent = t('includeLocation', { name: name || t('missingLocation') });
    button.addEventListener('click', () => {
      state.ignoredLocations = state.ignoredLocations.filter((item) => normaliseName(item) !== normaliseName(name));
      writeJson(STORAGE.ignoredLocations, state.ignoredLocations);
      render();
    });
    locations.append(button);
  }
}

function renderLocationClarifications(enriched, ref) {
  const container = $('estimate-clarifications');
  container.innerHTML = '';
  for (const name of namesNeedingClarification(enriched, ref, state.geocache)) {
    const key = normaliseName(name);
    const cached = state.geocache[key];
    const form = document.createElement('form');
    const fields = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = t('clarifyLocation', { name: name || t('missingLocation') });
    const explanation = document.createElement('p');
    const candidates = cached?.candidates ?? [];
    explanation.textContent = candidates.length ? t('locationAmbiguous')
      : cached?.needsStopLookup ? t('locationNeedsStopLookup') : t('locationNotFound');
    fields.append(legend, explanation);
    if (candidates.length) {
      const label = document.createElement('label');
      label.textContent = t('locationMatches');
      const select = document.createElement('select');
      const placeholder = document.createElement('option');
      placeholder.textContent = t('locationChoose');
      placeholder.value = '';
      select.append(placeholder);
      candidates.forEach((candidate, i) => {
        const option = document.createElement('option');
        option.value = String(i);
        option.textContent = candidate.label;
        select.append(option);
      });
      select.addEventListener('change', () => {
        if (select.value === '') return;
        const { lat, lng } = candidates[Number(select.value)];
        state.geocache[key] = { lat, lng };
        writeJson(STORAGE.geocache, state.geocache);
        render();
      });
      label.append(select);
      fields.append(label);
    }
    const label = document.createElement('label');
    label.textContent = t('locationDetails');
    const input = document.createElement('input');
    input.type = 'text';
    input.required = true;
    input.value = cached?.query ?? name;
    label.append(input);
    const button = document.createElement('button');
    button.type = 'submit';
    button.textContent = t('locationSearch');
    const ignore = document.createElement('button');
    ignore.type = 'button';
    ignore.className = 'secondary';
    ignore.textContent = t('ignoreLocation');
    ignore.addEventListener('click', () => {
      if (state.abort) return;
      if (!state.ignoredLocations.some((item) => normaliseName(item) === key)) state.ignoredLocations.push(name);
      writeJson(STORAGE.ignoredLocations, state.ignoredLocations);
      render();
    });
    const actions = document.createElement('div');
    actions.className = 'estimate-actions';
    actions.append(button, ignore);
    fields.append(label, actions);
    form.append(fields);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      input.value = input.value.trim();
      if (!input.reportValidity()) return;
      runEstimate([name], { [key]: input.value });
    });
    container.append(form);
  }
}

async function runEstimate(requestedNames, queries = {}) {
  if (state.abort) return;
  const ref = await loadReference();
  const enriched = enrichTrips(partitionTrips().included, ref, state.geocache);
  const names = requestedNames ?? namesNeedingGeocode(enriched, ref, state.geocache);
  if (!names.length) return;
  state.abort = new AbortController();
  $('estimate-button').hidden = true;
  $('estimate-cancel').hidden = false;
  for (const fields of $('estimate-clarifications').querySelectorAll('fieldset')) fields.disabled = true;
  showError();
  try {
    await geocodeNames(names, state.geocache, {
      queries,
      signal: state.abort.signal,
      onProgress: (done, total) => {
        setMessage('estimate-progress', () => t('estimateProgress', { done, total }));
        writeJson(STORAGE.geocache, state.geocache);
      },
      onRetry: (waitMs) => {
        setMessage('estimate-progress', () => t('estimateRetry', { wait: Math.round(waitMs / 1000) }));
      },
    });
  } catch (err) {
    if (err?.name !== 'AbortError') showError(() => t('estimateError', { detail: lookupErrorDetail(err) }));
  } finally {
    writeJson(STORAGE.geocache, state.geocache);
    state.abort = null;
    await render();
  }
}

function renderCharts(trips) {
  destroyCharts();
  if (typeof Chart === 'undefined') {
    showError(() => t('chartError'));
    return;
  }
  Chart.defaults.font.family = getComputedStyle(document.documentElement).fontFamily;
  Chart.defaults.locale = localeFor(state.language);

  const monthly = monthlyKmByMode(trips, state.year, state.language);
  state.charts.monthly = new Chart($('monthly-chart'), {
    type: 'bar',
    data: {
      labels: monthly.labels,
      datasets: Object.entries(monthly.series).map(([mode, data], i) => ({
        label: modeLabel(state.language, mode), data, backgroundColor: colourFor(mode, i), borderRadius: 4,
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
            footer: (items) => t('tooltipTotal', { distance: km(items.reduce((s, c) => s + c.parsed.y, 0)) }),
          },
        },
      },
    },
  });

  const hours = tripsByHour(trips);
  $('hours-note').textContent = hours.untimed
    ? t('hoursUntimed', { count: hours.untimed })
    : t('hoursNote');
  state.charts.hours = new Chart($('hours-chart'), {
    type: 'bar',
    data: {
      labels: Array.from({ length: 24 }, (_, h) => String(h).padStart(2, '0')),
      datasets: Object.entries(hours.series).map(([mode, data], i) => ({
        label: modeLabel(state.language, mode), data, backgroundColor: colourFor(mode, i), borderRadius: 3,
      })),
    },
    options: {
      maintainAspectRatio: false,
      scales: {
        x: { stacked: true, grid: { display: false }, title: { display: true, text: t('hourAxis') } },
        y: { stacked: true, beginAtZero: true, ticks: { precision: 0 }, title: { display: true, text: t('trips') } },
      },
      plugins: {
        tooltip: { callbacks: { title: (items) => `${items[0].label}:00–${items[0].label}:59` } },
      },
    },
  });
}

function renderHeatmap(trips) {
  const matrix = weekdayHourMatrix(trips);
  const weekdays = weekdaysFor(state.language);
  const max = Math.max(1, ...matrix.flat());
  const head = `<thead><tr><th></th>${Array.from({ length: 24 }, (_, h) => `<th scope="col">${h % 3 === 0 ? h : ''}</th>`).join('')}</tr></thead>`;
  const body = matrix.map((row, d) => `<tr><th scope="row">${weekdays[d].slice(0, 3)}</th>${row.map((n, h) => {
    const style = n ? ` style="background: rgba(0, 48, 130, ${(0.15 + 0.85 * (n / max)).toFixed(2)})"` : '';
    return `<td${style} title="${escapeHtml(t('heatmapTitle', { weekday: weekdays[d], hour: String(h).padStart(2, '0'), count: n }))}"></td>`;
  }).join('')}</tr>`).join('');
  $('heatmap').innerHTML = head + `<tbody>${body}</tbody>`;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderInsights(trips) {
  $('insights').innerHTML = insights(trips, state.language).map((i) => `
    <div class="insight">
      <div class="insight-title">${escapeHtml(i.title)}</div>
      <div class="insight-value">${escapeHtml(i.value)}</div>
      <div class="insight-detail">${escapeHtml(i.detail)}</div>
    </div>`).join('') || `<p class="muted">${t('noTrips')}</p>`;
}

function renderSavings(trips, config) {
  state.savingsTrips = trips;
  const group = SAVINGS_GROUPS.includes(state.savingsGroup) ? state.savingsGroup : (config?.defaultGroup ?? 'business');
  for (const g of SAVINGS_GROUPS) $(`savings-group-${g}`).setAttribute('aria-pressed', String(g === group));
  const groupInfo = config?.groups?.[group] ?? {};
  const localizedConfig = config && state.language === 'nl' ? {
    ...config,
    options: config.options.map((option) => {
      if (!option.nameNl || !option.descriptionNl) {
        console.error(`Missing Dutch translation for subscription ${option.id}`);
        return option;
      }
      return { ...option, name: option.nameNl, description: option.descriptionNl };
    }),
  } : config;
  const result = localizedConfig ? compareCostOptions(trips, localizedConfig, group) : null;
  $('savings-card').hidden = !result;
  $('savings-banner').hidden = !result || state.bannerClosed;
  if (!result) return;

  const trainTrips = t('trainCount', { count: result.trips });
  const period = t('monthsCount', { count: result.months });
  const perYear = (n) => n * (12 / result.months);
  const best = result.recommendation;
  const peakShare = Math.round((result.periods.peak / result.trips) * 100);
  const fc = result.firstClass;
  const firstClassLine = fc.trips
    ? t('firstClassLine', { count: fc.trips, spend: euro(fc.spend), peak: fc.peak })
    : '';
  $('savings-card').classList.toggle('has-suggestion', Boolean(best));

  if (best) {
    const where = best.route ? t('savingRoute', { a: escapeHtml(best.route.a), b: escapeHtml(best.route.b) }) : '';
    const link = `<a href="${escapeHtml(best.url)}" target="_blank" rel="noopener">${escapeHtml(best.name)}</a>`;
    $('savings-banner-text').innerHTML = t('savingBanner', { saving: euro(perYear(best.saving)), name: escapeHtml(best.name) });
    $('savings-summary').innerHTML = `
      <div class="savings-hero">
        <div class="savings-amount">
          <span class="savings-amount-label">${t('savingAmount')}</span>
          <span class="savings-amount-value">${euro(perYear(best.saving))}</span>
          <span class="savings-amount-label">${t('perYear')}</span>
        </div>
        <div class="savings-pitch">
          <p class="savings-verdict good">${t('suggestion', { link, route: where })}</p>
          <p>${t('savingPitch', { description: escapeHtml(best.description), trips: trainTrips, period, baseline: euro(result.baseline), total: euro(best.total), fees: euro(best.fees), saving: euro(best.saving) })}</p>
          <p class="muted">${t('peakNote', { share: peakShare, firstClass: firstClassLine })}</p>
        </div>
      </div>`;
  } else {
    $('savings-banner-text').textContent = group === 'business' ? t('savingBannerNoneBusiness') : t('savingBannerNone');
    $('savings-summary').innerHTML = `
      <p class="savings-verdict">${t('noSuggestion')}</p>
      <p>${t('noSuggestionPitch', { trips: trainTrips, period })}</p>
      <p class="muted">${t('peakOnly', { share: peakShare, firstClass: firstClassLine })}</p>`;
  }

  const rows = [{ name: t('baselineOption'), monthlyFee: 0, total: result.baseline, saving: 0, baseline: true }, ...result.options];
  rows.sort((x, y) => x.total - y.total);
  $('savings-body').innerHTML = rows.map((o) => `
    <tr${o === best ? ' class="best"' : ''}>
      <td>${escapeHtml(o.name)}${o === best ? ` <span class="pill">${t('best')}</span>` : ''}${o.route ? `<div class="muted">${escapeHtml(o.route.a)} ↔ ${escapeHtml(o.route.b)}, ${t('fareUnits', { count: o.route.fareUnits })}</div>` : ''}</td>
      <td class="num">${o.baseline ? '–' : euro(o.monthlyFee, 2)}</td>
      <td class="num">${euro(o.total)}</td>
      <td class="num ${o.saving > 0 ? 'gain' : o.saving < 0 ? 'loss' : ''}">${o.baseline ? '–' : `${o.saving > 0 ? '−' : '+'}${euro(Math.abs(o.saving))}`}</td>
    </tr>`).join('');

  const formatDate = (date) => new Date(date).toLocaleDateString(localeFor(state.language), { day: 'numeric', month: 'long', year: 'numeric' });
  const validity = groupInfo.pricesValidFrom ? t('validFrom', { date: formatDate(groupInfo.pricesValidFrom) })
    : groupInfo.pricesValidUntil ? t('validUntil', { date: formatDate(groupInfo.pricesValidUntil) }) : '';
  $('savings-note').innerHTML = t('savingsNote', {
    validFrom: validity,
    source: `<a href="${escapeHtml(groupInfo.source ?? 'https://www.ns.nl/')}" target="_blank" rel="noopener">ns.nl</a>`,
    business: group === 'business',
  });
}

function setSavingsGroup(group) {
  state.savingsGroup = group;
  if (state.costConfig) renderSavings(state.savingsTrips, state.costConfig);
}

function renderClass(trips) {
  const c = classSummary(trips);
  $('class-card').hidden = c.train === 0;
  if (!c.train) return;
  const share = (n) => Math.round((n / c.train) * 100);
  const stat = (label, value, detail) => `<div class="class-stat"><span class="kpi-label">${label}</span><span class="class-value">${value}</span><span class="kpi-sub">${detail}</span></div>`;
  const firstPeak = c.first.trips ? Math.round((c.first.peak / c.first.trips) * 100) : 0;
  $('class-stats').innerHTML = [
    stat(t('secondClass'), km(c.second.trips), t('classTrainDetail', { share: share(c.second.trips), distance: km(c.second.km) })),
    stat(t('firstClass'), km(c.first.trips), c.first.trips
      ? t('classFirstDetail', { share: share(c.first.trips), distance: km(c.first.km), peak: firstPeak })
      : t('classNoFirst')),
    c.matched
      ? stat(t('classPaidExtra'), euro(c.extraFare), t('classExtraDetail', { matched: c.matched < c.first.trips ? t('classMatched', { matched: c.matched, total: c.first.trips }) : '' }))
      : '',
  ].join('');

  const monthly = monthlyKmByClass(trips, state.year, state.language);
  state.charts.class?.destroy();
  if (typeof Chart === 'undefined') return;
  state.charts.class = new Chart($('class-chart'), {
    type: 'bar',
    data: {
      labels: monthly.labels,
      datasets: Object.entries(monthly.series).map(([label, data], i) => ({
        label: modeLabel(state.language, label), data, backgroundColor: colourFor(label, i), borderRadius: 4,
      })),
    },
    options: {
      maintainAspectRatio: false,
      scales: {
        x: { stacked: true, grid: { display: false } },
        y: { stacked: true, beginAtZero: true, title: { display: true, text: t('trainKm') } },
      },
      plugins: { tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${km(ctx.parsed.y)} km` } } },
    },
  });
}

function renderRoutes(trips) {
  $('routes-body').innerHTML = topRoutes(trips, 8).map((r) => `
    <tr>
      <td>${escapeHtml(r.a)} ↔ ${escapeHtml(r.b)}</td>
      <td>${escapeHtml(modeLabel(state.language, r.mode))}</td>
      <td class="num">${km(r.count)}</td>
      <td class="num">${r.km ? km(r.km) : '–'}</td>
    </tr>`).join('') || `<tr><td colspan="4" class="muted">${t('noTrips')}</td></tr>`;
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

function setLanguage(language) {
  localeFor(language);
  state.language = language;
  for (const button of document.querySelectorAll('[data-language]')) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  translatePage(language);
  refreshMessages();
  writeJson(LANGUAGE_STORAGE, language);
  render();
}

function init() {
  setupUpload();
  for (const button of document.querySelectorAll('[data-language]')) {
    button.addEventListener('click', () => setLanguage(button.dataset.language));
  }
  $('clear-button').addEventListener('click', clearData);
  $('share-button').addEventListener('click', showSummary);
  $('summary-share').addEventListener('click', shareSummary);
  $('summary-dialog').addEventListener('close', closeSummary);
  $('summary-image').addEventListener('error', () => {
    setMessage('summary-error', () => t('summaryDisplayError'));
    $('summary-error').hidden = false;
  });
  $('year-select').addEventListener('change', (e) => { state.year = e.target.value; render(); });
  $('estimate-button').addEventListener('click', () => runEstimate());
  $('estimate-cancel').addEventListener('click', () => state.abort?.abort());
  $('savings-banner-close').addEventListener('click', () => { state.bannerClosed = true; $('savings-banner').hidden = true; });
  for (const group of SAVINGS_GROUPS) $(`savings-group-${group}`).addEventListener('click', () => setSavingsGroup(group));

  state.ignored = readJson(STORAGE.ignored, []);
  if (!Array.isArray(state.ignored)) {
    console.warn('Invalid saved ignored rows');
    state.ignored = [];
  }
  const ignoredJourneys = state.ignored.filter((row) => !isIntercityDirectSurcharge(row));
  if (ignoredJourneys.length !== state.ignored.length) {
    state.ignored = ignoredJourneys;
    writeJson(STORAGE.ignored, state.ignored);
  }
  state.ignoredLocations = readJson(STORAGE.ignoredLocations, []);
  if (!Array.isArray(state.ignoredLocations) || state.ignoredLocations.some((name) => typeof name !== 'string')) {
    console.warn('Invalid saved ignored locations');
    state.ignoredLocations = [];
  }
  state.trips = readJson(STORAGE.trips, null);
  if (Array.isArray(state.trips)) {
    const kept = [];
    const ignored = [];
    for (const trip of state.trips) {
      if (isIntercityDirectSurcharge(trip)) continue;
      if (hasUnknownEndpoint(trip)) {
        ignored.push({ date: trip.date, dateText: '', checkIn: trip.checkIn, from: trip.from, to: trip.to, product: trip.product });
      } else {
        kept.push(isTrainTrip(trip) && trip.mode !== 'Train' ? { ...trip, mode: 'Train' } : trip);
      }
    }
    if (ignored.length) {
      state.ignored.push(...ignored);
      writeJson(STORAGE.ignored, state.ignored);
    }
    state.trips = kept;
    writeJson(STORAGE.trips, state.trips);
  }
  state.meta = readJson(STORAGE.meta, null);
  state.geocache = readJson(STORAGE.geocache, {});
  if (prepareGeocodeCache(state.geocache)) writeJson(STORAGE.geocache, state.geocache);
  const savedLanguage = readJson(LANGUAGE_STORAGE, 'en');
  if (savedLanguage !== 'en' && savedLanguage !== 'nl') console.warn('Unsupported saved language:', savedLanguage);
  setLanguage(savedLanguage === 'nl' ? 'nl' : 'en');
}

init();