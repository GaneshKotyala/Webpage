# Prototype asset inventory

The full inventory with every image, its source URL, licence and attribution requirement is in `../reports/IMAGE_AUDIT.md`. This file summarises what ships in this project.

## Photographs: `public/img/` (concept sites)

- **What:** 49 photographs, all in use, each as WebP at 640, 1280 and 1920 px (147 files, 12 MB). Ten licensed photographs that no page used were moved to `../_backup/unused-img/` (listed in `../reports/IMAGE_AUDIT.md`, section 5).
- **Source:** copied from the production project's `public/img`. They were made there from 2200 px Unsplash originals (`pixelforge-rebuild/assets-src`).
- **Licence:** [Unsplash License](https://unsplash.com/license). Free for commercial use; attribution is not required but appreciated. Do not sell the photos unaltered or compile them into a competing image service.
- **Source URL per image:** section 5 of `../reports/IMAGE_AUDIT.md`.

**Not shipped.** The eight AI-generated images from the original `pixelforge-website.zip` had their generator watermark cropped out, and their rights are unverified:
- `a9-hero`, `a9-women-trench`, `a9-men-overcoat`, `a9-tote-travertine`
- `st-breakfast`, `vd-console`, `kr-set-stone`, `rn-studio-desk`

Their files were never copied into this project, and every reference was replaced with a licensed photograph (section 3 of `../reports/IMAGE_AUDIT.md`).

**Removed in round 4.** `kr-monitors`, `kr-bookshelf` and `kr-phones-dark` were Unsplash photographs, but each shows a real manufacturer's name or logo. They do not belong on a fictional brand's product pages, so their files and metadata are deleted.

## Original illustrations

The KRONOS Monolith and B-5 are drawn as inline SVG (`SpeakerArt` in `src/concepts/demos/kronos/Kronos.tsx`). PixelForge drew them for this project; there are no third-party rights and no attribution is needed.

**Identifiable people.** Some photographs show identifiable people (fashion models, salon clients). The Unsplash licence includes no model releases. They are used only inside fictional concept brands, never as endorsements. Review them before using the concepts in paid client marketing.

## Screenshots: `public/shots/` (landing page)

These are screenshots of our own concept sites, captured from this lab app with `qa/capture-lab.mjs` and converted by `npm run images`. Because they are our own work, no third-party licence applies. The photographs visible inside them are the Unsplash images above.

The capture script checks every frame for the eleven excluded images (the eight above plus the three removed in round 4) and found none on the round-4 capture.

| File group | Source page |
|---|---|
| `atelier-product`, `atelier-bag`, `atelier-m` | `/concepts/atelier-09/product/camel-wrap-coat` (size selected; bag open) |
| `atelier-collection` | `/concepts/atelier-09/all` |
| `solene-home`, `solene-m`, `solene-menu` | `/concepts/solene-table`, `/menu` |
| `verdure-home`, `verdure-m`, `verdure-book` | `/concepts/verdure`, `/book` |
| `kronos-home`, `kronos-m` | `/concepts/kronos` |
| `plinth-home`, `plinth-m` | `/concepts/plinth` |

## Fonts (self-hosted with Fontsource, SIL Open Font License 1.1)

| Family | Used by | Package |
|---|---|---|
| Archivo (variable: weight and width) | PixelForge landing; Plinth Architects | `@fontsource-variable/archivo` |
| Newsreader (variable, italic) | PixelForge landing | `@fontsource-variable/newsreader` |
| JetBrains Mono (variable) | PixelForge labels; KRONOS | `@fontsource-variable/jetbrains-mono` |
| Bodoni Moda (variable, optical size) | ATELIER 09 | `@fontsource-variable/bodoni-moda` |
| Jost (variable) | ATELIER 09 | `@fontsource-variable/jost` |
| Fraunces (variable, optical size) | Solène Table | `@fontsource-variable/fraunces` |
| DM Sans (variable) | Solène Table | `@fontsource-variable/dm-sans` |
| Cormorant (variable) | Verdure | `@fontsource-variable/cormorant` |
| Manrope (variable) | Verdure | `@fontsource-variable/manrope` |
| Space Grotesk (variable) | KRONOS | `@fontsource-variable/space-grotesk` |

The production concept sites load these from Google Fonts at runtime. In the lab they are self-hosted, and each concept's fonts load only with that concept's code. The OFL text ships with each package (`node_modules/@fontsource-variable/*/LICENSE`).

## Icons and code

| Library | Licence |
|---|---|
| Lucide icons | ISC |
| React, React Router, Framer Motion, Vite, Tailwind CSS | MIT |
| sharp (build only) | Apache-2.0 |
| Playwright, axe-core (QA only, in `../qa`) | Apache-2.0, MPL-2.0 |
