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
