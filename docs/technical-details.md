# Technical details

## Running locally

ES modules and `fetch` need a web server, so opening `index.html` directly from
disk will not work:

```powershell
npm start            # serves site/ on http://localhost:8000
npm test             # runs the unit tests (Node.js 20+)
npm run update-data  # downloads newer station/tariff-distance files, if any (Node.js 22+)
```

## Languages

The dashboard defaults to English and remembers the selected language in local
storage. Interface translations are in `site/js/i18n.js`; Dutch subscription
names and descriptions are in `site/data/ns-cost-options.json`. Keep both
languages up to date when changing the interface or subscription options.
Version query strings on module imports and the cost configuration prevent
stale cached assets; update matching references when changing those files.

## Subscription comparison

`site/data/ns-cost-options.json` lists NS subscriptions in two groups. The
money-saving check and banner default to `business` (NS-Business Card
subscriptions); users can switch to `personal` (NS Flex). Business options are
compared excl. VAT, matching the Mijn NS Zakelijk export and the
[NS business price list](https://www.ns.nl/zakelijk/producten/ns-business-card/tarieven);
personal options are compared incl. VAT. Traject op Maat, NS-Business
Collectief and Intercity direct Altijd Toeslagvrij are not modelled.

## Spreadsheet parser

XLS and XLSX files are read locally using a vendored TabularJS bundle; CSV files
use the site's existing CSV parser. The bundle is built from the pinned npm
package's source because its published browser bundle lacks support for some
XLS text cells. A local patch reads only the first worksheet and preserves saved
formula results, workbook date systems, worksheet ordering, and XML escaping.
A workbook with an unsaved formula result must be recalculated and saved before
importing.

To update the parser, update its pinned version and compatibility patch, then
rebuild the bundle and its license notices (requires Git):

```powershell
npm ci
npm run vendor:tabularjs
npm test
npm audit
```

The spreadsheet fixtures in `tests/fixtures/` contain synthetic data only.

## Distance lookups

`Treinreizen` and `Reizen op Rekening Trein` use the same train classification
for tariff distances, charts and cost comparisons. Previously saved trips are
reclassified when the dashboard loads, without changing their product label.

Intercity Direct Toeslag rows are excluded entirely as non-journey charges,
including from Missing distances and previously saved imports. This exclusion
takes priority over unknown endpoints. The separate journey row supplies the distance.
Rows whose origin or destination contains `Onbekend` are excluded from all
calculations and shown in Missing distances, except for surcharge rows. The
parser reports their date, time, endpoints and product separately, even if no
usable trips remain.

Ignoring a location in a clarification box excludes all trips with that
endpoint from the report, including charts, savings and the summary image.
Ignored locations can be included again. The choice is saved with the current
import and reset when another file is loaded or the data is removed. Missing
distances and ignored rows are reported for the whole file, not just the
selected year.

Nominatim lookups search the point-of-interest and railway layers for up to 40
matches, retaining only results tagged as public transport stops, stations,
platforms or station entrances. Results within 1 km of an earlier match are
treated as the same location; the first result is retained. A single remaining
match is used automatically, while missing locations and matches more than 1 km
apart remain without a distance. The estimate panel lets users select a
candidate or submit a more specific location to query again. Nominatim may not
index or return every stop.

Refined results are cached under the original stop name so all trips using that
stop are updated. Candidates, misses and selected coordinates are saved locally,
including partial progress after cancellation. Previously saved coordinates are
retained; unresolved older matches without stop classifications require a new
search instead of being selected automatically.

## Reference data updates

The workflow in
[`.github/workflows/update-reference-data.yml`](../.github/workflows/update-reference-data.yml)
runs on the 1st of every month (and on demand). It checks the
[Rijden de Treinen open data](https://opendata.rijdendetreinen.nl/public/) for a
newer `stations-YYYY-MM.csv` or `tariff-distances-YYYY-MM.csv`, or for changed
content of the current files. If there is an update, it replaces the file in
`site/data/`, updates the file name in `site/js/app.js`, checks that major
stations and tariff distances still resolve, runs the tests and opens a pull
request. For it to open pull requests, enable *Settings → Actions → General →
Allow GitHub Actions to create and approve pull requests*.
