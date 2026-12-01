# Technical details

## Running locally

ES modules and `fetch` need a web server, so opening `index.html` directly from
disk will not work:

```powershell
npm start            # serves site/ on http://localhost:8000
npm test             # runs the unit tests (Node.js 20+)
npm run update-data  # downloads newer station/tariff-distance files, if any (Node.js 22+)
```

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
