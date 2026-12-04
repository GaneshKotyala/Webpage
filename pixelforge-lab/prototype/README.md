# PixelForge lab: landing page and concept sites

A standalone, routed prototype of "The Forge" landing page together with the five concept sites, for review.
- It has its own `package.json`, dependencies, styles and assets.
- The production site in `../../pixelforge-rebuild` is only read from, never written to.
- `noindex` is set.
- Backups: the single-page version is in `../_backup/prototype-v2-2026-12-03/`, and the state before round 4 is in `../_backup/prototype-v3-2026-12-03/`.

## Deploy

See `DEPLOY.md`: host settings, environment variables (`SITE_URL`, `INDEX`), a host comparison, and the checklist before going live. Nothing has been deployed.

## Run it

```bash
cd pixelforge-lab/prototype
npm install
npm run dev        # http://localhost:5180
npm run build      # type-check + production build to dist/
npm run preview    # serve the build on http://localhost:5181
```

The app uses client-side routing with `base: '/'`, so it must be served from the root of a host:
- `vite dev` and `vite preview` fall back to `index.html` for every path.
- For deployment, `public/_redirects` (Netlify) and `vercel.json` (Vercel) do the same, so deep links and refreshes work.

## Routes

Full table: `../reports/ROUTE_MAP.md`.

| Route | Page |
|---|---|
| `/` | PixelForge landing (sections `#services`, `#work`, `#atelier`, `#process`, `#why`, `#faq`, `#contact`) |
| `/concepts/atelier-09` (+ `/all`, `/women`, `/men`, `/objects`, `/story`, `/product/:slug`) | ATELIER 09 storefront |
| `/concepts/solene-table` (+ `/menu`) | Solène Table restaurant |
| `/concepts/verdure` (+ `/book`) | Verdure salon |
| `/concepts/kronos` (+ `/:id`) | KRONOS electronics |
| `/concepts/plinth` (+ `/project/:slug`) | Plinth Architects |
| `/concepts/r-nair/*` | Redirects to the same page under `/concepts/plinth` |
| anything else | 404 with links back |

## Round 4 (visual refinement, routing, interaction and QA)

**Visual refinement.** Details and before/after screenshots are in `../reports/VISUAL_REFINEMENT_REPORT.md`.
- **Hero.** A redesign was tried and then reverted at your request. The hero is the round-3 version; the alternative is in `../_backup/hero-round4-alternative/`.
- **Process.** The boxed cards are now an open timeline. The pixel meter and You/We split are kept.
- **Why.** Each number now sits beside its title, with the explanation in the remaining columns.
- Services, Process and Why headings now share one scale and one left edge.

**Images** (details in `../reports/IMAGE_AUDIT.md`):
- Three KRONOS photographs showed real manufacturers' logos. They are deleted, and the Monolith and B-5 are now original SVG illustrations that follow the selected finish.
- A Plinth project no longer reuses another project's photograph.
- ATELIER fit notes no longer state model measurements.

**Demo honesty.** Every WhatsApp action on a concept site has a "Concept demo" note (`src/concepts/components/DemoNote.tsx`). It says that nothing is ordered, reserved, booked or received. Stock and availability are never described as live.

**QA:**
- `suite.mjs` now crawls every control on all 38 routes, checking for dead links, buttons without handlers, missing names, `noopener` and demo notes.
- New checks: the illustrated models (KR-06) and the hero readout.
- `perf.mjs` samples bytes, CLS and LCP.

## Typography

Every family is self-hosted through Fontsource and licensed under SIL OFL 1.1, which allows commercial use. Each concept's fonts load only with that concept's code.

