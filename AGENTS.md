# Copilot instructions

## Project commands

- `npm test` runs the Node.js test suite (Node.js 20+).
- Run one test with `node --test --test-name-pattern="test name" tests/dashboard.test.mjs`.
- `npm start` serves `site/` at `http://localhost:8000`.
- `npm run update-data` checks for newer reference data (Node.js 22+).
- To rebuild the vendored TabularJS bundle, run `npm ci`, `npm run vendor:tabularjs`, then `npm test` and `npm audit`.

## Architecture

- This is a static, browser-based dashboard deployed from `site/` to GitHub Pages; there is no application server.
- `site/js/app.js` coordinates file import, local persistence, distance enrichment, analysis, and rendering. Parsing, distance lookup, analytics, subscription comparisons, sharing, and translations are separate modules in `site/js/`.
- Journey files are processed in the browser. The app stores the trip data needed for its views in browser local storage; do not commit personal journey exports or analysis outputs.
- Station and tariff-distance CSVs and NS subscription options are bundled under `site/data/`. The update script and workflow maintain reference data and open a pull request when it changes.

## Repository conventions

- Keep the README focused on what the dashboard does, how to use it, and privacy. Put local setup, parser implementation details, and reference-data procedures in `docs/technical-details.md`.
- Use `npm test` for the same test command CI runs. The Pages workflow tests before deployment. For a single test, use the targeted command above.
- Preserve the explicit permissions required by each workflow. The reference-data workflow needs `contents: write` and `pull-requests: write`; repository settings must allow GitHub Actions to create and approve pull requests. The Pages workflow needs `pages: write` and `id-token: write`.
- Pin every GitHub Actions `uses:` reference to a full commit SHA and include its version comment. Before changing an action, use `gh api` to verify its current release and commit, following `AGENTS.md`.
- The vendored spreadsheet parser is built from the pinned npm package source with a local compatibility patch. When updating it, preserve the patch and regenerate the bundle and license notices using the documented commands.
