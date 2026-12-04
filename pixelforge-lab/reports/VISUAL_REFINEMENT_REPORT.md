# Visual refinement report (round 4)

**Date:** 3 December 2026.
**Scope:** the lab only (`pixelforge-lab/prototype`). Production (`pixelforge-rebuild`) was not changed, and nothing was deployed or published.

**Backup:** the state before this round is in `_backup/prototype-v3-2026-12-03/`.

**Screenshots:**
- Before: `shots/before/`. Captured from the round-3 build at the start of this round.
- After: `shots/after/`. Captured from the round-4 production build (`vite preview`, Chromium) with reduced motion, so each frame shows the settled state.
- Each pair uses the same script, widths and window heights.

## 1. Hero

**Decision (after review): the hero is back to its round-3 version.** The round-4 redesign was built, tested and shown to you, and you preferred the earlier one. `Hero.tsx` and `ForgeSeam.tsx` are restored from `_backup/prototype-v3-2026-12-03/`. The one addition is a `data-nav-dark` attribute, which the new nav logic needs to stay light over the hero.

The round-4 hero is kept in `_backup/hero-round4-alternative/` in case parts of it are wanted later:
- graded pixel bands;
- "Finished" and "Raw pixels" labels;
- the "NN% forged" readout;
- an ember primary button;
- a facts line instead of stat cards;
- a 4:5 mobile card.

**The current hero** (`shots/after/hero-*.png` now shows it, the same as `shots/before/`):
- headline "Websites / that work / *for a living.*";
- a hard forge seam resting at 64%;
- three stat cards per concept;
- the phone frame overlay;
- Replay beside the chips.

**Retested after the restore** (all pass):
- the hero, nav, landing route, landing crawl and keyboard checks: 44 runs;
- responsive at 7 widths, with 0 overflow.

## 2. Typography

The full role table (family, weight, size, line height and tracking) is in `prototype/README.md` under Typography. All families are SIL OFL 1.1 and self-hosted, so they are licensed for commercial use.

**Section headings (h2), as now in the code:**

| Section | Size | Weight / line height / tracking | Width axis | Why |
|---|---|---|---|---|
| Services, Process | `clamp(44px, 7vw, 112px)` | 780 / 0.86 / -0.045em (`.display`) | 112 | Unified this round |
| Why | `clamp(44px, 7vw, 112px)` | 720 / 0.9 / -0.045em | 112 | Unified this round; slightly lighter on the dark ground |
| Work | `clamp(40px, 6vw, 96px)` | 780 / 0.86 | 112 | Shares its row with the track controls |
| Contact | `clamp(52px, 9.5vw, 160px)` | 780 / 0.86 | 118 | The page's final call to action, kept largest on purpose |
| FAQ | `clamp(36px, 4vw, 60px)` | 650 / 0.98 / -0.035em | 105 | Utility section, kept quiet on purpose |
| ATELIER feature | Fitted to the column (`clamp(40px, 11vw, 200px)`) | 300 | — | A wordmark-style title for the featured concept |

- **Row titles (Process):** `clamp(40px, 4vw, 60px)`, weight 720, 0.92, width 118.
- **Body:** 16px / 1.55.
- **Minimum text size:** 11 px mono labels.

## 3. Landing sections

Compared screenshot by screenshot (`shots/before/sections/` and `shots/after/sections/`, at 1440 and 390 px). The section shots are element captures, so the sticky nav sometimes appears over the top of a section, or mid-way through hiding. That is a capture artefact, not part of the layout.

| # | Section | Before | After |
|---|---|---|---|
| 00 | Hero | See section 1. | See section 1. |
| 01 | Studio | Statement paragraph with three supporting columns. | **No change.** Reviewed; the layout already avoids cards and reads well at both widths. |
| 02 | Services | The heading was offset into the right two-thirds of the grid. | The heading is left-aligned under its label, at `clamp(44px, 7vw, 112px)` with a 14ch measure, so the headings in Services, Process and Why now line up on one edge. The open accordion rows are unchanged. |
| 03 | Work | Horizontal track of concept panels. | **No layout change.** The screenshots inside are re-captured, so they show the KRONOS illustrations and demo notes. |
| 04 | ATELIER feature | Tabs over storefront screenshots. | **No layout change.** Screenshots re-captured. |
| 05 | Process | Four bordered cards in one boxed row, with the heading offset to the right. | An open timeline: no outer box or card borders, and a rule with an ember marker per stage (a left-edge track on phones). The heading is left-aligned. The pixel meter and the You/We split were kept. The stages reveal on scroll, which is skipped under reduced motion. |
| 06 | Why | Numbers in a far-left column, titles in the middle, and a wide empty gap. | The number sits beside its italic title (7 of 12 columns), with the explanation in the remaining 5. The reviews note moves to the right column, so its text lines up with the explanations. |
| 07 | FAQ | — | **No change.** Reviewed. |
| 08 | Contact | — | **No layout change.** After this round: Netlify Forms sending, and the confirmed studio email shown (see `QA_REPORT.md` section 0). |
| 09 | Footer | — | **No visual change.** It is marked as a dark region, so the nav switches to its dark style over it. |

**Not refined this round:** Studio, Work, the ATELIER feature, FAQ and Contact were reviewed but not redesigned. They are listed here so the gap is visible, not hidden.

The nav now detects every `[data-nav-dark]` region (hero, Why, footer) and switches colour over each.

Avoided on purpose: no new card grids, no added borders, and no decorative animation. This round removed one card grid (the Process boxes) and one stat-card row (the hero facts). The only new motion is the seam sweep, the headline width animation and the Process reveal, and all three respect reduced motion.

## 4. Concept sites

| Concept | Change |
|---|---|
| KRONOS | Three photographs carried real manufacturers' logos (EDIFIER, MONOPRICE and an earcup print). They are removed. **Monolith** and **B-5** are now original SVG illustrations whose cabinet colour follows the selected finish. **KR-1** uses a single logo-free photograph. The availability copy no longer promises a specialist reply or live stock. |
| ATELIER 09 | Fit notes no longer state model heights. The Women tile and hero use `a9-bw-coat`. The made-to-measure section no longer repeats it and uses `a9-white-suit` instead. The bag, product and home WhatsApp actions say nothing is ordered. "Availability confirmed by a client advisor" now reads "Concept shop: stock is not live". |
| Solène Table | The reservation flow says "It is a request, not a reservation". Private dining no longer promises a menu suggestion. |
| Verdure | The booking summary says "It is a request, not a confirmed appointment". |
| Plinth | Ceramicist Studio no longer reuses another project's photograph. The commission enquiry carries a demo note. |

Every WhatsApp action (10 links across 5 concepts) is followed by a "Concept demo" note. It says that WhatsApp opens with the message written out, that the visitor chooses the recipient, and that nothing is ordered, reserved or booked. Each concept also keeps its top disclosure bar ("… is a concept site: a fictional brand designed by PixelForge").

## 5. Screenshots

| View | Before | After |
|---|---|---|
| Homepage, desktop 1440 (full page) | `shots/before/full-desktop.jpg` | `shots/after/full-desktop.jpg` |
| Homepage, mobile 390 (full page) | `shots/before/full-mobile.jpg` | `shots/after/full-mobile.jpg` |
| Hero at seven widths | `shots/before/hero-{360…1440}.png` | `shots/after/hero-{360…1440}.png` |
| Each section, 1440 and 390 | `shots/before/sections/` | `shots/after/sections/` |
| KRONOS Monolith (illustration) | — | `shots/after/kronos-monolith-1440.png` |
