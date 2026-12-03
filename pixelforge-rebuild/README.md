# PixelForge — rebuilt studio website

React 18 + TypeScript + Vite 5 + Tailwind CSS 3 + Framer Motion + Three.js / React Three Fiber / Drei + Lucide.

The original project is untouched: `../pixelforge-website/`, with a backup copy in `../_backup/`.
See `AUDIT.md` for the design critique and `CREDITS.md` for the asset inventory and licences.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to dist/
npm run images     # re-download / re-encode imagery (needs ../pixelforge-website for the ZIP images)
```

## Before going live

Edit `src/lib/site.ts`:

- `email`: the studio address. It is currently a placeholder domain.
- `whatsappNumber`: digits with country code. When this is set, the enquiry form and contact links switch from email to WhatsApp automatically.

The site has no backend. The enquiry form prepares a brief and sends it from the visitor's own email or WhatsApp. To store enquiries instead, post the same data to a form service.

Hosting: this is a single-page app. Configure the host to fall back to `index.html` for unknown paths (for example a Netlify `_redirects` rule `/* /index.html 200`, or a Vercel rewrite).

## Structure

```
src/
  pages/Home.tsx            studio landing page (11 sections)
  components/               Nav, Hero, Studio, Services, Showcase, Featured, Process,
                            Commitments, Faq, Enquiry, Footer, ConceptBar
  scenes/ForgeArch.tsx      lazy-loaded R3F voxel arch (+ ArchFallback SVG for no-WebGL)
  data/studio.ts            services, concepts, process, FAQ copy
  lib/                      Img (responsive WebP), motion helpers, site config, hooks
  demos/
    atelier/                ATELIER 09 storefront: home, /women /men /objects /all,
                            /product/:slug, /story, bag drawer (persisted), WhatsApp order
    solene/                 Solène Table restaurant: home, /menu
    verdure/                Verdure salon: home, /book (4-step booking)
    kronos/                 KRONOS audio: home (range, compare, availability), /:model
    nair/                   R. Nair Architects: home (index of work), /project/:slug
```

## Routes

`/`, `/concepts/atelier-09/*`, `/concepts/solene-table/*`, `/concepts/verdure/*`, `/concepts/kronos/*`, `/concepts/r-nair/*`, plus a 404 page.
