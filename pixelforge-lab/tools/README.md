# Tools

Playwright scripts used for the research and QA. Run them from a folder where `playwright@1.49.1` is installed (and `axe-core@4.10.2` for test-a11y).

- capture-references.mjs: `node capture-references.mjs ../research/sites.json ../research/shots` (env CONC=concurrency, OUTJSON=results file)
- capture-concepts.mjs: needs the production site running on :5178; writes prototype/assets-src
- test-flows.mjs: functional checks against the prototype dev server (:5180)
- test-a11y.mjs / test-perf.mjs / capture-review.mjs: run against `npm run preview` (:5181)

## Added in revision 1

- `test-overflow.mjs`: finds text outside the window or its box at six widths, with all expandable states open.
- `test-hero-mobile.mjs`: hero forge, auto-advance, mobile carousel and sticky bar checks.
- `record-demo.mjs`: records the desktop and phone demo videos into `review/video/`.
