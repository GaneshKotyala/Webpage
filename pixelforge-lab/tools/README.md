# Tools

Playwright scripts used for the research and QA. Run them from a folder where `playwright@1.49.1` is installed (and `axe-core@4.10.2` for test-a11y).

- capture-references.mjs: `node capture-references.mjs ../research/sites.json ../research/shots` (env CONC=concurrency, OUTJSON=results file)
- capture-concepts.mjs: needs the production site running on :5178; writes prototype/assets-src
- test-flows.mjs: functional checks against the prototype dev server (:5180)
- test-a11y.mjs / test-perf.mjs / capture-review.mjs: run against `npm run preview` (:5181)
