# Route map

Three parts. **Before** is what existed at the start of round 2, discovered from the source code. **After** is the route table the prototype implements. **Round 4** lists all 38 routes as verified on the current build. Test results are in `QA_REPORT.md`.

## Before (discovered from source, 3 December 2026)

**Lab prototype (`pixelforge-lab/prototype`)**
- A single page with no router; hash sections only.
- Sections: `#top`, `#studio`, `#services`, `#work`, `#atelier`, `#process`, `#why`, `#faq`, `#contact`.
- There were no concept routes. The work panels opened a screenshot viewer dialog, not the concept sites.

**Concept sites** exist only in the production project (`pixelforge-rebuild/src/App.tsx` and each `src/demos/*`). Read-only here:

| Route | Page | Source |
|---|---|---|
| `/` | Production homepage (old design) | `pages/Home.tsx` |
| `/concepts/atelier-09` | ATELIER 09 home | `demos/atelier/Atelier.tsx` → `AtHome` |
| `/concepts/atelier-09/all` | All pieces | `AtCollection dept="all"` |
| `/concepts/atelier-09/women` | Women collection | `AtCollection` |
| `/concepts/atelier-09/men` | Men collection | `AtCollection` |
| `/concepts/atelier-09/objects` | Objects collection | `AtCollection` |
| `/concepts/atelier-09/story` | Brand story ("The House") | `AtStory` |
| `/concepts/atelier-09/product/:slug` | Product page; 15 slugs in `data.ts` | `AtProduct` |
| `/concepts/atelier-09/*` | ATELIER 404 | `NotFound` |
| `/concepts/solene-table` | Restaurant home; anchors `#kitchen`, `#reserve`, `#private`, `#visit` | `Solene.tsx` |
| `/concepts/solene-table/menu` | Full menu (printable) | `FullMenu` |
| `/concepts/verdure` | Salon home; anchors `#treatments`, `#space`, `#visit` | `Verdure.tsx` |
| `/concepts/verdure/book` | Four-step booking flow | `Book` |
| `/concepts/kronos` | Electronics home; anchors `#range`, `#compare`, `#stores` | `Kronos.tsx` |
| `/concepts/kronos/:id` | Product page; ids `kr-1`, `kr-1-studio`, `monolith`, `b-5`, `m-8` | `ProductRoute` |
| `/concepts/plinth` | Architecture home (renamed from R. Nair Architects last round); anchors `#work`, `#practice`, `#contact` | `Nair.tsx` |
| `/concepts/plinth/project/:slug` | Project page; 6 slugs | `ProjectPage` |
| `/concepts/r-nair/*` | Redirects to `/concepts/plinth` | `App.tsx` |
| `*` | 404 | `NotFound` |

**Findings**
- **Wrong back-link targets.** The concept bar links to `/#showcase` and `/#enquiry`. Those are production homepage ids; the lab landing uses `#work` and `#contact`.
- **No combined app.** The landing page and the concepts had to be one app so that "View project" can open a real concept.
- **Mobile navigation gaps:**
  - Verdure hides Treatments, The Space and Visit on phones.
  - KRONOS hides Range and Compare on phones.
- **No "Home" link in ATELIER 09.** The logo goes home, but there is no visible Home item.

## After (implemented in this round)

All routes are served by one React Router app in `pixelforge-lab/prototype`.

| Route | Page | Entry points | Exits / navigation |
|---|---|---|---|
| `/` | PixelForge landing | Direct; every concept's bar and footer; 404 page | Section hashes `/#services`, `/#work`, `/#process`, `/#faq`, `/#contact`; each work item opens its concept |
| `/#services` and the other section hashes | Landing section | Nav, footer, mobile menu, from any route | Same page |
| `/concepts/atelier-09` | ATELIER 09 home | Landing Work and hero | Collections, story, product pages, bag, back to PixelForge |
| `/concepts/atelier-09/all`, `/women`, `/men`, `/objects` | Collections | Store nav, home tiles, footer, empty bag | Product pages; filters and sort stay on the page |
| `/concepts/atelier-09/story` | Brand story | Store nav, home | Products, all pieces |
| `/concepts/atelier-09/product/:slug` (14: `ivory-soft-suit` replaces `travertine-wool-coat`, and `studio-tote-taupe` is removed; see IMAGE_AUDIT.md) | Product detail | Product cards, bag lines, story | Back to its own collection; bag drawer; related pieces |
| `/concepts/solene-table` | Restaurant home | Landing | `/menu`; `#reserve` form; Google Maps (external, new tab) |
| `/concepts/solene-table/menu` | Full menu | Restaurant nav and home | `#reserve` on the home page |
| `/concepts/verdure` | Salon home | Landing | `/book`; `#treatments`, `#space`, `#visit` |
| `/concepts/verdure/book` | Booking flow | Salon nav and treatment list | Back to the salon; WhatsApp (external) |
| `/concepts/kronos` | Electronics home | Landing | `/:id`; comparison dialog; `#stores` enquiry |
| `/concepts/kronos/:id` (5) | Product detail | Range cards | Back to the range; availability enquiry |
| `/concepts/plinth` | Architecture home | Landing | `/project/:slug`; `#contact` |
| `/concepts/plinth/project/:slug` (6) | Project | Index rows, featured project | Previous and next project; index |
| `/concepts/r-nair/*` | Redirect to `/concepts/plinth` | Old links | — |
| `*` (including unknown concept sub-paths) | 404 with links home and to the work | Unknown URLs | `/`, `/#work` |

