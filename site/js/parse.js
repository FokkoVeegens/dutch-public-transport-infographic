// Turns rows from an NS "reistransacties" export into normalised trip objects.

export const MODE_LABELS = {
  Treinreizen: 'Train',
  'Reizen op Rekening Trein': 'Train',
  'Bus, Tram en Metroreizen': 'Bus/tram/metro',
};

export function isTrainTrip(trip) {
  return MODE_LABELS[trip.product] === 'Train';
}

export function isIntercityDirectSurcharge(trip) {
  return /^intercity direct toeslag$/i.test(String(trip.product ?? '').trim());
}

const containsUnknown = (value) => /onbekend/i.test(String(value ?? ''));

export function hasUnknownEndpoint(trip) {
  return containsUnknown(trip.from) || containsUnknown(trip.to);
}

const REQUIRED_COLUMNS = ['Datum', 'Product'];

const FILE_ERRORS = {
  noWorksheet: 'The workbook has no readable first worksheet.',
  invalidHeaders: 'This file does not look like an NS journey export: the "Datum" and "Product" columns were not found.',
  noJourneys: 'No journeys were found in this file.',
  unsavedFormula: 'A formula has no saved result. Recalculate and save the workbook, then try again.',
};

export class JourneyFileError extends Error {
  constructor(code) {
    super(FILE_ERRORS[code]);
    this.name = 'JourneyFileError';
    this.code = code;
  }
}

/** Minimal RFC 4180 CSV parser; auto-detects ';' or ',' when no delimiter is given. */
export function parseCsv(text, delimiter) {
  text = text.replace(/^\uFEFF/, '');
  if (!delimiter) {
    const end = text.indexOf('\n');
    const firstLine = end < 0 ? text : text.slice(0, end);
    delimiter = firstLine.split(';').length > firstLine.split(',').length ? ';' : ',';
  }
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === delimiter) { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      rows.push(row); row = [];
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((v) => v !== ''));
}

export async function readJourneyFile(file, { onIgnored } = {}) {
  const buffer = await file.arrayBuffer();
  if (/\.csv$/i.test(file.name)) {
    return rowsToTrips(parseCsv(new TextDecoder('utf-8').decode(buffer)), { onIgnored });
  }
  const { default: parseWorkbook } = await import('../vendor/tabularjs.esm.js');
  let workbook;
  try {
    workbook = await parseWorkbook(new Uint8Array(buffer), { firstRowAsHeader: false });
  } catch (err) {
    if (err?.message === FILE_ERRORS.unsavedFormula) throw new JourneyFileError('unsavedFormula');
    throw err;
  }
  const sheet = workbook.worksheets?.[0];
  if (!sheet || !Array.isArray(sheet.data)) throw new JourneyFileError('noWorksheet');
  return rowsToTrips(sheet.data, { date1904: workbook.date1904 === true, onIgnored });
}

function pad(n) { return String(n).padStart(2, '0'); }

