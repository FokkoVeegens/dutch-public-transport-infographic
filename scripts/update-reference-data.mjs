// Checks Rijden de Treinen for newer station and tariff-distance files and updates site/data.
// Usage: node scripts/update-reference-data.mjs [--dry-run]
// In GitHub Actions it writes `changed` to $GITHUB_OUTPUT and a PR description to $PR_BODY_FILE.
import { readFileSync, writeFileSync, readdirSync, rmSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildReference, tariffDistance, findStationCode } from '../site/js/distances.js';

const BASE_URL = 'https://opendata.rijdendetreinen.nl/public/';
const DATA_DIR = 'site/data';
// Files that mention the bundled file names and must follow a rename.
const REFERENCING_FILES = ['site/js/app.js', 'site/index.html', 'README.md'];
const DATASETS = [
  { label: 'Stations', dir: 'stations/', pattern: /^stations-(\d{4}-\d{2})\.csv$/ },
  // Operator-specific files (e.g. tariff-distances-2022-01-arriva.csv) do not match.
  { label: 'Tariff distances', dir: 'tariff-distances/', pattern: /^tariff-distances-(\d{4}-\d{2})\.csv$/ },
];
const dryRun = process.argv.includes('--dry-run');

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GET ${url} failed with HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function latestUpstream(dataset) {
  const html = (await download(BASE_URL + dataset.dir)).toString('utf8');
  const files = [...html.matchAll(/href="([^"?#/]+\.csv)"/g)].map((m) => m[1]).filter((f) => dataset.pattern.test(f));
  if (!files.length) throw new Error(`No ${dataset.label.toLowerCase()} files found at ${BASE_URL + dataset.dir}`);
  return files.sort().at(-1);
}

function currentLocal(dataset) {
  const files = readdirSync(DATA_DIR).filter((f) => dataset.pattern.test(f));
  if (files.length !== 1) throw new Error(`Expected one ${dataset.label.toLowerCase()} file in ${DATA_DIR}, found ${files.length}`);
  return files[0];
}

/** Fails when the new files would break distance lookups in the dashboard. */
function validate(stationsCsv, tariffCsv) {
  const ref = buildReference(stationsCsv, tariffCsv);
  if (ref.coords.size < 300) throw new Error(`Only ${ref.coords.size} stations with coordinates`);
  if (ref.matrix.size < 300) throw new Error(`Only ${ref.matrix.size} rows in the tariff-distance table`);
  for (const name of ['Amsterdam Centraal', 'Utrecht Centraal', 'Rotterdam Centraal', 'Den Haag Centraal', 'Eindhoven Centraal']) {
    if (!findStationCode(ref, name)) throw new Error(`Station "${name}" not found`);
  }
  for (const [from, to] of [['Amsterdam Centraal', 'Utrecht Centraal'], ['Den Haag Centraal', 'Eindhoven Centraal']]) {
    const km = tariffDistance(ref, from, to);
    if (!(km > 0)) throw new Error(`No tariff distance between ${from} and ${to}`);
  }
}

const changes = [];
const contents = {};
for (const dataset of DATASETS) {
  const local = currentLocal(dataset);
  const latest = await latestUpstream(dataset);
  const data = await download(BASE_URL + dataset.dir + latest);
  contents[dataset.label] = data.toString('utf8');
  if (latest === local) {
    if (!data.equals(readFileSync(join(DATA_DIR, local)))) changes.push({ dataset, local, latest, data, note: 'same version, content changed upstream' });
    else console.log(`${dataset.label}: ${local} is up to date.`);
  } else if (latest > local) {
    changes.push({ dataset, local, latest, data, note: 'new version' });
  } else {
    console.log(`${dataset.label}: ${local} is newer than upstream ${latest}; leaving it.`);
    contents[dataset.label] = readFileSync(join(DATA_DIR, local), 'utf8');
  }
}

if (changes.length) validate(contents['Stations'], contents['Tariff distances']);

for (const c of changes) console.log(`${c.dataset.label}: ${c.local} -> ${c.latest} (${c.note})`);
if (changes.length && !dryRun) {
  for (const c of changes) {
    writeFileSync(join(DATA_DIR, c.latest), c.data);
    if (c.latest === c.local) continue;
    rmSync(join(DATA_DIR, c.local));
    let found = false;
    for (const file of REFERENCING_FILES) {
      const text = readFileSync(file, 'utf8');
      if (!text.includes(c.local)) continue;
      writeFileSync(file, text.replaceAll(c.local, c.latest));
      found ||= file === 'site/js/app.js';
    }
    if (!found) throw new Error(`site/js/app.js does not reference ${c.local}; update it by hand`);
  }
}

if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `changed=${changes.length > 0}\n`);
if (process.env.PR_BODY_FILE && changes.length) {
  const rows = changes.map((c) => `| ${c.dataset.label} | \`${c.local}\` | [\`${c.latest}\`](${BASE_URL + c.dataset.dir + c.latest}) | ${c.note} |`);
  writeFileSync(process.env.PR_BODY_FILE, [
    'Rijden de Treinen published newer open data used for train distances.',
    '',
    '| Dataset | Current | New | Change |',
    '|---|---|---|---|',
    ...rows,
    '',
    'The new files passed the update script\'s checks (major stations found, tariff distances available) and `npm test`.',
    'Before merging, run `npm start` on this branch, load a journey export and check that train trips still get a distance.',
    '',
    'Created by the monthly *Update reference data* workflow.',
  ].join('\n'));
}