# PixelForge redesign — review package

Status: **awaiting your approval.** Nothing has been applied to the production site.

## Revision 1 (after first feedback)

| Feedback | Change |
|---|---|
| Text that widens on animation ran out of the window | The ATELIER 09 title and the footer wordmark are now sized from their widest animated state, so they always fit. The service titles widen less on smaller screens. The hero grid no longer grows past the screen on phones. An automated check at 1440, 1280, 1024, 834, 390 and 360 px (every service opened, page scrolled, wordmark forced to its widest) finds no text outside the window or its box. |
| The pixelated hero made visitors decode the image | New dark hero in the spirit of the KRONOS concept. The concept site is shown sharp, in a browser frame and a phone frame on a slightly tilted stage, with a dot grid and an ember light that follow the pointer. Pixels now appear only as a one-second forge transition when a concept arrives; then the page is fully clear. The stage cycles through all five concepts (pauses on hover and off screen), with factual spec chips for each concept. |
| Mobile needs improvement | Work is now a swipe carousel instead of five tall cards. Process is tighter. Services start closed on phones. A sticky Start a project bar appears after the hero and hides at the form. The hero image is lighter on phones. The page is about 3,600 px shorter on a phone. |

## Revision 2

| Feedback | Change |
|---|---|
| Hero headline crowding and overlapping | The headline is sized as a share of its own column with CSS container units, so its widest line always fits, from 360 px phones to 2560 px screens, with no shift when the font loads. Lines have more room (line height 0.92). The stage now turns toward the headline, so its near edge moves away from the text instead of toward it. |
| Off-centre buttons | An automated check measured every pill and button. The service chips in the enquiry form had their text about 5 px high; fixed. The only remaining asymmetries are intentional: arrow icons, the phone bar and the left-aligned ATELIER step list. |
| Verdure card | Now shows the real Verdure homepage (Hair, grooming and calm.) instead of the booking form. Its original hero photo is one of the watermark-cropped images, so the capture uses Verdure's own licensed arched-mirror photograph (Unsplash) in its place. Richer sage card colour. |
| Remove the name from R. Nair Architects | The concept is now **Plinth Architects**, in the concept site itself (`/concepts/plinth`; the old address redirects) and everywhere in the landing page. The "led by architect R. Nair" line is gone. |
| Clean-ups | Removed the "Prototype for review" badge, the prototype notes in the form and footer, and the prototype page title. Still to set before launch: the real email address, the WhatsApp number, and removing `noindex`. |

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
| Demo videos (desktop and phone walkthroughs) | `review/video/` |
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
- **Imagery:** the hero shows the real concept sites, sharp, on a dark stage; each one is forged in from pixels in about a second.
- **Honesty:** the work is presented without invented clients, and the page says so.
- **No 3D, no smooth-scroll hijack, no preloader.**

## QA results (production build of the prototype)

| Check | Result |
|---|---|
| TypeScript + Vite build | Passes. JS 106 KB gzipped (app 20, React 45, Framer Motion 41). CSS 10 KB gzipped. Fonts: only the subsets used are fetched (Latin, about 195 KB total) |
| Functional flows (19 + 10 checks) | All pass:<br>• hero settles sharp, switch runs the forge, auto-advance, pressed state<br>• mobile carousel, viewer from carousel, sticky bar shows and hides<br>• no text outside the window at six widths<br>• anchors resolve<br>• service accordion and CTA pre-select<br>• form validation, focus to first error, email format, brief generation<br>• ATELIER tabs and arrow keys<br>• order message<br>• work viewer: open, image, Escape<br>• FAQ<br>• no broken images<br>• mobile menu: open, navigate, close<br>• no horizontal overflow at 390 px<br>• reduced-motion canvas and layout |
| Runtime errors | None |
| Accessibility (axe-core 4.10, WCAG 2.1 A/AA + best practice) | 0 violations at 1440 px and at 390 px. Earlier contrast and landmark findings were fixed |
| Web vitals, desktop | FCP/LCP 0.30 s, CLS 0.000 |
| Web vitals, mid-range phone profile (4x CPU, ~9 Mbps, 60 ms) | FCP 1.3 s, LCP 1.6 s (hero image), CLS 0.001. About 1 s of long tasks during the intro |
| Idle cost | 0 animation frames between hero transitions; the forge runs about 1.5 s per concept change, and the stage stops cycling when off screen. 0 frames further down |
| Keyboard | Skip link, visible ember focus ring, all controls reachable, dialogs close on Escape and return focus |
| Reduced motion | Plain cross-fade between concepts, no tilt, no reveals, no pinned scroll, no auto-advance |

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
- **Process stage labels** describe the order of work, not durations. No timelines are promised.

## After approval

Once you approve, or after revision rounds, we will prepare a separate implementation plan for applying the design system to the full site. It will cover:
- replacing the watermark-cropped images;
- moving homepage sections onto the new tokens;
- linking work panels to live demos;
- deciding how much of the system the five concept demos should share (they keep their own brand identities);
- Safari and device testing.

No production changes will be made before that plan is approved.