/** Returns an ISO date (YYYY-MM-DD) from a dd-mm-yy(yy) string, a Date, or an Excel serial number. */
export function parseDate(value, date1904 = false) {
  if (value == null || value === '') return null;
  if (value instanceof Date && !isNaN(value)) {
    return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}`;
  }
  if (typeof value === 'number') {
    const d = new Date(Math.round((value + (date1904 ? 1462 : 0) - 25569) * 86400000));
    return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
  }
  const m = String(value).trim().match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2}|\d{4})$/);
  if (!m) return null;
  let year = Number(m[3]);
  if (year < 100) year += 2000;
  return `${year}-${pad(Number(m[2]))}-${pad(Number(m[1]))}`;
}

/** Returns "HH:MM" or null. Accepts strings, Dates and Excel day fractions. */
export function parseTime(value) {
  if (value == null || value === '') return null;
  if (value instanceof Date && !isNaN(value)) return `${pad(value.getHours())}:${pad(value.getMinutes())}`;
  if (typeof value === 'number') {
    const minutes = Math.round((value % 1) * 1440);
    return `${pad(Math.floor(minutes / 60) % 24)}:${pad(minutes % 60)}`;
  }
  const m = String(value).trim().match(/^(\d{1,2}):(\d{2})/);
  return m ? `${pad(Number(m[1]))}:${m[2]}` : null;
}

/** Parses "€ 15,87", "15.87" or 15.87 into a number. */
export function parseAmount(value) {
  if (value == null || value === '') return null;
  if (typeof value === 'number') return value;
  let s = String(value).replace(/[^\d,.-]/g, '');
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  const n = Number(s);
  return s === '' || Number.isNaN(n) ? null : n;
}

function minutesOf(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

/** Weekday with Monday = 0 … Sunday = 6. */
export function weekdayOf(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  return (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7;
}

/** '1e' / '1' -> 1, '2e' / '2' -> 2, anything else (bus, tram, metro) -> null. */
export function parseTravelClass(value) {
  const m = String(value ?? '').trim().match(/^([12])/);
  return m ? Number(m[1]) : null;
}

/**
 * Some exports leave Vertrek/Bestemming empty for bus, tram and metro trips and only
 * describe them as "Check-in en -uit: Rotterdam Centraal - Leidschendam-Voorburg".
 */
export function locationsFromDescription(value) {
  const m = String(value ?? '').trim().match(/^check-?in en -?uit:\s*(.+)$/i);
  if (!m) return null;
  const parts = m[1].split(/\s+-\s+/);
  return parts.length === 2 && parts[0] && parts[1] ? { from: parts[0].trim(), to: parts[1].trim() } : null;
}

/** Converts export rows into trips and reports unknown endpoints through onIgnored. */
export function rowsToTrips(rows, { date1904 = false, onIgnored } = {}) {
  const headerIndex = rows.findIndex((r) => Array.isArray(r)
    && REQUIRED_COLUMNS.every((c) => r.some((v) => String(v ?? '').trim() === c)));
  if (headerIndex < 0) {
    throw new JourneyFileError('invalidHeaders');
  }
  const header = rows[headerIndex].map((v) => String(v ?? '').trim());
  const col = (name) => header.indexOf(name);
  const idx = {
    date: col('Datum'),
    product: col('Product'),
    from: col('From') >= 0 ? col('From') : col('Vertrek'),
    to: col('To') >= 0 ? col('To') : col('Bestemming'),
    departure: col('Vertrek'),
    destination: col('Bestemming'),
    checkIn: col('Check in'),
    checkOut: col('Check uit'),
    fare: col('Prijs (excl. btw)'),
    travelClass: col('klasse'),
    description: col('Omschrijving'),
  };
  const get = (row, i) => (i >= 0 ? row[i] : null);
  const text = (row, i) => {
    const v = get(row, i);
    return v == null ? '' : String(v).trim();
  };

  const trips = [];
  let ignoredCount = 0;
  for (const row of rows.slice(headerIndex + 1)) {
    if (!Array.isArray(row)) continue;
    const date = parseDate(get(row, idx.date), date1904);
    const product = text(row, idx.product);
    if (isIntercityDirectSurcharge({ product })) continue;
    const checkIn = parseTime(get(row, idx.checkIn));
    const checkOut = parseTime(get(row, idx.checkOut));
    let from = text(row, idx.from);
    let to = text(row, idx.to);
    if (!from && !to) ({ from, to } = locationsFromDescription(get(row, idx.description)) ?? { from, to });
    const departure = text(row, idx.departure);
    const destination = text(row, idx.destination);
    const unknownFrom = [from, departure].find(containsUnknown);
    const unknownTo = [to, destination].find(containsUnknown);
    if (unknownFrom || unknownTo) {
      ignoredCount++;
      onIgnored?.({
        date, dateText: date ? '' : text(row, idx.date), checkIn,
        from: unknownFrom ?? (from || departure), to: unknownTo ?? (to || destination), product,
      });
      continue;
    }
    if (!date || !product) continue;
    let durationMin = null;
    if (checkIn && checkOut) {
      durationMin = minutesOf(checkOut) - minutesOf(checkIn);
      if (durationMin < 0) durationMin += 1440;
    }
    // Rows without any location or check-in/out (e.g. "Correctietarieven") are charges, not journeys.
    if (!from && !to && !checkIn && !checkOut) continue;
    trips.push({
      date,
      weekday: weekdayOf(date),
      product,
      mode: MODE_LABELS[product] ?? product,
      from,
      to,
      checkIn,
      checkOut,
      durationMin,
      fare: parseAmount(get(row, idx.fare)),
      travelClass: parseTravelClass(get(row, idx.travelClass)),
    });
  }
  if (!trips.length && !ignoredCount) throw new JourneyFileError('noJourneys');
  trips.sort((a, b) => (a.date + (a.checkIn ?? '')).localeCompare(b.date + (b.checkIn ?? '')));
  return trips;
}