Deep links and refresh:
- `vite preview` and `vite dev` serve `index.html` for every path.
- `public/_redirects` (Netlify) and `vercel.json` do the same when deployed.

## Round 4: all 38 routes, checked against the production build

Collected with `qa/titles.mjs` against `vite preview` (http://localhost:5181) on 3 December 2026. Each route was loaded directly, by its URL. The columns are the HTTP status, the document title, the first h1, and the path after any redirect.

| # | Route | HTTP | Title | h1 | Final path |
|---|---|---|---|---|---|
| 1 | `/` | 200 | PixelForge — Websites that work for a living | Websites that work for a living. | `/` |
| 2 | `/concepts/atelier-09` | 200 | ATELIER 09 — Quiet tailoring, made to last | The Quiet Season | `/concepts/atelier-09` |
| 3 | `/concepts/atelier-09/all` | 200 | All pieces — ATELIER 09 | All pieces | `/concepts/atelier-09/all` |
| 4 | `/concepts/atelier-09/women` | 200 | Women — ATELIER 09 | Women | `/concepts/atelier-09/women` |
| 5 | `/concepts/atelier-09/men` | 200 | Men — ATELIER 09 | Men | `/concepts/atelier-09/men` |
| 6 | `/concepts/atelier-09/objects` | 200 | Objects — ATELIER 09 | Objects | `/concepts/atelier-09/objects` |
| 7 | `/concepts/atelier-09/story` | 200 | The House — ATELIER 09 | A wardrobe built slowly. | `/concepts/atelier-09/story` |
| 8 | `/concepts/atelier-09/product/ivory-soft-suit` | 200 | Ivory Soft Suit — ATELIER 09 | Ivory Soft Suit | `/concepts/atelier-09/product/ivory-soft-suit` |
| 9 | `/concepts/atelier-09/product/sand-fluid-trench` | 200 | Sand Fluid Trench — ATELIER 09 | Sand Fluid Trench | `/concepts/atelier-09/product/sand-fluid-trench` |
| 10 | `/concepts/atelier-09/product/camel-wrap-coat` | 200 | Camel Wrap Coat — ATELIER 09 | Camel Wrap Coat | `/concepts/atelier-09/product/camel-wrap-coat` |
| 11 | `/concepts/atelier-09/product/shore-cocoon-coat` | 200 | Shore Cocoon Coat — ATELIER 09 | Shore Cocoon Coat | `/concepts/atelier-09/product/shore-cocoon-coat` |
| 12 | `/concepts/atelier-09/product/sculpted-suit-sand` | 200 | Sculpted Suit — ATELIER 09 | Sculpted Suit | `/concepts/atelier-09/product/sculpted-suit-sand` |
| 13 | `/concepts/atelier-09/product/bone-tailored-jacket` | 200 | Bone Tailored Jacket — ATELIER 09 | Bone Tailored Jacket | `/concepts/atelier-09/product/bone-tailored-jacket` |
| 14 | `/concepts/atelier-09/product/oversized-linen-shirt` | 200 | Oversized Linen Shirt — ATELIER 09 | Oversized Linen Shirt | `/concepts/atelier-09/product/oversized-linen-shirt` |
| 15 | `/concepts/atelier-09/product/charcoal-drop-overcoat` | 200 | Charcoal Drop Overcoat — ATELIER 09 | Charcoal Drop Overcoat | `/concepts/atelier-09/product/charcoal-drop-overcoat` |
| 16 | `/concepts/atelier-09/product/camel-lapel-coat` | 200 | Camel Lapel Coat — ATELIER 09 | Camel Lapel Coat | `/concepts/atelier-09/product/camel-lapel-coat` |
| 17 | `/concepts/atelier-09/product/graphite-walking-coat` | 200 | Graphite Walking Coat — ATELIER 09 | Graphite Walking Coat | `/concepts/atelier-09/product/graphite-walking-coat` |
| 18 | `/concepts/atelier-09/product/cream-rib-knit` | 200 | Cream Rib Knit Tee — ATELIER 09 | Cream Rib Knit Tee | `/concepts/atelier-09/product/cream-rib-knit` |
| 19 | `/concepts/atelier-09/product/saddle-market-tote` | 200 | Saddle Market Tote — ATELIER 09 | Saddle Market Tote | `/concepts/atelier-09/product/saddle-market-tote` |
| 20 | `/concepts/atelier-09/product/graphite-satchel` | 200 | Graphite Satchel — ATELIER 09 | Graphite Satchel | `/concepts/atelier-09/product/graphite-satchel` |
| 21 | `/concepts/atelier-09/product/winter-knit-edit` | 200 | Winter Knit Edit — ATELIER 09 | Winter Knit Edit | `/concepts/atelier-09/product/winter-knit-edit` |
| 22 | `/concepts/solene-table` | 200 | Solène Table — Seasonal plates, slow evenings | Seasonal plates, slow evenings. | `/concepts/solene-table` |
| 23 | `/concepts/solene-table/menu` | 200 | Menu — Solène Table | The Menu | `/concepts/solene-table/menu` |
| 24 | `/concepts/verdure` | 200 | Verdure — Hair, grooming and calm | Hair, grooming and calm. | `/concepts/verdure` |
| 25 | `/concepts/verdure/book` | 200 | Book — Verdure | Book an appointment | `/concepts/verdure/book` |
| 26 | `/concepts/kronos` | 200 | KRONOS — Engineered listening | Engineered listening. | `/concepts/kronos` |
| 27 | `/concepts/kronos/kr-1` | 200 | KR-1 — KRONOS | KR-1 | `/concepts/kronos/kr-1` |
| 28 | `/concepts/kronos/kr-1-studio` | 200 | KR-1 Studio — KRONOS | KR-1 Studio | `/concepts/kronos/kr-1-studio` |
| 29 | `/concepts/kronos/monolith` | 200 | Monolith — KRONOS | Monolith | `/concepts/kronos/monolith` |
| 30 | `/concepts/kronos/b-5` | 200 | B-5 — KRONOS | B-5 | `/concepts/kronos/b-5` |
| 31 | `/concepts/kronos/m-8` | 200 | M-8 — KRONOS | M-8 | `/concepts/kronos/m-8` |
| 32 | `/concepts/plinth` | 200 | Plinth Architects — Buildings of light and restraint | Buildings of light and restraint. | `/concepts/plinth` |
| 33 | `/concepts/plinth/project/stair-house` | 200 | Stair House — Plinth Architects | Stair House | `/concepts/plinth/project/stair-house` |
| 34 | `/concepts/plinth/project/light-slot-chapel` | 200 | Light Slot Chapel — Plinth Architects | Light Slot Chapel | `/concepts/plinth/project/light-slot-chapel` |
| 35 | `/concepts/plinth/project/ceramicist-studio` | 200 | Studio for a Ceramicist — Plinth Architects | Studio for a Ceramicist | `/concepts/plinth/project/ceramicist-studio` |
| 36 | `/concepts/plinth/project/coastal-pavilion` | 200 | Coastal Pavilion — Plinth Architects | Coastal Pavilion | `/concepts/plinth/project/coastal-pavilion` |
| 37 | `/concepts/plinth/project/hill-terraces` | 200 | Hill Terraces — Plinth Architects | Hill Terraces | `/concepts/plinth/project/hill-terraces` |
| 38 | `/concepts/plinth/project/gallery-extension` | 200 | Gallery Extension — Plinth Architects | Gallery Extension | `/concepts/plinth/project/gallery-extension` |

**Error and legacy routes:**

| Route | HTTP | Title | h1 | Final path |
|---|---|---|---|---|
| `/nope` | 200 | Page not found — PixelForge | This page was never forged. | `/nope` |
| `/concepts/atelier-09/product/nope` | 200 | Piece not found — ATELIER 09 | This piece is no longer available. | `/concepts/atelier-09/product/nope` |
| `/concepts/kronos/nope` | 200 | Not found — KRONOS | This page was never forged. | `/concepts/kronos/nope` |
| `/concepts/plinth/project/nope` | 200 | Not found — Plinth Architects | This page was never forged. | `/concepts/plinth/project/nope` |
| `/concepts/r-nair/project/stair-house` | 200 | Stair House — Plinth Architects | Stair House | `/concepts/plinth/project/stair-house` |

**Notes:**
- **Not-found status.** Not-found pages render with their own title and h1, but the static host answers HTTP 200: an SPA fallback cannot set a 404 status. The pages set `noindex`. A real 404 status would need server-side rendering or a host rule per unknown path. This is noted as a limitation, not a failure.
- **Old R. Nair addresses.** `/concepts/r-nair/*` redirects on the client to the same path under `/concepts/plinth`, and the address bar is updated (last row above).
- **Hosting fallback.** `public/_redirects` (`/* /index.html 200`, for Netlify) and `vercel.json` (a rewrite that excludes `assets/`, `img/`, `shots/` and `favicon.svg`) are in place. Only `vite preview`'s equivalent fallback was tested. **Netlify and Vercel were not tested**, because that would mean deploying, which is out of scope.
- **Per-route checks.** Direct load, refresh, a new tab (a fresh browser context), Back/Forward, links, mobile, images and axe are covered by the suite. See `QA_REPORT.md`, checks R01–R38, RT-01 to RT-09 and CT01–CT38.
