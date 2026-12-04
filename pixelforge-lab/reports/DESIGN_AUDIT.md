# Design audit

Audit of the lab prototype at the start of this round, then of the five concept sites (read-only, from the production source). Evidence:
- **Screenshots:** `review/screens/`.
- **Crawl data:** `qa/audit-*.json` and `qa/resp-*.json`.

## 1. Landing page (The Forge)

| Area | Finding | Severity |
|---|---|---|
| Hero composition | The headline column and the device stage do not share a baseline. At 1440 px the stage floats about 60 px above the headline's optical centre, and the spec strip overlaps the browser frame's bottom edge. | High |
| Hero interaction | The pixel step plays only as a transition. The visitor has no way to see or control "pixels → finished site", so the core idea of the brand is passive. | High |
| Hero, mobile | The desktop composition is scaled down. The stage starts below the fold at 390 px, and the browser screenshot is too small to read. | High |
| Hero contrast | Small labels sit at 60–70% paper on near-black, which passes AA, but the caption and pills are faint. | Low |
| Typography | Archivo, Newsreader Italic and JetBrains Mono are coherent. But 35 text runs are 10 px (mono labels, numbering), which is below a comfortable minimum, and display sizes are set per component without a scale. | Medium |
| Section rhythm | Studio, Services, Process and FAQ all use the same 3/9 label rail with a ruled list, so four sections in a row read alike. | Medium |
| Repetition | The ATELIER 09 feature appears as a hero concept, a work panel and a full section; its screenshots repeat three times. | Medium |
| Work | Panels open a screenshot viewer, not the working concept. This undersells "fully functional". | High |
| Contact | The email address `hello@pixelforge.studio` is a placeholder presented as real contact information. WhatsApp is not configured. | High (blocked on real details) |
| Footer | Fine. The wordmark fits at every width after the last round. | — |
| Empty space | Hero bottom at 1024 px and 1280 px has about 120 px of unused band above the services strip. | Low |

## 2. Concept sites (copied into the lab in this round)

| Concept | Strengths | Problems |
|---|---|---|
| ATELIER 09 | Editorial type pairing (Bodoni Moda and Jost), product grid, bag with persistence | The hero and three collection heroes use watermark-cropped AI images at 800–1060 px, shown up to 2.6x upscaled (blurry). "Detail" views are the same photo zoomed 2–2.6x. No previous/next in the gallery, no "Clear filters", no "Continue shopping" in the bag. The order message has no total. Tags are 10 px. |
| Solène Table | Warm palette, menu tabs, table request with date, time and guests | One watermark-cropped image (`st-breakfast`). Menu tabs have no arrow-key support. Header links are 20 px tall. |
| Verdure | Calm, coherent; real four-step booking | The hero image is watermark-cropped (`vd-console`). The mobile header shows only "Book": no way to reach Treatments, The Space or Visit except by scrolling. |
| KRONOS | Strongest art direction; dark, precise, real comparison | One watermark-cropped image (`kr-set-stone`) used on three routes. Range and Compare are hidden on phones. Line-filter text is 10.5 px. |
| Plinth Architects | Swiss grid, project index | One watermark-cropped image (`rn-studio-desk`). The hover preview is mouse-only, and there is no thumbnail on touch. Projects have "next" but no "previous". Header links are 20 px tall. |

## 3. Typography system (target, applied in this round)

All families are SIL Open Font License 1.1, self-hosted with Fontsource. The concept fonts were loaded from Google Fonts at runtime; in the lab they are self-hosted. See `IMAGE_AUDIT.md` and `../prototype/CREDITS.md`.

| Role | Family | Weight | Desktop size / line-height | Mobile size / line-height | Tracking | Max width |
|---|---|---|---|---|---|---|
| Display (hero) | Archivo variable, wdth 62–125 | 780 | 92–124 px / 0.92 | 46–64 px / 0.94 | -0.045 em | Fits its column (container units) |
| Section heading (H2) | Archivo, wdth 100–112 | 720–780 | 56–96 px / 0.9 | 38–46 px / 0.95 | -0.04 em | 14 ch |
| Sub-heading (H3) | Archivo, wdth 96–125 | 650–720 | 28–40 px / 1.0 | 24–30 px / 1.05 | -0.03 em | 22 ch |
| Body large | Archivo, wdth 100 | 400 | 18–20 px / 1.5 | 17 px / 1.5 | -0.005 em | 34 rem |
| Body | Archivo, wdth 100 | 400 | 15–16 px / 1.55 | 15–16 px / 1.55 | 0 | 30 rem |
| Editorial accent | Newsreader Italic, variable | 320–380 | Inside headings only | Inside headings only | -0.01 em | — |
| Label | JetBrains Mono | 400–500 | 11–12 px / 1.5, uppercase | 11 px | 0.08 em | — |

Rule: nothing smaller than 11 px; mono only for labels and numbers.

## 4. Direction for this round

1. **Hero.** An art-directed two-plane stage: a finished-site browser plus a phone. A draggable forge seam makes "pixels → finished site" visible and controllable:
   - The pixel state is on one side of the seam and the finished page on the other.
   - It works by pointer, touch drag and keyboard (arrow keys on a slider), with a replay control.
   - Phones get their own composition: a phone frame first, with the seam controlled by drag.
2. **Rhythm.**
   - Give Process a horizontal stage strip on desktop instead of another ruled list.
   - Shorten the ATELIER feature to avoid repetition.
3. **Work.** It opens the real concepts. Each card is a link with an obvious target.
4. **Images.** Replace every watermark-cropped image with licensed photography already held. Remove upscaled zoom "detail" views.
5. **Minimum type** 11 px; minimum touch target 44 px for primary controls and 24 px for inline links.
