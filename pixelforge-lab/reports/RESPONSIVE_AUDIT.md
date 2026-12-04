# Responsive audit

**Method:** `qa/responsive.mjs` (Playwright, Chromium) loads each route at 360, 390, 430, 768, 1024, 1280 and 1440 px and measures:
- **ovx:** horizontal overflow, in px.
- **small:** visible interactive targets smaller than 24 × 24 px, not counting links inside running text.
- **tiny:** visible text runs smaller than 11 px.
- **outside:** text that extends past the window, ignoring scroll and clip containers.

Screens were also reviewed by eye at 1440, 834 and 390 px. **Raw data:** `qa/resp-lab-v2.json` (start of round), `qa/resp-production.json` (concepts, read-only). The final numbers are in `QA_REPORT.md`.

## Before (start of this round)

| Route | 360–430 | 768 | 1024–1440 |
|---|---|---|---|
| Lab `/` | ovx 0, small 11, tiny 35, outside 0 | ovx 0, small 15, tiny 46 | ovx 0, small 17, tiny 26 |
| ATELIER home, collection, product | ovx 0, small 8–10, tiny 2–5 | small 9–11 | small 9–11 |
| Solène home | small 4, tiny 0 | small 8 | small 8 |
| Verdure home, booking | small 1–3, tiny 0 | small 5–7 | small 5–7 |
| KRONOS home, product | small 2–3, tiny 3–5 | small 5–6 | small 5–6 |
| Plinth home, project | small 7–11, tiny 0 | small 8–12 | small 8–12 |

## Findings

| # | Finding | Where | Fix this round |
|---|---|---|---|
| R-1 | No horizontal overflow at any width on any route. | All | Keep; it is a regression check. |
| R-2 | Header and footer text links are 16–20 px tall. That passes WCAG 2.2 AA 2.5.8 through its spacing exception, but is a poor touch target. | Lab nav and footer; Plinth nav and filters; Solène nav; ATELIER footer | Give links min-height 44 px on touch layouts and 24 px on desktop, with padding instead of a larger font. |
| R-3 | 10 px text: 35 runs on the lab page (mono labels and numbering), plus ATELIER tags "Campaign piece" and "New", and KRONOS line chips at 10.5 px. | Lab, ATELIER, KRONOS | Raise the minimum to 11 px across the board. |
| R-4 | Hero, mobile: a scaled-down desktop composition. The stage begins below the fold, and the browser screenshot is too small to read. | Lab `/` at 360–430 | Dedicated mobile composition: headline, then a phone-frame stage with the forge seam, then actions. |
| R-5 | Hero at 768–1024: the stage is cramped beside the headline. | Lab `/` | Single column below 1024 px, two columns from 1024 px. |
| R-6 | Verdure and KRONOS phone headers drop their section links (Treatments, The Space, Visit; Range, Compare). | Concept sites | Add a menu button with a full-screen panel on phones. |
| R-7 | Plinth project index uses a mouse-only hover preview. Touch users get no image. | `/concepts/plinth` | Show a thumbnail in each row on touch and small screens. |
| R-8 | Sticky mobile CTA bar can cover the last form field on short phones. | Lab `/` at 360×640 | Hide the bar when the contact section is in view (already done in Revision 1), and verify at 360×640. |
| R-9 | 1x1 and 16x16 "small" items are the skip link (off-screen until focused) and the visually hidden radio and checkbox inputs, whose labels are the targets. | Lab `/` | Not a defect; excluded from the final count with the reason. |
