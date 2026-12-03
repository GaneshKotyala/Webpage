# PixelForge redesign — review package

Status: **awaiting your approval.** Nothing has been applied to the production site.

## What is where

| Item | Location |
|---|---|
| Baseline backup of the production rebuild (before this phase) | `G:\website\_backup\pixelforge-rebuild-baseline-2026-12-03\` |
| Production site (untouched) | `G:\website\pixelforge-rebuild\` |
| Research report: 67 sites, technique analysis, licences | `research/RESEARCH.md` |
| Reference screenshots and contact sheets | `research/shots/`, `research/sheet-*.jpg` |
| Three creative directions, recommendation, design system | `research/DIRECTIONS.md` |
| Prototype (separate Vite project) | `prototype/` (see `prototype/README.md`) |
| Prototype asset inventory | `prototype/CREDITS.md` |
| Prototype screenshots: desktop 1440, tablet 834, mobile 390 | `review/screens/` |
| Research and QA scripts | `tools/` |

## Run the prototype

```bash
cd G:\website\pixelforge-lab\prototype
npm install
npm run dev   # http://localhost:5180
```

## Recommendation in one paragraph

Direction B, **"The Forge"**: a precision-workshop identity that makes the name mean something. Pixels are the raw material; working websites are the product.
- **Type:** Archivo, a variable grotesk whose width axis animates as the signature, with Newsreader Italic for warm asides and JetBrains Mono for labels. All three are OFL licensed, so they can ship to clients too.
- **Palette:** paper, bone, ink and kiln, with a single ember accent.
- **Imagery:** the hero shows a real concept site as pixels that the visitor's own pointer refines into the finished page.
- **Honesty:** the work is presented without invented clients, and the page says so.
- **No 3D, no smooth-scroll hijack, no preloader.**

## QA results (production build of the prototype)

| Check | Result |
|---|---|
| TypeScript + Vite build | Passes. JS 106 KB gzipped (app 20, React 45, Framer Motion 41). CSS 10 KB gzipped. Fonts: only the subsets used are fetched (Latin, about 195 KB total) |
| Functional flows (19 checks) | All pass:<br>• anchors resolve<br>• service accordion and CTA pre-select<br>• form validation, focus to first error, email format, brief generation<br>• ATELIER tabs and arrow keys<br>• order message<br>• work viewer: open, image, Escape<br>• FAQ<br>• no broken images<br>• mobile menu: open, navigate, close<br>• no horizontal overflow at 390 px<br>• reduced-motion canvas and layout |
| Runtime errors | None |
| Accessibility (axe-core 4.10, WCAG 2.1 A/AA + best practice) | 0 violations at 1440 px and at 390 px. Earlier contrast and landmark findings were fixed |
| Web vitals, desktop | FCP/LCP 0.25 s, CLS 0.000 |
| Web vitals, mid-range phone profile (4x CPU, ~9 Mbps, 60 ms) | FCP/LCP 1.07 s, CLS 0.001. About 0.8 s of long tasks during the 2-second hero intro; idle afterwards |
| Idle cost | 0 animation frames per second once the hero settles (measured at the top and further down) |
| Keyboard | Skip link, visible ember focus ring, all controls reachable, dialogs close on Escape and return focus |
| Reduced motion | Static finished page in the canvas, no reveals, no pinned scroll, no auto-advance |

## Known limitations

- **Research depth.**
  - Interactions on the reference sites (hover, cursor, transitions) were not experienced in person. The report marks what was observed versus inferred.
  - 7 of 67 sites refused automated access and were not assessed.
- **Photography.**
  - No new photography was sourced: Unsplash search refused automated access, and no paid library was used.
  - The prototype's imagery is screenshots of our own concept sites. Commissioned process photography is recommended later.
- **Production image integrity.**
  - The production site still uses 8 AI-generated images whose watermark was cropped out in the earlier rebuild. That conflicts with this brief.
  - The prototype excludes them. Replacing them should be step one of the implementation plan.
- **No backend.**
  - The enquiry form prepares a brief and opens the visitor's email; nothing is sent automatically.
  - The email address is a placeholder and the WhatsApp number is not set.
- **Work links.**
  - Work panels open a full-page screenshot viewer, not the live concept sites, because the prototype is separate from production by design.
  - After approval, these become links to the live demo routes.
- **Browsers and devices.**
  - Tested in Chromium (headless and the in-app browser) at 1440, 834 and 390 px.
  - Not yet tested in Safari or Firefox, or on physical phones.
  - Variable-font width animation is supported in all current engines but should be confirmed on iOS Safari.
- **Touch on the hero.** Dragging sideways refines the image and vertical swipes scroll the page, so a mostly-vertical drag scrolls instead of refining.
- **Process stage labels** describe the order of work, not durations. No timelines are promised.

## After approval

Once you approve, or after revision rounds, we will prepare a separate implementation plan for applying the design system to the full site. It will cover:
- replacing the watermark-cropped images;
- moving homepage sections onto the new tokens;
- linking work panels to live demos;
- deciding how much of the system the five concept demos should share (they keep their own brand identities);
- Safari and device testing.

No production changes will be made before that plan is approved.
