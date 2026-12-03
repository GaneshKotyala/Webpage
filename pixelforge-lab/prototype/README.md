# PixelForge — landing page prototype ("The Forge")

This is a standalone prototype of the recommended creative direction, **for review only**.

- It has its own `package.json`, dependencies, styles and assets.
- It shares no code with the production site in `../../pixelforge-rebuild`, and nothing in production was changed.
- `noindex` is set, and the page says it is a prototype.

## Run it

```bash
cd pixelforge-lab/prototype
npm install
npm run dev        # http://localhost:5180
npm run build      # type-check + production build to dist/
npm run preview    # serve the build on http://localhost:5181
```

The build uses relative paths (`base: './'`), so `dist/` can be opened from any static host or sub-folder.

## What is in it

| Section | What it does |
|---|---|
| Navigation | Hides on scroll down and returns on scroll up. Mobile has a full-screen menu that closes on Escape or link choice and returns focus. Skip link. |
| Hero | Three-line headline with a width-axis "forge" animation. **ForgeCanvas** shows a real concept site as pixels: move or drag across to refine it, with an ember edge while heating, then it cools back. Three concepts can be switched; each switch re-forges the grid in a wave. |
| Studio | Scroll-linked reading reveal, plus three plain commitments. |
| Services | Numbered index of five services. Hover shows a cursor-following preview on desktop. Click expands details: what you get, who it suits, and a "Discuss" button that pre-selects the service in the enquiry form. Add-ons listed below. |
| Selected work | Pinned horizontal sequence of five concept sites on desktop; a vertical list on tablet, phone and under reduced motion. "Scroll through the concept" opens a full-page viewer (dialog, Escape, focus return). |
| ATELIER 09 | Width-on-scroll title. Four-step flow (Browse, Choose, Bag, Order) as accessible tabs with arrow keys. Auto-advances while visible until the visitor takes over. The Order step shows the exact WhatsApp message format the concept generates. |
| Process | Four stages. A sticky heading with a "pixel meter" tracks the current stage. |
| Why PixelForge | Five commitments and an honest note on why there are no testimonials. |
| FAQ | Accordion. |
| Enquiry | Validated form: name, business, email or phone, optional services, message, reply preference. Produces a written brief, then offers **Send by email** (or WhatsApp once a number is set), **Copy brief** and **Edit**. There is no backend. |
| Footer | Giant wordmark whose letters widen near the pointer. |

## Configuration

`src/data/content.ts`:
- `SITE.email` (placeholder).
- `SITE.whatsappNumber` (empty, so email is used).
- All copy is in the same file.

## Structure

```
src/
  components/   Nav, Hero, ForgeCanvas, Studio, Services, Work, Atelier, Process, Why, Faq, Contact, Footer
  data/         content.ts (copy), shots.json (image sizes, generated)
  lib/          shot.tsx (responsive WebP), motion.ts (easing, reduced-motion hook, enquiry helper)
scripts/
  images.mjs    assets-src/*.png -> public/shots/*.webp (responsive widths, stitched long pages)
  sheet.mjs     contact-sheet helper used for review images
```

Concept screenshots were captured from the production build with `../tools/capture-concepts.mjs`.

## Dependencies

- React 18, Framer Motion 11 and Lucide.
- Fonts from Fontsource, self-hosted and OFL-licensed: Archivo variable (wdth + wght), Newsreader italic variable and JetBrains Mono variable.
- **No three.js, no GSAP and no smooth-scroll library.** `RESEARCH.md` and `DIRECTIONS.md` explain why.
