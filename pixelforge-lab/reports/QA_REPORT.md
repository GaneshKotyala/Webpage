# QA report: round 4 (visual refinement, routing, interaction and QA)

**Date:** 3 December 2026.

**Scope:** `G:\website\pixelforge-lab\prototype`, a single routed app containing the PixelForge landing page and five concept sites (38 routes).

**Production** (`G:\website\pixelforge-rebuild`): not modified. Nothing was deployed or published.

**Round 3's report** is kept at `_backup/QA_REPORT-round3.md`.

## 0. Latest run: hosting-ready build with the confirmed email (supersedes the totals in section 1)

**Final full, unfiltered run: 4 December 2026, 05:46 UTC (11:16 IST),** on the normal build with your email confirmed (`SITE.email`, `SITE.confirmed = true`). Nothing ran alongside it.

| | Result |
|---|---|
| **Distinct checks** | **159:** 159 PASS, 0 FAIL, 0 BLOCKED |
| **Check runs** | **304:** 304 PASS, 0 FAIL, 0 BLOCKED |
| Desktop | 154 runs: 154 PASS |
| Mobile | 150 runs: 150 PASS |
| Netlify form (`qa/netlify-form.mjs`, Netlify build) | 8 runs: 8 PASS (Netlify's reply simulated) |

**Tests changed for the confirmed email** (they now check more, not less):
- **C-04** was BLOCKED and now PASSES. It checks:
  - the placeholder address is not in the page;
  - every `mailto:` link goes to one address;
  - that address is shown as a link in the contact section and the footer.
- **C-02** covers both states. With a confirmed email, "Open in your email app" must open a `mailto:` to that address, with the business in the subject and the brief in the body, plus the note that it is sent only when the visitor presses send. Without one, the old checks apply: no link, and "Nothing has been sent".
- **RT-LINKS** used to fail any `mailto:` or `tel:` link. It now allows `mailto:` only to the confirmed address read from `content.ts`. Any other address, the placeholder included, and any `tel:` link still fail.

**Screenshots** (`shots/after/`):
- `contact-netlify-form-1440.png` and `-390.png`: the Netlify build, showing "Prefer email? Write to …".
- `contact-email-ready-1440.png`: the normal build after preparing a brief. The sticky nav over the heading comes from the element capture.
- `footer-email-1440.png`: the footer.

### Earlier run: before the email was confirmed

After your review:
- the hero was reverted to the round-3 version;
- the visitor-review fixes were made (see `VISITOR_REVIEW.md`);
- the project was cleaned up and set up for hosting (see `prototype/DEPLOY.md`).

A full, clean, unfiltered run was then made on that build.

| | Result |
|---|---|
| **Distinct checks** | **159:** 158 PASS, 0 FAIL, 1 BLOCKED (C-04: no confirmed contact details at that time) |
| **Check runs** | **304:** 303 PASS, 0 FAIL, 1 BLOCKED |
| Desktop | 154 runs: 153 PASS, 1 BLOCKED |
| Mobile | 150 runs: 150 PASS |
| New check: RT-11 | Search-engine rules: landing follows the build default; concept pages are always `noindex, follow`; the 404 page is `noindex`. `robots.txt`, `og.jpg` and `apple-touch-icon.png` are served |

**Also changed since section 1:**
- The hero tests expect the round-3 rest position (64%).
- Ten unused photographs were moved out of `public/img`.
- `scripts/postbuild.mjs` was run both ways:
  - default: `noindex` and `Disallow: /`;
  - with `SITE_URL` and `INDEX=true`: absolute preview URL, `index, follow` and a sitemap.

  The tested build uses the default (private) settings.

### Netlify Forms (added after you chose "Netlify plus email")

The full run above was repeated after the Netlify form code was added: still 159 checks, 304 runs, 303 PASS, 1 BLOCKED (C-04). That build has no form service, so the form behaves as before ("Prepare my brief"), and the form-posting code is not in it.

The Netlify build (`VITE_FORMS=netlify`, served at http://localhost:5182) was tested with `qa/netlify-form.mjs`. Netlify itself cannot be reached locally, so **its reply to the POST is simulated** with Playwright's `page.route`. These tests check what the page sends and how it reacts, not Netlify's servers.

| Check | Desktop | Mobile | What was checked |
|---|---|---|---|
| NF-01 | PASS | PASS | `/__forms.html` is served with form `brief`, `data-netlify` and all 8 fields |
| NF-02 | PASS | PASS | A valid brief POSTs `form-name=brief` with every field; "Thank you, Asha" is shown; "Send another brief" resets the form |
| NF-03 | PASS | PASS | A server error shows "Not sent yet" as an alert, keeps the brief to copy, and Edit keeps the typed fields |
| NF-04 | PASS | PASS | An empty submit shows field errors and posts nothing; the honeypot field is hidden |

**8 runs, 8 PASS** (`qa/netlify-form-results.json`).

On the Netlify build, the landing checks R01, CT01, K-01, H-07 and MC-01 also pass. C-01 to C-03 fail there **by design**: they click "Prepare my brief", which the Netlify build replaces with "Send my brief", and NF-02 to NF-04 cover that path instead (`qa/tmp/results-netlify-mode.json`).

**Not tested:** a real submission reaching Netlify and the email notification to `ganeshkotyala7@gmail.com`. That needs the deployed site; it is step 4 of the setup in `prototype/DEPLOY.md`.

Sections 1 to 10 below describe the round-4 run before these changes. Their per-area numbers are kept for the record.

## 1. Results (final clean run)

**Run:** `qa/suite.mjs`, Playwright 1.49, Chromium, against the production build (`vite build`, served by `vite preview` at http://localhost:5181). It finished at 2026-12-03 14:20 UTC (19:50 IST). The run was full and unfiltered, after every fix in this round. Nothing ran alongside it.

| | Result |
|---|---|
| **Distinct checks** | **158:** 157 PASS, 0 FAIL, 1 BLOCKED, 0 MISSING |
| **Check runs** | **303:** 302 PASS, 0 FAIL, 1 BLOCKED |
| Desktop (1440×900, mouse) | 153 runs: 152 PASS, 1 BLOCKED |
| Mobile (390×844, touch emulation) | 150 runs: 150 PASS |
| Routes (R01–R38) | 38 routes × 2 profiles. Each has HTTP 200 and its own h1. 0 console errors, 0 failed requests, 0 broken images, 0 horizontal overflow and **0 axe A/AA violations** on all 76 loads |
| Every control (CT01–CT38, DOM crawl) | Desktop found 674 links, 302 buttons, tabs and sliders, 29 fields and 41 WhatsApp actions; mobile 674, 301, 29 and 41. **All pass:** no `href="#"`, empty or `javascript:` links; no button without a handler; no control without an accessible name; every new-tab link uses `noopener`; every WhatsApp action has a demo note |
| Routing (RT-LINKS, RT-01 … RT-10) | All pass. Includes refresh, Back and Forward across all 38 routes (RT-10), deep links, an unknown URL, an unknown product, an unknown project or page, and the old R. Nair address |
| **BLOCKED** | C-04: no confirmed studio email or WhatsApp number in the project configuration |

**By area:**

| Area | Distinct checks | Runs | Pass |
|---|---|---|---|
| Route health | 38 | 76 | 76 |
| Every control (DOM crawl) | 38 | 76 | 76 |
| Routing | 11 | 21 | 21 |
| Landing: hero | 10 | 18 | 18 |
| Landing: nav, services, work, ATELIER feature, FAQ, contact, footer | 26 | 46 | 45 (+1 BLOCKED) |
| ATELIER 09 | 16 | 32 | 32 |
| Solène Table | 5 | 9 | 9 |
| Verdure | 3 | 5 | 5 |
| KRONOS | 6 | 11 | 11 |
| Plinth | 4 | 8 | 8 |
| Keyboard tab-walk (landing) | 1 | 1 | 1 |

**Detail:**
- Every check, with expected and actual results per profile: `INTERACTION_INVENTORY.md`. It also maps the brief's checklist (4.1–4.12) to check IDs.
- Route titles, h1s and redirects: `ROUTE_MAP.md`.

## 2. What was executed

| Tool | What | Output |
|---|---|---|
| `qa/suite.mjs` | All 158 checks above, on both profiles where they apply | `qa/results.json`, `qa/suite-final.log` |
| `qa/report.mjs` | Inventory and route-health tables | `reports/INTERACTION_INVENTORY.md`, `qa/route-health.md` |
| `qa/responsive.mjs` | 15 routes × 7 widths | `qa/resp-r4.json`, `qa/resp-r4.txt` |
| `qa/perf.mjs` (new) | Transfer size, lazy images, LCP, CLS and long tasks on 8 routes × 2 profiles | `qa/perf-r4.json`, `qa/perf-r4.txt` |
| `qa/titles.mjs` (new) | Title, h1 and final path for 38 routes plus 5 error and legacy routes | `qa/titles.txt` |
| `qa/capture-lab.mjs` | Re-captured 14 landing screenshots and checked that none of the 11 blocked images is visible | Result `[]` (none visible) |
| `qa/img-usage.mjs` (new) | Every photograph's references in the source | `qa/img-usage.json` |
| `qa/shoot.mjs`, `fullshot.mjs`, `sections.mjs` | Before and after screenshots | `reports/shots/before`, `reports/shots/after` |
| `npm run build` | TypeScript strict and a production build | Passes |

## 3. Browser and device coverage

| Engine | Status |
|---|---|
| Chromium (Playwright 1.49, build 1148) | **Tested.** Every check, on a desktop profile (1440×900, mouse) and a mobile profile (390×844, touch, device scale 2). |
| Firefox | **Not tested: BLOCKED.** The Playwright Firefox build is not installed here (`playwright.firefox.executablePath()` does not exist). Installing it is a download, which needs your approval: `npx playwright install firefox webkit` in `qa/`. |
| Safari (WebKit) | **Not tested: BLOCKED**, for the same reason. Playwright's WebKit is also not real Safari: it approximates Safari's engine, not iOS Safari on a device. |
| Real phones and tablets | **Not tested.** The mobile profile is Chromium emulation (viewport, touch events, device scale), **not a real device**. It does not reproduce iOS Safari's address-bar resizing, real touch latency or the share sheet WhatsApp opens. |

## 4. Responsive (seven widths)

`qa/responsive.mjs` covered 15 routes at 360, 390, 430, 768, 1024, 1280 and 1440 px (105 page loads, Chromium). The 15 routes are the landing page, each concept's home and inner pages, product pages including an illustrated model, a Plinth project and the 404 page. Output is in `qa/resp-r4.json` and `qa/resp-r4.txt`.

| Measure | Result |
|---|---|
| Horizontal overflow | 0 px on all 105 loads |
| Text under 11 px | 0 |
| Text outside the window | 0 |
| Targets under 24 px | 3 per width, on `/` only, and all are false positives. (1) The skip link is a 1×1 visually hidden element until it is focused. (2) The project-type checkboxes are visually hidden inside 34 px-tall pill labels, and the label is the target. (3) The reply-method radios are 16 px inside 44 px-tall labels. Verified with `qa/tmp/inputs.mjs`. |

The hero was reviewed visually at all seven widths: `reports/shots/after/hero-*.png`.

## 5. Accessibility

- **axe-core 4.10** (WCAG 2.0, 2.1 and 2.2 A/AA tags) runs on all 38 routes on both profiles, in checks R01–R38.
- **The final run's axe result is in the R rows of section 1.**
- **Fixed this round:**
  - The hero service-strip numbers were 4.09:1 (`text-paper/45` at 11 px). They are now `text-paper/60`.
  - The first version of the demo note used 75% opacity and failed contrast on ATELIER pages. The opacity was removed and the notes inherit a passing text colour.
- **Keyboard:**
  - K-01 tabs through every focusable control on the landing page (desktop only) and checks that focus is visible. The concept sites have no full tab-walk; their keyboard coverage is the tab, menu, dialog and slider checks.
  - H-02 covers the forge seam as a slider (arrow keys, Home, End).
  - The tab, menu and dialog checks cover arrow keys and Escape.
- **Reduced motion:**
  - H-10 checks that the seam shows at rest (62%) at once, with no sweep and no auto-advance.
  - The Process reveal and the headline width animation are skipped under reduced motion (code: `initial={reduced ? false : …}`). Only H-10 tests this automatically.
- **Not done:** no screen-reader session with a person. Automated tools find only part of WCAG issues.

## 6. Performance

Measured with `qa/perf.mjs` on Chromium against the local `vite preview`, with **no network or CPU throttling**. Output is in `qa/perf-r4.json`. Byte figures are decoded sizes as the page received them.

**Build (from `vite build`):**
- Initial JavaScript for the landing page: `index` 80.8 kB, `motion` 127.8 kB and `react` 165.2 kB, which is **373.8 kB raw and 121.3 kB gzip**.
- Each concept is a separate lazy chunk: ATELIER 13.9 kB, KRONOS 7.4 kB, Solène 6.7 kB, Plinth 6.0 kB and Verdure 5.9 kB (all gzip).
- CSS is 17.0 kB gzip.

| Route | Profile | Images on load | Images on scroll | Lazy images | LCP | CLS | Long tasks |
|---|---|---|---|---|---|---|---|
| `/` | desktop | 203 KB | +190 KB | 11 of 14 | 2.09 s | 0.009 | 802 ms |
| `/` | mobile | 360 KB | +31 KB | 10 of 12 | 1.74 s | 0.012 | 394 ms |
| ATELIER home | desktop / mobile | 478 / 265 KB | +262 / +87 KB | 16 of 17 | 0.41 / 0.27 s | 0.000 / 0 | 215 / 101 ms |
| ATELIER product | desktop / mobile | 296 / 105 KB | 0 | 4 of 6 | 0.26 / 0.23 s | 0.009 / 0 | 77 / 72 ms |
| Solène home | desktop / mobile | 682 / 309 KB | 0 | 8 of 9 | 0.31 / 0.38 s | 0.019 / 0 | 221 / 232 ms |
| Verdure home | desktop / mobile | 248 / 155 KB | 0 | 5 of 6 | 0.31 / 0.39 s | 0.005 / 0 | 87 / 121 ms |
| KRONOS home | desktop / mobile | 182 / 64 KB | 0 | 3 of 4 | 1.98 / 1.92 s | 0.003 / 0 | 127 / 123 ms |
| KRONOS Monolith (illustration) | desktop / mobile | 12 / 12 KB | 0 | 2 of 2 | 0.33 / 0.26 s | 0.001 / 0 | 119 / 95 ms |
| Plinth home | desktop / mobile | 91 / 88 KB | 0 | 7 of 8 | 0.26 / 0.28 s | 0 / 0 | 79 / 110 ms |

**Reading the table:**
- **CLS** is at or below 0.02 everywhere, well under the 0.1 "good" threshold.
- **LCP** is under 0.5 s everywhere except `/` and the KRONOS home, at about 2 s. On both, the largest element fades or animates in (the hero stage, and the KRONOS hero image with its 1.6 s scale-in), and LCP is recorded when that animation ends. This is unthrottled, so a real mid-range phone on 4G will be slower. **These two routes should be checked with Lighthouse on a throttled profile before production.** That was not run here.
- **Long tasks on `/` desktop (802 ms in total)** come mostly from the forge seam's three canvases being pixelated on load, plus the initial render. This is the clearest performance cost on the page. Options: draw the bands on an idle callback, or pre-render the pixelated layers at build time. **Not changed this round.**
- **Measurement anomaly:** the Solène desktop row recorded 829 KB of JavaScript, against 394 KB on mobile for the same chunks. The script sums response bodies, and this looks like a double count. It is not explained, so it is left out of the table and not reported as a result.
- **Re-renders and animation, from code review (not measured):**
  - The seam position is a Framer Motion value. The band clips and labels use `useTransform`, and the "NN% forged" readout is written through a ref.
  - Dragging therefore does not re-render React components on each frame.
  - Animations use `transform`, `opacity` and `clip-path`.
- **3D:** none. There is no WebGL or 3D library in the project.
- **Unused images:** 10 held photographs (2.2 MB of renditions) ship in `public/img` but are never requested. See `IMAGE_AUDIT.md`.

## 7. Demo honesty (concept sites)

| Concept | What a visitor can do | What the page now says |
|---|---|---|
| ATELIER 09 | Bag "Order via WhatsApp", product "Order this piece on WhatsApp", "Request a fitting", footer "Book an appointment" | "Concept demo. This opens WhatsApp with the message written out and you choose who to send it to. No order is placed and nothing is charged." (For bookings: "No appointment is booked.") Stock line: "Concept shop: stock is not live". Bag total: "this concept shows no prices". |
| Solène Table | Table request, private-dining enquiry | "It is a request, not a reservation." Demo note: "No table is reserved." |
| Verdure | Four-step booking | "It is a request, not a confirmed appointment." Demo note: "No appointment is booked." |
| KRONOS | Availability enquiry (home), "Ask about availability" (product; was "Check availability") | "Stock is not checked live on this concept site." Demo note: "No real business receives it." |
| Plinth | Commission enquiry | Demo note: "No real business receives it." |

- **Enforcement:** every page's crawl check (CT01–CT38) fails if any `wa.me` link lacks a demo note nearby.
- **Flow checks:** AT-06, ST-02, VD-02, KR-04 and PL-04 also assert that the note is visible after each flow.
- **Disclosure bar:** each concept keeps its top bar ("… is a concept site: a fictional brand designed by PixelForge").

## 8. Changed files this round (all inside `pixelforge-lab`)

**Landing:**
- `src/components/Hero.tsx`, `ForgeSeam.tsx`, `Nav.tsx`, `Why.tsx`, `Process.tsx`, `Services.tsx` and `Footer.tsx`.

**Concepts:**
- `src/concepts/components/DemoNote.tsx` (new).
- `demos/atelier/Atelier.tsx`, `AtHome.tsx`, `AtProduct.tsx` and `data.ts`.
- `demos/kronos/Kronos.tsx`.
- `demos/solene/Solene.tsx`, `demos/verdure/Verdure.tsx` and `demos/nair/Nair.tsx`.
- `src/concepts/data/image-meta.json`.

**Assets:**
- Deleted `public/img/kr-monitors-*`, `kr-bookshelf-*` and `kr-phones-dark-*`.
- Re-captured `assets-src/*.png` and regenerated `public/shots/*.webp`.

**Docs:**
- `README.md` and `CREDITS.md`.

**QA:**
- `suite.mjs`: CT01–CT38, KR-06, RT-10, the hero readout, demo-note assertions, and the H-04/H-10 fixes. Filtered runs now merge into the results instead of replacing them.
- `report.mjs`, `capture-lab.mjs` (blocks 11 images), and the new `perf.mjs`, `titles.mjs` and `img-usage.mjs`.

**Reports:**
- `VISUAL_REFINEMENT_REPORT.md` (new), `ROUTE_MAP.md`, `INTERACTION_INVENTORY.md`, `IMAGE_AUDIT.md`, `CREDITS.md` and this file.

**Production:** `G:\website\pixelforge-rebuild` was **not modified**. No file there is newer than this round's backup, taken at 18:16. Nothing was deployed or published.

## 9. Problems found during this round's testing

| Problem | Cause | Fix |
|---|---|---|
| Contrast failures on ATELIER routes (R02, R08–R21) | The first demo-note style used 75% opacity | Opacity removed. All routes re-tested |
| Contrast failure on `/` (R01, 5 nodes) | Hero service-strip numbers at 4.09:1 | `text-paper/45` to `text-paper/60` |
| H-04 "not pressed" (desktop) | **Test bug.** The new Replay button's label ("Replay the forge for KRONOS") also matched the chip locator | The test now targets `button[aria-pressed]` and also checks that the Replay label follows the selection |
| H-10 expected 64% | **Test bug.** The rest position changed to 62% this round | Expectation updated |
| KR-03 relied on KR-1's second photo | That photo was removed for its brand mark | The image selector is now tested on KR-1 Studio, which has two photographs |
| Same photo twice on the ATELIER home page | `a9-bw-coat` was both the Women tile and the fitting image | The fitting image is now `a9-white-suit` |
| Two suite runs overlapped once | My first stop command did not stop the earlier run, so both wrote `suite-final.log` | The interleaved run was discarded. The numbers in section 1 come only from the final, clean run |

## 10. BLOCKED and not done

1. **Studio contact details: resolved after this round** (see section 0). The email is confirmed and C-04 passes. No WhatsApp number was given, so none is shown.
2. **New photography: BLOCKED.** Downloads need your approval for each file. The per-brand plan is in `IMAGE_AUDIT.md` section 4.
3. **Firefox and WebKit: BLOCKED.** They are not installed, and installing needs a download.
4. **Real devices:** not tested. Only emulation was run.
5. **Hosting fallback on Netlify or Vercel:** not tested, because that needs a deploy. `vite preview`'s fallback was tested.
6. **Lighthouse or throttled performance:** not run.
7. **Screen-reader session:** not run.
8. **Landing sections not redesigned:** Studio, Work, ATELIER feature, FAQ and Contact were reviewed but not changed (see `VISUAL_REFINEMENT_REPORT.md`).
9. **Your decision still pending:** the Netlify question and the GitHub push of the lab. The production Plinth rename from an earlier round can be reverted from `G:\website\_backup\pixelforge-rebuild-baseline-2026-12-03\`.

## Appendix: route health (final run)

Generated into `qa/route-health.md`. Each cell lists HTTP status, console errors, failed requests, broken images, horizontal overflow and axe A/AA violations.

| Route | Desktop | Mobile |
|---|---|---|
| `/` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/all` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/women` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/men` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/objects` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/story` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/ivory-soft-suit` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/sand-fluid-trench` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/camel-wrap-coat` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/shore-cocoon-coat` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/sculpted-suit-sand` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/bone-tailored-jacket` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/oversized-linen-shirt` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/charcoal-drop-overcoat` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/camel-lapel-coat` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/graphite-walking-coat` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/cream-rib-knit` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/saddle-market-tote` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/graphite-satchel` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/atelier-09/product/winter-knit-edit` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/solene-table` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/solene-table/menu` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/verdure` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/verdure/book` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/kronos` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/kronos/kr-1` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/kronos/kr-1-studio` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/kronos/monolith` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/kronos/b-5` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/kronos/m-8` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/plinth` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/plinth/project/stair-house` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/plinth/project/light-slot-chapel` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/plinth/project/ceramicist-studio` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/plinth/project/coastal-pavilion` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/plinth/project/hill-terraces` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
| `/concepts/plinth/project/gallery-extension` | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 | 200 · err 0 · failed 0 · broken 0 · ovx 0 · axe 0 |
