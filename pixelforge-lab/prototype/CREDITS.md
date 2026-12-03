# Prototype asset inventory

## Imagery

All imagery in `public/shots/` is **screenshots of PixelForge's own concept sites** (ATELIER 09, Solène Table, Verdure, KRONOS, R. Nair Architects). They were captured from the production build at 2x and converted to WebP at 390–2400 px widths, about 3.2 MB in total across all sizes.

| File group | Source page |
|---|---|
| `atelier-product`, `atelier-bag`, `atelier-m` | `/concepts/atelier-09/product/camel-wrap-coat` (size S selected; bag open) |
| `atelier-collection`, `atelier-long` | `/concepts/atelier-09/all` |
| `solene-home`, `solene-m`, `solene-long`, `solene-menu` | `/concepts/solene-table`, `/menu` |
| `verdure-home`, `verdure-m`, `verdure-long`, `verdure-book` | `/concepts/verdure`, `/book` |
| `kronos-home`, `kronos-m`, `kronos-long` | `/concepts/kronos` |
| `nair-home`, `nair-m`, `nair-long` | `/concepts/r-nair` |

**Photographs visible inside those screenshots** come from Unsplash under the Unsplash License: free for commercial use, attribution not required. Each one is listed with its photo ID in `../../pixelforge-rebuild/CREDITS.md`.

**Excluded on purpose.** The eight AI-generated images from the original ZIP had their watermark cropped out in the production rebuild:
- `a9-hero`, `a9-women-trench`, `a9-men-overcoat`, `a9-tote-travertine`
- `st-breakfast`, `vd-console`, `kr-set-stone`, `rn-studio-desk`

The capture script hides every element that shows one of them. It also checked each screenshot and confirmed that none was visible (`assets-src/capture-report.json` is empty). Some catalogue cards are therefore missing from the ATELIER collection screenshots.

**Identifiable people.** Some Unsplash photographs in the concept screenshots show identifiable people (fashion models, salon staff). The Unsplash licence does not provide model releases. These appear only inside screenshots of fictional concept brands, never as endorsements, but review them before using the concepts in paid client marketing.

## Fonts (self-hosted via Fontsource, SIL Open Font License 1.1)

| Family | Designer | Package |
|---|---|---|
| Archivo (variable: weight 100–900, width 62–125) | Omnibus-Type | `@fontsource-variable/archivo` |
| Newsreader Italic (variable weight) | Production Type | `@fontsource-variable/newsreader` |
| JetBrains Mono (variable weight) | JetBrains | `@fontsource-variable/jetbrains-mono` |

The OFL text ships with each package (`node_modules/@fontsource-variable/*/LICENSE`). If the fonts are copied out of the packages for production, include that licence file beside them.

## Icons

Lucide (ISC licence).

## Code libraries

| Library | Licence |
|---|---|
| React | MIT |
| Framer Motion | MIT |
| Vite | MIT |
| Tailwind CSS | MIT |
| sharp (build only) | Apache-2.0 |
