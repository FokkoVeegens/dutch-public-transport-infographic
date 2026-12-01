// Distance enrichment: NS tariff distances for train trips, straight-line estimates otherwise.
import { isTrainTrip, parseCsv } from './parse.js?v=train-on-account-1';

// Export names that differ from every name variant in the stations dataset.
const STATION_NAME_ALIASES = {
  'Den Haag Laan van NOI': 'Den Haag Laan v NOI',
  'Den Haag Hollands Spoor': 'Den Haag HS',
};

export const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';

const TRANSIT_STOP_TYPES = new Map([
  ['highway', new Set(['bus_stop', 'platform'])],
  ['railway', new Set(['station', 'halt', 'tram_stop', 'stop', 'platform', 'subway_entrance'])],
  ['public_transport', new Set(['station', 'platform', 'stop_position', 'stop_area'])],
  ['amenity', new Set(['bus_station'])],
]);

function isTransitStop(place) {
  return TRANSIT_STOP_TYPES.get(place.category)?.has(place.type) ?? false;
}

export function normaliseName(name) {
  return String(name ?? '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u2018\u2019`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/** Builds lookup structures from the bundled stations and tariff-distance CSV files. */
export function buildReference(stationsCsv, tariffCsv) {
  const stationRows = parseCsv(stationsCsv, ',');
  const sHeader = stationRows[0];
  const si = (n) => sHeader.indexOf(n);
  const nameToCode = new Map();
  const coords = new Map();
  for (const r of stationRows.slice(1)) {
    const code = r[si('code')];
    if (!code) continue;
    for (const col of ['name_short', 'name_medium', 'name_long', 'slug']) {
      const key = normaliseName(r[si(col)]);
      if (key && !nameToCode.has(key)) nameToCode.set(key, code);
    }
    const lat = Number(r[si('geo_lat')]);
    const lng = Number(r[si('geo_lng')]);
    if (Number.isFinite(lat) && Number.isFinite(lng)) coords.set(code, { lat, lng });
  }
  for (const [alias, target] of Object.entries(STATION_NAME_ALIASES)) {
    const code = nameToCode.get(normaliseName(target));
    if (code) nameToCode.set(normaliseName(alias), code);
  }

  const tariffRows = parseCsv(tariffCsv, ',');
  const columns = new Map(tariffRows[0].map((code, i) => [code, i]));
  const matrix = new Map(tariffRows.slice(1).map((r) => [r[0], r]));
  return { nameToCode, coords, columns, matrix };
}

/** Resolves an export location name to a station code, also trying common bus-stop spellings. */
export function findStationCode(ref, name) {
  const n = normaliseName(name);
  if (!n) return null;
  const candidates = [n, n.replace(/^station /, ''), n.replace(/ station$/, '')];
  const cityStation = n.match(/^(.+), station$/);
  if (cityStation) candidates.push(cityStation[1], `${cityStation[1]} centraal`);
  for (const c of candidates) {
    const code = ref.nameToCode.get(c);
    if (code) return code;
  }
  return null;
}

/** NS tariff distance in km between two station names, or null when unknown. */
export function tariffDistance(ref, from, to) {
  const a = findStationCode(ref, from);
  const b = findStationCode(ref, to);
  if (!a || !b) return null;
  if (a === b) return 0;
  const row = ref.matrix.get(a);
  const col = ref.columns.get(b);
  if (!row || col == null) return null;
  const v = row[col];
  if (v === 'XXX') return 0;
  const n = Number(v);
  return v === '' || Number.isNaN(n) ? null : n;
}

export function haversineKm(a, b) {
  const R = 6371.0088;
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function resolveCandidateLocations(query, candidates) {
  const distinct = [];
  for (const candidate of candidates) {
    if (!distinct.some((other) => haversineKm(other, candidate) <= 1)) distinct.push(candidate);
  }
  return distinct.length === 1
    ? { lat: distinct[0].lat, lng: distinct[0].lng }
    : { query, candidates: distinct };
}

/** Updates saved unresolved results to use stop classifications and the nearby-location rule. */
export function prepareGeocodeCache(geocache) {
  let changed = false;
  for (const [key, result] of Object.entries(geocache)) {
    if (!Array.isArray(result?.candidates) || result.candidates.length === 0) continue;
    if (result.candidates.some((candidate) => !candidate?.category || !candidate?.type)) {
      geocache[key] = { query: result.query, candidates: [], needsStopLookup: true };
      changed = true;
      continue;
    }
    const resolved = resolveCandidateLocations(result.query, result.candidates.filter(isTransitStop));
    if (!resolved.candidates || resolved.candidates.length < result.candidates.length) {
      geocache[key] = resolved;
      changed = true;
    }
  }
  return changed;
}

/** Coordinates from the bundled station list first, then from the user's geocode cache. */
export function locate(ref, geocache, name) {
  const code = findStationCode(ref, name);
  if (code && ref.coords.has(code)) return ref.coords.get(code);
  const cached = geocache?.[normaliseName(name)];
  return Number.isFinite(cached?.lat) && Number.isFinite(cached?.lng) ? cached : null;
}

/**
 * Adds distanceKm and distanceSource ('tariff' | 'estimate' | null) to every trip.
 * Estimates are straight-line distances and therefore underestimate the real route.
 */
export function enrichTrips(trips, ref, geocache = {}) {
  return trips.map((t) => {
    let distanceKm = null;
    let distanceSource = null;
    if (isTrainTrip(t)) {
      distanceKm = tariffDistance(ref, t.from, t.to);
      if (distanceKm != null) distanceSource = 'tariff';
    }
    if (distanceKm == null) {
      const a = locate(ref, geocache, t.from);
      const b = locate(ref, geocache, t.to);
      if (a && b) {
        distanceKm = Math.round(haversineKm(a, b) * 10) / 10;
        distanceSource = 'estimate';
      }
    }
    return { ...t, distanceKm, distanceSource };
  });
}

/** Unique location names of trips without a distance that have not been looked up yet. */
export function namesNeedingGeocode(enrichedTrips, ref, geocache = {}) {
  const names = new Set();
  for (const t of enrichedTrips) {
    if (t.distanceKm != null) continue;
    for (const name of [t.from, t.to]) {
      if (!name || findStationCode(ref, name)) continue;
      if (!(normaliseName(name) in geocache)) names.add(name);
    }
  }
  return [...names];
}

/** Missing endpoints and completed lookups that need more information or a choice. */
export function namesNeedingClarification(enrichedTrips, ref, geocache = {}) {
  const names = new Map();
  for (const trip of enrichedTrips) {
    if (trip.distanceKm != null) continue;
    for (const name of [trip.from, trip.to]) {
      const key = normaliseName(name);
      if (!locate(ref, geocache, name) && (!key || key in geocache)) names.set(key, name);
    }
  }
  return [...names.values()];
}

const sleep = (ms, signal) => new Promise((resolve, reject) => {
  const timer = setTimeout(resolve, ms);
  signal?.addEventListener('abort', () => { clearTimeout(timer); reject(new DOMException('Aborted', 'AbortError')); }, { once: true });
});

/** A failed lookup; `kind` is 'rate-limit', 'network' or 'http'. */
export class LookupError extends Error {
  constructor(message, kind, status = null) {
    super(message);
    this.name = 'LookupError';
    this.kind = kind;
    this.status = status;
  }
}

const MAX_RETRY_WAIT_MS = 60_000;
let lastLookupAt = 0;

/** Fetches with retries on 429/503, honouring Retry-After (seconds) when the browser can read it. */
async function fetchLookup(url, { fetchFn, signal, retries, retryDelayMs, onRetry, delayMs }) {
  for (let attempt = 0; ; attempt++) {
    const waitMs = delayMs - (Date.now() - lastLookupAt);
    if (waitMs > 0) await sleep(waitMs, signal);
    lastLookupAt = Date.now();
    let res;
    try {
      res = await fetchFn(url, { signal, headers: { Accept: 'application/json' } });
    } catch (err) {
      if (err?.name === 'AbortError') throw err;
      // Blocked or rate-limited responses often lack CORS headers and surface as a plain network error.
      throw new LookupError('OpenStreetMap could not be reached. Check your internet connection, or try again later: '
        + 'OpenStreetMap may be limiting requests.', 'network');
    }
    if (res.status === 429 || res.status === 503) {
      if (attempt >= retries) {
        throw new LookupError('OpenStreetMap is limiting requests right now. The stops found so far are saved; '
          + 'try again in a few minutes to look up the rest.', 'rate-limit');
      }
      const retryAfter = Number(res.headers?.get?.('Retry-After'));
      const waitMs = Math.min(Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : retryDelayMs * 2 ** attempt, MAX_RETRY_WAIT_MS);
      onRetry?.(waitMs, attempt + 1);
      await sleep(waitMs, signal);
      continue;
    }
    if (!res.ok) throw new LookupError(`OpenStreetMap lookup failed (HTTP ${res.status}).`, 'http', res.status);
    return res;
  }
}

/**
 * Looks up names with OpenStreetMap Nominatim, one request per second as its usage policy requires.
 * Ambiguous results and misses retain their query and candidates for user clarification.
 * Results are stored under the original name even when a more specific query is supplied.
 */
export async function geocodeNames(names, geocache, {
  fetchFn = fetch, onProgress, onRetry, signal, delayMs = 1100, retries = 2, retryDelayMs = 5000, queries = {},
} = {}) {
  for (let i = 0; i < names.length; i++) {
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    const name = names[i];
    const key = normaliseName(name);
    const query = queries[key] ?? name;
    const url = `${NOMINATIM_URL}?format=jsonv2&limit=40&countrycodes=nl&layer=poi,railway&q=${encodeURIComponent(query)}`;
    const res = await fetchLookup(url, { fetchFn, signal, retries, retryDelayMs, onRetry, delayMs });
    let candidates;
    try {
      const hits = await res.json();
      if (!Array.isArray(hits)) throw new Error('Expected locations');
      candidates = hits.map((hit) => {
        if (typeof hit?.category !== 'string' || !hit.category.trim()
          || typeof hit?.type !== 'string' || !hit.type.trim()
          || hit?.lat == null || hit?.lon == null || String(hit.lat).trim() === '' || String(hit.lon).trim() === '') {
          throw new Error('Invalid location fields');
        }
        const lat = Number(hit.lat);
        const lng = Number(hit.lon);
        if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
          throw new Error('Invalid coordinates');
        }
        return { lat, lng, label: String(hit.display_name ?? `${lat}, ${lng}`), category: hit.category, type: hit.type };
      }).filter(isTransitStop);
    } catch {
      throw new LookupError('OpenStreetMap sent an unexpected response.', 'http');
    }
    const result = resolveCandidateLocations(query, candidates);
    geocache[key] = result;
    onProgress?.(i + 1, names.length, name, !result.candidates);
  }
  return geocache;
}