| Role (landing) | Family | Weight | Size / line height / tracking |
|---|---|---|---|
| Hero headline | Archivo, width axis 112 ("Websites" animates from 62); "that work" at width 100 | 780 | phone `clamp(44px, 18cqw, 92px)`, tablet `min(104px, 15cqw)`, desktop `min(124px, 18.9cqw)`; 0.92; -0.045em |
| Hero accent ("for a living.") | Newsreader italic, colour ember #FF4F1A | 330 | headline size, -0.035em |
| Section headings (h2) | Archivo, width 112 | 780 (`.display`) | `clamp(44px, 7vw, 112px)` for Services, Process and Why, 0.86, -0.045em. Contact (largest), Work, FAQ (quietest) and the ATELIER title differ on purpose; see the report |
| Stage and row titles (h3) | Archivo, width 118 | 720 | `clamp(40px, 4vw, 60px)`, 0.92, -0.045em |
| Body | Archivo, width 100 | 400 | 16px, 1.55 |
| Labels, numbers, captions | JetBrains Mono, uppercase | 400 | 11px, 1.5, +0.08em (the minimum text size anywhere) |
| Buttons | Archivo | 500 | 15px, 52px tall |

| Concept | Display | Text |
|---|---|---|
| ATELIER 09 | Bodoni Moda | Jost |
| Solène Table | Fraunces | DM Sans |
| Verdure | Cormorant | Manrope |
| KRONOS | Space Grotesk | JetBrains Mono |
| Plinth | Archivo | Archivo |

## What changed in round 3

- **Hero.** A draggable "forge seam": raw pixels on one side and the finished page on the other.
  - It works by mouse (drag or hover), touch (sideways drag; a vertical swipe still scrolls) and keyboard (a slider: arrow keys, Home, End).
  - A Replay control re-runs the forge.
  - Phones get their own composition: the phone frame is the stage, with the concept list beside it.
- **Concept sites live in this app** (`src/concepts/`), so "Open the … site" opens the real, working concept. Their fonts are self-hosted.
- **Images.** The eight watermark-cropped images are gone, replaced with licensed photographs. The soft, CSS-zoomed "detail" crops were removed.
- **Interaction gaps closed:**
  - ATELIER 09: Home link, Clear filters, gallery previous/next, Continue shopping, total in the order.
  - Solène and Verdure: arrow-key tabs.
  - Verdure and KRONOS: phone menus.
  - Plinth: previous project, and thumbnails on touch.
  - Every "Start a project" lands in the form with the cursor in the first field.
- **Type and targets.** Nothing smaller than 11 px; interactive targets of at least 24 px, and 44 px for primary controls.
- **Honest contact.** The studio email is confirmed (`SITE.confirmed` is `true`); no WhatsApp number is set.
  - On Netlify the form sends the brief; elsewhere "Open in your email app" opens the visitor's own app with the brief filled in, and says it is sent only when they press send.
  - The email is shown beside the form and in the footer.
  - If `SITE.confirmed` is set back to `false`, no address or link is shown and the form only prepares a brief to copy.

## Configuration

`src/data/content.ts`:
- `SITE.email`: the studio email, supplied by the owner.
- `SITE.whatsappNumber`: digits with country code.
- `SITE.confirmed`: set to `true` only when the details are real. The email then shows beside the form and in the footer.
- All landing copy is in the same file.

Build environment:
- `VITE_FORMS=netlify`: the enquiry form posts to Netlify Forms (`netlify.toml` sets it). Without it, the form prepares a brief to copy.
- `SITE_URL`, `INDEX`: see `DEPLOY.md`.

## Structure

```
src/
  App.tsx            routes (lazy-loaded concepts), ScrollManager
  pages/             Landing, NotFound
  components/        landing sections: Nav, Hero, ForgeSeam, Studio, Services, Work, Atelier, Process, Why, Faq, Contact, Footer, MobileCta
  concepts/          the five concept sites (copied from production, then adapted), with their own lib/, components/ (ConceptBar, MobileMenu) and data/
  lib/               routes.ts, ScrollManager.tsx, shot.tsx, motion.ts, useMedia.ts, fit.ts
public/
  img/               concept photographs (licensed; see CREDITS.md)
  shots/             screenshots of the concept sites for the landing page
scripts/images.mjs   assets-src/*.png -> public/shots/*.webp
```

QA scripts live in `../qa`:
- `suite.mjs`: Playwright interaction and route suite.
- `responsive.mjs`: seven widths.
- `crawl.mjs`: control inventory (the suite's CT checks are the enforced version).
- `perf.mjs`: transfer size, lazy images, CLS and LCP per route.
- `img-usage.mjs`: where each photograph is referenced.
- `capture-lab.mjs`: screenshots for the landing page.

Results are in `../reports/`.
