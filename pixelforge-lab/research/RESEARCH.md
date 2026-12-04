# PixelForge — design research

Prepared 3 December 2026 for the PixelForge landing-page redesign. Nothing in the production site was changed for this work.

## How the research was done, and what it can and cannot claim

- **67 websites** across all 12 requested categories were opened in an automated Chromium browser (Playwright 1.49):
  - Desktop screenshots at 1440 x 900, taken at the top, after ~1100 px of scroll and after ~2700 px.
  - A 390 x 844 mobile screenshot of the top of the page.
  - Recorded from each page: which web fonts actually loaded (`document.fonts`), heading sizes and weights, background colours, canvas and video elements, and the libraries the page exposes (GSAP, ScrollTrigger, Lenis, Locomotive Scroll, three.js, Barba, Shopify, Next/Nuxt).
- **60 were captured and assessed.** 7 served a bot-verification or "Access Denied" page to the automated browser: Locomotive, Jacquemus, Bottega Veneta, SSENSE, Aesop, Ace Hotel and neal.fun. We did not try to get around those checks, and we make no claims about those sites.
- **What "observed" means.** The table's "What we saw" column describes only what is visible in our screenshots or measured in the DOM. Hover states, cursor effects, page transitions and smooth scrolling were **not** observed interactively for these sites, because a headless browser cannot judge feel. Where the report talks about those, it says it is inferring from detected libraries or from general knowledge.
- **Rendering limits.** WebGL ran in software (SwiftShader) and autoplay video often failed. Several "dark empty" first frames (Active Theory, Obys, Igloo, Abeto, Elephant, Aman) are partly artefacts of that. That is worth knowing in its own right: a hero that depends on WebGL or video shows nothing at all when either fails.
- **Font licences** were read from the licence texts themselves (ITF Free Font License 2.0 in full, SIL OFL 1.1). **Image licences** were read from unsplash.com/license and pexels.com/license on 3 December 2026.
- **Unsplash search refused our automated browser** ("Access Denied"), so no new photography was sourced. See the photography section.

Screenshots: `research/shots/` (`<id>-a.jpg` top, `-b.jpg` scrolled, `-c.jpg` deeper, `-m.jpg` mobile). Contact sheets: `research/sheet-0.jpg` to `sheet-6.jpg`, `sheet-b.jpg` (scrolled views) and `sheet-m.jpg` (mobile). Raw measurements: `research/probe-all.json`.

## Reference sites

**67 sites attempted · 60 captured · 7 refused automated access (not bypassed).**

| # | Site | Category | Access | Fonts loaded (observed) | Tech signals (observed) | What we saw | Worth learning | Captures |
|---|---|---|---|---|---|---|---|---|
| 1 | [locomotive.ca](https://locomotive.ca) | Creative agency | blocked (bot check) | — | — | Served a Cloudflare bot-verification page to our headless browser. Not bypassed, not assessed. |  | [top](shots/locomotive-a.jpg) · [scroll](shots/locomotive-b.jpg) · [mobile](shots/locomotive-m.jpg) |
| 2 | [activetheory.net](https://activetheory.net) | Creative agency / WebGL | captured | nbarchitekt | — | Full-screen dark WebGL scene (glass ring in particles) with a 'browser not supported' notice under headless rendering. Single tiny h1. | Spectacle-first; the site is the demo. Shows the cost: when WebGL fails, there is nothing else on screen. | [top](shots/activetheory-a.jpg) · [scroll](shots/activetheory-b.jpg) · [mobile](shots/activetheory-m.jpg) |
| 3 | [basicagency.com](https://www.basicagency.com) | Creative agency | captured | SctoGroteskA | next, video x2, custom cursor? | Near-empty light-grey screen with a circular 'Watch reel' button; content arrives later on scroll. Custom-font grotesk (SctoGroteskA). Custom cursor detected. | Restraint at the top works only when the reel is world-class. For an SMB audience an empty first screen reads as 'nothing here'. | [top](shots/basic-a.jpg) · [scroll](shots/basic-b.jpg) · [mobile](shots/basic-m.jpg) |
| 4 | [pentagram.com](https://www.pentagram.com) | Creative agency / editorial | captured | Plain | gsap, video x24, custom cursor? | Dense mosaic of real project imagery from the first pixel, big project title bottom-left, a filterable 'We design ... for ...' sentence control. Plain typeface throughout. Many videos (24). | Work as the hero. The sentence-builder filter is a great pattern for a service index ('We build [shops] for [restaurants]'). | [top](shots/pentagram-a.jpg) · [scroll](shots/pentagram-b.jpg) · [mobile](shots/pentagram-m.jpg) |
| 5 | [wearecollins.com](https://www.wearecollins.com) | Creative agency | captured | COLLINS Graphik Web, COLLINS Portrait Text Web | nuxt | Paper-white, centred serif statement 'Rewrite your worth.', a playful illustrated work grid below. Graphik + Portrait (Commercial Type). | One confident sentence, then let colourful work break the calm. Shows a serif + grotesk pairing done with restraint. | [top](shots/collins-a.jpg) · [scroll](shots/collins-b.jpg) · [mobile](shots/collins-m.jpg) |
| 6 | [obys.agency](https://obys.agency) | Creative agency | captured | Obys, ObysSans4 | canvas | Black screen with a loader at capture time. | Long preloaders hide content; we avoid a loader entirely. | [top](shots/obys-a.jpg) · [scroll](shots/obys-b.jpg) · [mobile](shots/obys-m.jpg) |
| 7 | [lusion.co](https://lusion.co) | Creative agency / WebGL | captured | Aeonik, IBMPlexMono, LusionMono | three, canvas | Loader with a 3D object, then WebGL hero (three.js detected), split-text spans, Aeonik + mono labels. | Mono labels as a technical voice alongside a clean sans. 3D as identity, but the loader cost is real. | [top](shots/lusion-a.jpg) · [scroll](shots/lusion-b.jpg) · [mobile](shots/lusion-m.jpg) |
| 8 | [14islands.com](https://14islands.com) | Creative agency | captured | AftenScreen, BentonSans | lenis, three, next, canvas, video x1 | Clean white, large sentence-case statement, then a large rounded media block. Lenis smooth scroll and three.js detected. | Calm statement + one big media frame. Smooth-scroll libraries are common at this tier; we choose native scroll for accessibility. | [top](shots/14islands-a.jpg) · [scroll](shots/14islands-b.jpg) · [mobile](shots/14islands-m.jpg) |
| 9 | [dogstudio.co](https://dogstudio.co) | Creative agency / WebGL | captured | Heebo, GT Sectra Display, Gilroy | gsap, canvas | Dark navy WebGL scene, GSAP detected; content minimal at top. | Moody 3D works for entertainment brands; weak fit for a practical SMB offer. | [top](shots/dogstudio-a.jpg) · [scroll](shots/dogstudio-b.jpg) · [mobile](shots/dogstudio-m.jpg) |
| 10 | [cuberto.com](https://cuberto.com) | Creative agency | captured | Suisse Intl | lenis, video x11, custom cursor? | Centred 'Digital design & development agency' headline, service cards with dark gradients, Suisse Intl, custom cursor, Lenis. | Clear positioning line is good. The services-as-dark-cards pattern is now generic. | [top](shots/cuberto-a.jpg) · [scroll](shots/cuberto-b.jpg) · [mobile](shots/cuberto-m.jpg) |
| 11 | [instrument.com](https://www.instrument.com) | Creative agency | captured | Instrument-Sans, Instrument-Serif-Italic, Instrument-Serif | nuxt | Full-width wordmark in an ultra-heavy display face, video below. Uses its own Instrument Sans/Serif families. | A wordmark set edge to edge is a strong identity move; the same family (Instrument Serif) was used in our current site, so it no longer differentiates us. | [top](shots/instrument-a.jpg) · [scroll](shots/instrument-b.jpg) · [mobile](shots/instrument-m.jpg) |
| 12 | [koto.studio](https://koto.studio) | Branding studio | captured | gtKotoheimMono, gtKotoheim, gtKotoheimCondensed | video x15, custom cursor? | Dark loading state with small 'We're Koto' text; custom typeface family including a mono (gtKotoheim). | A proprietary type family is the identity. Not affordable for us; a distinctive variable open-source family is the realistic equivalent. | [top](shots/koto-a.jpg) · [scroll](shots/koto-b.jpg) · [mobile](shots/koto-m.jpg) |
| 13 | [studiodumbar.com](https://studiodumbar.com) | Branding studio / typography | captured | Haas | gsap, scrollTrigger, lenis, video x14 | Full-bleed video work on black, Neue Haas, GSAP + ScrollTrigger + Lenis detected. | Motion-identity studio: type and motion carry the brand. | [top](shots/studiodumbar-a.jpg) · [scroll](shots/studiodumbar-b.jpg) · [mobile](shots/studiodumbar-m.jpg) |
| 14 | [experimentaljetset.nl](https://www.experimentaljetset.nl) | Typography-led studio | captured | courier-std, helvetica-neue-lt-pro | nuxt | Swiss archive layout, Helvetica + Courier, single words ('time', 'word', 'space') placed on a white field beside black-and-white photography. | Typographic purity and the grid as a visible system. Mono for metadata. | [top](shots/experimentaljetset-a.jpg) · [scroll](shots/experimentaljetset-b.jpg) · [mobile](shots/experimentaljetset-m.jpg) |
| 15 | [manualcreative.com](https://manualcreative.com) | Branding studio | captured | ABCOracle-797018b588059137, ABCOtto-478c268553af3f8b | video x6, custom cursor? | Large serif-like statement (ABC Oracle) on off-white, very little else at the top. | A plain-language positioning sentence at display size. | [top](shots/manual-a.jpg) · [scroll](shots/manual-b.jpg) · [mobile](shots/manual-m.jpg) |
| 16 | [lopezdesign.com](https://www.lopezdesign.com) | Indian design studio | captured | Open Sans, acumin-pro, FiraSans-Light, FiraSans-SemiBold | video x7, custom cursor? | Indian branding studio. Black video hero, Acumin + Fira Sans; video unavailable in headless. | Local reference point: video-led and dark, fairly conventional structure. | [top](shots/lopez-a.jpg) · [scroll](shots/lopez-b.jpg) · [mobile](shots/lopez-m.jpg) |
| 17 | [elephantdesign.com](https://www.elephantdesign.com) | Indian design studio | captured | Open Sans, Syne | video x4 | Indian studio. Dark navy hero with a video that failed to play in headless, Syne display font. | Another Indian studio relying on video; when it fails the hero is empty. Our hero must work without media autoplay. | [top](shots/elephant-a.jpg) · [scroll](shots/elephant-b.jpg) · [mobile](shots/elephant-m.jpg) |
| 18 | [bruno-simon.com](https://bruno-simon.com) | Portfolio / WebGL | captured | Amatic SC, Nunito, Pally-Medium | three, canvas | Full WebGL game world (three.js) at load. | The portfolio as a toy. Memorable, but the 3D is the product; not transferable to a services business. | [top](shots/brunosimon-a.jpg) · [scroll](shots/brunosimon-b.jpg) |
| 19 | [dennissnellenberg.com](https://dennissnellenberg.com) | Portfolio | captured | Dennis Sans | gsap, scrollTrigger, locomotive, barba | Huge marquee name crossing a portrait, small pill badges, GSAP + ScrollTrigger + Locomotive + Barba detected. | Marquee type plus portrait is now a widely copied template; avoid. | [top](shots/snellenberg-a.jpg) · [scroll](shots/snellenberg-b.jpg) · [mobile](shots/snellenberg-m.jpg) |
| 20 | [olivierlarose.com](https://olivierlarose.com) | Portfolio | captured | PP Editorial New, Great Vibes, PP Supply Mono, PP Mondwest | lenis | Centred all-caps display serif with ornamental star glyphs, tiny corner metadata in mono. | Typographic ornament as identity; corner metadata framing the page like a printed sheet. | [top](shots/olivierlarose-a.jpg) · [scroll](shots/olivierlarose-b.jpg) · [mobile](shots/olivierlarose-m.jpg) |
| 21 | [rauno.me](https://rauno.me) | Portfolio / minimal | captured | X | next | Light grey field, white card with a big two-colour sentence bio overlapping a bright yellow circle, a pointer-following crosshair. Very small site chrome. | Personality from one bold colour shape and a well-set sentence. Proof that minimal can still be memorable. | [top](shots/rauno-a.jpg) · [scroll](shots/rauno-b.jpg) · [mobile](shots/rauno-m.jpg) |
| 22 | [robin-noguier.com](https://www.robin-noguier.com) | Portfolio / WebGL | captured | eksell_rm_large, silka_rm, eksell_rm_small | next, canvas | Black, oversized serif word ('Fun'), 3D-tilted project card (WebGL canvas), vertical project index. | Big serif word + one tilted media plane: memorable, but needs a single strong image per project. | [top](shots/noguier-a.jpg) · [scroll](shots/noguier-b.jpg) · [mobile](shots/noguier-m.jpg) |
| 23 | [igloo.inc](https://igloo.inc) | Experimental WebGL | captured | — | three | Loading state on a grey field at capture time. | Heavy WebGL experience; not observable headlessly beyond the loader. | [top](shots/igloo-a.jpg) · [scroll](shots/igloo-b.jpg) |
| 24 | [messenger.abeto.co](https://messenger.abeto.co) | Experimental WebGL | captured | — | three | WebGL scene loading (white/teal shapes) at capture time. | Interactive 3D storytelling; first frame was mostly loading. | [top](shots/abeto-a.jpg) · [scroll](shots/abeto-b.jpg) |
| 25 | [spline.design](https://spline.design) | 3D tool / SaaS | captured | Spline Sans, Geist, Geist Mono | three, next, canvas, custom cursor? | Black SaaS hero, Spline Sans + Geist + Geist Mono, three.js canvases, prompt box UI. | Product UI as the hero; mono for technical labels. | [top](shots/spline-a.jpg) · [scroll](shots/spline-b.jpg) · [mobile](shots/spline-m.jpg) |
| 26 | [shopify.com/editions](https://www.shopify.com/editions) | Interactive storytelling / SaaS | captured | Inter-Variable | three, canvas, custom cursor? | A single short line on a grey field at capture time (intro animation). | Editions sites stage a sequence; not observable in a still. | [top](shots/shopifyeditions-a.jpg) · [scroll](shots/shopifyeditions-b.jpg) |
| 27 | [jacquemus.com](https://www.jacquemus.com) | Luxury fashion | blocked (bot check) | — | — | Blocked automated access (page body shows a blocked notice). Not assessed. |  | [top](shots/jacquemus-a.jpg) · [scroll](shots/jacquemus-b.jpg) · [mobile](shots/jacquemus-m.jpg) |
| 28 | [bottegaveneta.com](https://www.bottegaveneta.com) | Luxury fashion | blocked (bot check) | — | — | Access Denied (Akamai) to headless browser. Not assessed. |  | [top](shots/bottega-a.jpg) · [scroll](shots/bottega-b.jpg) · [mobile](shots/bottega-m.jpg) |
| 29 | [therow.com](https://www.therow.com) | Luxury fashion | captured | Basic Commercial | shopify | Black-and-white full-bleed portrait, tiny navigation, Basic Commercial, Shopify. Very little type. | Photography quality is the entire brand. One subject, one tone, huge scale. | [top](shots/therow-a.jpg) · [scroll](shots/therow-b.jpg) |
| 30 | [lemaire.fr](https://www.lemaire.fr) | Luxury fashion | captured | BrownStd, GaramondPremrPro | shopify, custom cursor? | Two-up full-bleed street photography with tiny 'After hours' caption, Brown + Garamond, Shopify. | Editorial diptychs; caption small, image large. Good model for ATELIER 09 art direction. | [top](shots/lemaire-a.jpg) · [scroll](shots/lemaire-b.jpg) · [mobile](shots/lemaire-m.jpg) |
| 31 | [toteme-studio.com](https://www.toteme-studio.com) | Luxury fashion | captured | Toteme Sans | shopify | Split hero: close portrait + product detail, custom Toteme Sans; cookie dialog over the hero. | Product-and-person pairing. Note how consent dialogs dominate first impressions on EU sites. | [top](shots/toteme-a.jpg) · [scroll](shots/toteme-b.jpg) · [mobile](shots/toteme-m.jpg) |
| 32 | [ssense.com](https://www.ssense.com) | Premium e-commerce | blocked (bot check) | — | — | Cloudflare bot verification. Not assessed. |  | [top](shots/ssense-a.jpg) · [scroll](shots/ssense-b.jpg) · [mobile](shots/ssense-m.jpg) |
| 33 | [acnestudios.com](https://www.acnestudios.com) | Luxury fashion | captured | Helvetica Now Text, Helvetica Now Micro | — | Two full-height fashion portraits behind a giant wordmark, Helvetica Now; consent dialog. | Wordmark over image at full width. | [top](shots/acne-a.jpg) · [scroll](shots/acne-b.jpg) |
| 34 | [aesop.com](https://www.aesop.com) | Premium e-commerce | blocked (bot check) | — | — | Cloudflare bot verification. Not assessed. |  | [top](shots/aesop-a.jpg) · [scroll](shots/aesop-b.jpg) · [mobile](shots/aesop-m.jpg) |
| 35 | [byredo.com](https://www.byredo.com) | Premium e-commerce | captured | byredoSans | next, video x1, custom cursor? | Wordmark centred over a dark atmospheric photo, custom sans. | Mood photography with a single centred mark. | [top](shots/byredo-a.jpg) · [scroll](shots/byredo-b.jpg) · [mobile](shots/byredo-m.jpg) |
| 36 | [teenage.engineering](https://teenage.engineering) | Product / e-commerce | captured | te-20 | — | Grid of white embossed 3D-rendered objects in numbered cells (an advent calendar), tiny icon navigation, proprietary type. | The grid as a playful object system; numbering as interface. Closest in spirit to a 'pixel/cell' idea. | [top](shots/teenage-a.jpg) · [scroll](shots/teenage-b.jpg) · [mobile](shots/teenage-m.jpg) |
| 37 | [nothing.tech](https://nothing.tech) | Product / technology | captured | Geist Variable, Geist Mono Variable, NType82-Regular, Ndot-Regular | lenis, custom cursor? | Monochrome product macro photography, Geist + NType82 + Ndot (dot-matrix display face), Lenis, custom cursor; region dialog. | A dot-matrix face as brand signature. Pixel language works when it is crafted, not retro. | [top](shots/nothing-a.jpg) · [scroll](shots/nothing-b.jpg) |
| 38 | [framacph.com](https://framacph.com) | Premium e-commerce / interiors | captured | Univers | shopify, custom cursor? | Product grid on warm grey, Univers; shipping-destination modal on load. | Quiet commerce grid; small objects, generous space. | [top](shots/frama-a.jpg) · [scroll](shots/frama-b.jpg) · [mobile](shots/frama-m.jpg) |
| 39 | [hay.com](https://www.hay.com) | Premium e-commerce / interiors | captured | NeueHelvetica55Roman, ITCNewBaskervilleRoman | — | Bold colour-blocked product still life (red + check), Neue Helvetica + New Baskerville. | Colour fields as backdrops for product photography. | [top](shots/hay-a.jpg) · [scroll](shots/hay-b.jpg) · [mobile](shots/hay-m.jpg) |
| 40 | [big.dk](https://big.dk) | Architecture | captured | everett | lenis, custom cursor? | Index of projects as small thumbnails with icon markers and tiny captions, Everett, Lenis. | Index-as-homepage for a large body of work. | [top](shots/big-a.jpg) · [scroll](shots/big-b.jpg) · [mobile](shots/big-m.jpg) |
| 41 | [olsonkundig.com](https://www.olsonkundig.com) | Architecture | captured | InterVariable | video x7 | Dark full-bleed video with a plain-language statement bottom-left, Inter. | Statement + atmosphere; simple and confident. | [top](shots/olsonkundig-a.jpg) · [scroll](shots/olsonkundig-b.jpg) · [mobile](shots/olsonkundig-m.jpg) |
| 42 | [snohetta.com](https://snohetta.com) | Architecture | captured | Dovre | — | Light grey large statement 'Snøhetta is a global transdisciplinary practice...', image strip below, custom Dovre face. | Positioning sentence first, then imagery. | [top](shots/snohetta-a.jpg) · [scroll](shots/snohetta-b.jpg) · [mobile](shots/snohetta-m.jpg) |
| 43 | [johnpawson.com](https://www.johnpawson.com) | Architecture / minimal | captured | Univers Next Pro | — | Almost empty white field, pale architectural image, tiny nav, Univers Next. | Minimalism as identity; would read as empty for our audience. | [top](shots/pawson-a.jpg) · [scroll](shots/pawson-b.jpg) · [mobile](shots/pawson-m.jpg) |
| 44 | [studiomumbai.com](https://www.studiomumbai.com) | Indian architecture | captured | — | — | White page with a single satellite image of Mumbai and red address text. | Radical restraint from an Indian practice; place as identity. | [top](shots/studiomumbai-a.jpg) · [scroll](shots/studiomumbai-b.jpg) · [mobile](shots/studiomumbai-m.jpg) |
| 45 | [linear.app](https://linear.app) | SaaS | captured | — | custom cursor? | Dark UI, sentence-case headline, real product UI as the hero image; scrolled view shows a customer-logo strip and a bold mixed-weight sentence. | Show the real product as the hero picture. Two-tone sentence (bold lead, grey continuation) is a strong typographic device. | [top](shots/linear-a.jpg) · [scroll](shots/linear-b.jpg) · [mobile](shots/linear-m.jpg) |
| 46 | [vercel.com](https://vercel.com) | SaaS | captured | Geist Mono, GeistSans | canvas, custom cursor? | White, single black triangle as the hero graphic, tiny Geist type, logo strip at the bottom of the first screen. | One geometric mark as the picture; extreme restraint backed by a precise grid. | [top](shots/vercel-a.jpg) · [scroll](shots/vercel-b.jpg) · [mobile](shots/vercel-m.jpg) |
| 47 | [stripe.com](https://stripe.com) | SaaS / fintech | captured | sohne-var, SourceCodePro | three, next, canvas | Animated colour ribbon (gradient) on the right, two-tone headline, logo strip. | The animated gradient is iconic but heavily imitated; avoid. | [top](shots/stripe-a.jpg) · [scroll](shots/stripe-b.jpg) · [mobile](shots/stripe-m.jpg) |
| 48 | [framer.com](https://www.framer.com) | SaaS / site builder | captured | GT Walsheim Medium, Input Mono Regular, Inter, Inter Variable | video x1 | Black, all-caps condensed display headline, glowing chat input box (AI builder). | Condensed caps display + product UI. Shows how fast agency/SaaS sites converge on dark + glow. | [top](shots/framer-a.jpg) · [scroll](shots/framer-b.jpg) |
| 49 | [raycast.com](https://www.raycast.com) | SaaS | captured | Inter, GeistMono, jetBrainsMono | three, canvas, custom cursor? | Dark, centred headline, a download button, small mono meta under it. | Clean, conventional SaaS layout. | [top](shots/raycast-a.jpg) · [scroll](shots/raycast-b.jpg) · [mobile](shots/raycast-m.jpg) |
| 50 | [itsnicethat.com](https://www.itsnicethat.com) | Editorial | captured | Bradford, LabilVariable, Labil | video x1, custom cursor? | Editorial header with three mastheads, article cards with thumbnails, cookie bar. | Editorial density; clear content hierarchy. | [top](shots/itsnicethat-a.jpg) · [scroll](shots/itsnicethat-b.jpg) · [mobile](shots/itsnicethat-m.jpg) |
| 51 | [kinfolk.com](https://www.kinfolk.com) | Editorial / lifestyle | captured | Kinfolk-Sans, Kinfolk-Serif-Deck, Kinfolk-Serif-Display, Kinfolk-Serif-Text | lenis, barba, video x2 | Centred serif 'Issue 61 The Play Issue' over a single magazine cover image, lots of white. | Magazine-cover logic: one object, centred, generous margins. | [top](shots/kinfolk-a.jpg) · [scroll](shots/kinfolk-b.jpg) · [mobile](shots/kinfolk-m.jpg) |
| 52 | [pudding.cool](https://pudding.cool) | Interactive storytelling | captured | Atlas Grotesk, Atlas Typewriter, Gooper SemiCondensed | — | Illustrated editorial grid of stories, Atlas Grotesk + Atlas Typewriter + Gooper SemiCondensed. | Each story has its own visual; a strong system holds them together. Good model for showing five different concept sites. | [top](shots/pudding-a.jpg) · [scroll](shots/pudding-b.jpg) · [mobile](shots/pudding-m.jpg) |
| 53 | [readcereal.com](https://www.readcereal.com) | Editorial / travel | captured | adobe-text-pro, NeueHaasUnicaPro-Regular | next | Showed a client-side application error in our capture. | Not assessed. | [top](shots/cereal-a.jpg) · [scroll](shots/cereal-b.jpg) · [mobile](shots/cereal-m.jpg) |
| 54 | [polestar.com](https://www.polestar.com) | Automotive | captured | Polestar Unica | — | Region selector + consent dialog; Polestar Unica. | Not assessed beyond the gate. | [top](shots/polestar-a.jpg) · [scroll](shots/polestar-b.jpg) · [mobile](shots/polestar-m.jpg) |
| 55 | [porsche.com/international](https://www.porsche.com/international/) | Automotive | captured | Porsche Next | video x1 | Full-bleed dark car image, large light sans headline bottom-left. | Classic automotive hero. | [top](shots/porsche-a.jpg) · [scroll](shots/porsche-b.jpg) · [mobile](shots/porsche-m.jpg) |
| 56 | [apple.com/airpods-pro](https://www.apple.com/airpods-pro/) | Product storytelling | captured | SF Pro Display, SF Pro Text, SF Pro Icons | video x16 | White, isolated product render, large two-line headline bottom-left, sticky sub-nav with Buy; scrolled view shows a dancer silhouette with a sound halo. | Product storytelling in chapters; one claim per screen. | [top](shots/airpods-a.jpg) · [scroll](shots/airpods-b.jpg) · [mobile](shots/airpods-m.jpg) |
| 57 | [leica-camera.com](https://leica-camera.com) | Product / premium | captured | Outfit | custom cursor? | Full-bleed product-in-hand photograph, big sans headline, pill selectors, consent dialog. | Product in use, photographed beautifully, beats isolated product shots. | [top](shots/leica-a.jpg) · [scroll](shots/leica-b.jpg) · [mobile](shots/leica-m.jpg) |
| 58 | [noma.dk](https://noma.dk) | Restaurant | captured | Reckless-Neue, Reckless, Roobert | video x1 | Dark green field, small 'Copenhagen 2026-2027 / Book a table' in the lower left, newsletter form; consent bar. | Restaurant site reduced to one action: reservations. | [top](shots/noma-a.jpg) · [scroll](shots/noma-b.jpg) · [mobile](shots/noma-m.jpg) |
| 59 | [aman.com](https://www.aman.com) | Hospitality | captured | Lyon Display Web, Lyon Text Web, WhitneySSm | — | Consent dialog over a video player that failed headlessly. | Not assessed beyond the gate. | [top](shots/aman-a.jpg) · [scroll](shots/aman-b.jpg) · [mobile](shots/aman-m.jpg) |
| 60 | [acehotel.com](https://acehotel.com) | Hospitality | blocked (bot check) | — | — | Cloudflare bot verification. Not assessed. |  | [top](shots/acehotel-a.jpg) · [scroll](shots/acehotel-b.jpg) · [mobile](shots/acehotel-m.jpg) |
| 61 | [indianaccent.com](https://www.indianaccent.com) | Indian restaurant | captured | futura-lt-w01-light | — | Indian restaurant group. Cream page, centred logo, one large evening photograph of the restaurant, city links, Futura. | Typical Indian hospitality site: one image, little information. Our concept Solène Table already does more (menu, hours, request). | [top](shots/indianaccent-a.jpg) · [scroll](shots/indianaccent-b.jpg) · [mobile](shots/indianaccent-m.jpg) |
| 62 | [elevenmadisonpark.com](https://www.elevenmadisonpark.com) | Restaurant | captured | Inter Tight, EB Garamond, nobel, plantin | — | Grey field, centred logotype, centred single dish photographed from above in a white plate. | Hospitality restraint; one perfect image. | [top](shots/emp-a.jpg) · [scroll](shots/emp-b.jpg) · [mobile](shots/emp-m.jpg) |
| 63 | [neal.fun](https://neal.fun) | Playful interactive | blocked (bot check) | — | — | Cloudflare bot verification. Not assessed. |  | [top](shots/nealfun-a.jpg) · [scroll](shots/nealfun-b.jpg) · [mobile](shots/nealfun-m.jpg) |
| 64 | [klim.co.nz](https://klim.co.nz) | Type foundry / typography | captured | SOEHNE, SOEHNE_IKON | canvas, video x1 | A full-bleed flat orange-red colour field, tiny nav. | A single flat colour field as a confident first screen. | [top](shots/klim-a.jpg) · [scroll](shots/klim-b.jpg) · [mobile](shots/klim-m.jpg) |
| 65 | [fontshare.com](https://www.fontshare.com) | Type foundry (Indian Type Foundry) | captured | Passenger-Sans, _Satoshi_Variable, _General_Sans_Variable, _Switzer_Variable | — | Pale yellow app UI, giant 'Satoshi' specimen in a list of fonts. Licence page read in full (ITF FFL 2.0). | Free for commercial use and self-hosting, but forbids subsetting/format conversion and handing fonts to third parties (agencies, contractors). Awkward for an agency that builds sites for clients. | [top](shots/fontshare-a.jpg) · [scroll](shots/fontshare-b.jpg) · [mobile](shots/fontshare-m.jpg) |
| 66 | [pangrampangram.com](https://pangrampangram.com) | Type foundry / typography | captured | Neue Montreal, altera-carve-semibold, neue-gstaad-normal-bold | shopify | Large specimen cards: a display serif ('Altera') over a patterned illustration, then a landscape photo behind a heavy grotesk ('Neue Gstaad'). Neue Montreal for UI. | Type specimens as hero imagery; commercial licences (paid per use) rule them out for a client-site toolkit. | [top](shots/pangram-a.jpg) · [scroll](shots/pangram-b.jpg) · [mobile](shots/pangram-m.jpg) |
| 67 | [indiantypefoundry.com](https://www.indiantypefoundry.com) | Indian type foundry | captured | Begum-Regular, Begum-Bold, Caravel-Light, Caravel-Medium | gsap | Grey page with visible vertical grid lines, a large serif sentence with underlined links ('fonts for Indian and Latin scripts'), specimen carousel below. Loads many of its own families (Begum, Caravel, Kohinoor, Duplet). | An Indian foundry's own site shows the visible grid + editorial serif voice. Its Indic-script families are a future option for bilingual client sites (commercial licences). | [top](shots/itf-a.jpg) · [scroll](shots/itf-b.jpg) · [mobile](shots/itf-m.jpg) |

Tech-signal caveat: a "custom cursor?" flag means the page has an element with "cursor" in its class name, which is often but not always a custom cursor.

## Phase 2 — technique analysis

### A. Typography

**What the strongest sites do**
- **They own a typeface, or use one with a clear voice.**
  - Commissioned or proprietary families carry the brand: Koto (gtKotoheim + mono), Collins (Graphik + Portrait), Nothing (Ndot dot-matrix), Teenage Engineering, Snøhetta (Dovre), Toteme, Byredo, Polestar.
  - This is the single most common trait of the memorable sites.
  - The affordable equivalent is a distinctive open-licence family used with conviction, ideally one with an axis we can animate.
- **They use one display gesture and keep everything else quiet.**
  - Instrument sets its wordmark edge to edge. Snellenberg uses a marquee name. Noguier uses a single serif word ("Fun"). Olivier Larose uses an ornamented serif stack.
  - The body type underneath is always plain.
- **They write in sentences, not slogans.** Manual, Snøhetta, Olson Kundig, 14islands, ITF and Rauno open with a full plain-language sentence at display size. Linear sets a bold lead in a sentence and lets it continue in grey (two-tone). This suits PixelForge, whose customers need to understand the offer in one read.
- **Mono is used as a technical voice.**
  - Seen as the second family at Lusion, Spline, Koto, Experimental Jetset (Courier), The Pudding (Atlas Typewriter), Vercel (Geist Mono) and Nothing (Geist Mono).
  - It is used only for metadata: numbers, labels, coordinates.

**Pairings observed (loaded font families)**
- Grotesk + serif: Graphik + Portrait (Collins), Brown + Garamond (Lemaire), Neue Helvetica + New Baskerville (HAY), Neue Haas Unica + Adobe Text (Cereal), Instrument Sans + Serif (Instrument).
- Grotesk + mono: Aeonik + IBM Plex Mono (Lusion), Geist + Geist Mono (Spline, Nothing), Atlas Grotesk + Atlas Typewriter (The Pudding), Helvetica + Courier (Experimental Jetset).
- Single family: Suisse Intl (Cuberto), Toteme Sans, Everett (BIG), Inter (Olson Kundig), Univers (Frama, John Pawson).

**Kinetic and variable type**
- Observed in the DOM:
  - Split-text spans at Lusion.
  - GSAP + ScrollTrigger at Pentagram, Studio Dumbar, Dennis Snellenberg and Dogstudio.
- Inferred, not seen moving: line-mask reveals and scroll-scrubbed type are the norm at this tier.
- Variable width and weight axes animated on interaction are rarer. We found no captured site doing it on its headline, which makes it an opportunity rather than a trend to follow.

**Scale and rhythm**
- Display sizes measured on h1 elements ranged from 36 px (Lusion) to 216 px (Snellenberg).
- The memorable ones commit to a single huge size and use generous negative tracking (about -0.03 to -0.05 em) with line-height below 0.9.

**Licensing findings (verified from licence texts)**

| Source | Commercial web use | Self-host | Subset / convert | Give to clients / contractors | Fit for an agency |
|---|---|---|---|---|---|
| SIL OFL 1.1 (Google Fonts, Fontsource) | Yes | Yes | Yes (modified versions allowed; Reserved Font Names may not be reused for them) | Yes, if the licence text ships with the font files | Excellent |
| ITF Free Font License 2.0 (Fontshare closed-source fonts) | Yes | Yes | **No** (s.02 lists subsetting and format conversion as forbidden modifications) | **No** (s.02: "may not provide the Font Software directly to external designers, agencies, contractors"; each party must obtain its own copy) | Workable for our own site, awkward for every client site we build |
| Commercial foundries (Klim, Pangram Pangram, ITF retail, Commercial Type) | Paid licence per site or traffic tier | Per licence | Per licence | Client buys their own | Use only when a client budget allows |

**Recommendation.** Build the PixelForge identity on OFL families, so the same toolkit can ship to clients without licence friction. The prototype uses:
- **Archivo** (Omnibus-Type, OFL), variable weight 100 to 900 and **width 62 to 125%**. The width axis is the brand's signature move, used in the headlines, the service index and the footer wordmark.
- **Newsreader Italic** (Production Type, OFL), for warm editorial asides inside headlines and for the principles list.
- **JetBrains Mono** (JetBrains, OFL), only for labels and numbering.

### B. Layout and composition

- **Work-first first screens beat statement-only ones for trust.**
  - Pentagram, Linear, Leica and The Row put the real thing (project, product, photograph) in the first screen.
  - Basic/Dept, Pawson and Obys show almost nothing above the fold. That works for famous studios and reads as empty for an unknown one.
- **Index layouts for many items.**
  - BIG (thumbnail index) and Plinth Architects (our own concept) show that a numbered list with previews scales better than card grids.
  - Pentagram's "We design [x] for [y]" sentence filter is the cleverest service index we saw.
- **Asymmetric 12-column grids with a narrow label column.**
  - Experimental Jetset, ITF and Snøhetta keep a thin left column for small labels and push content right.
  - This gives an editorial rhythm without cards.
- **Full-bleed colour fields.** Klim (flat orange-red), HAY (colour-blocked product), noma (deep green). One flat field per section reads as confident. Gradients read as SaaS (Stripe, Framer).
- **Horizontal sequences.** The Pudding's grid of individually art-directed stories shows how to present different projects under one system. A pinned horizontal scroller (inferred common at award tier) works on desktop. On phones it must become a normal vertical list.
- **Combinations that work:**
  - A narrow label column, a statement at display size and one large media frame (14islands, Snøhetta, Olson Kundig).
  - A numbered index with a hover preview.
  - Flat colour bands that alternate light, bone and charcoal.
- **Combinations to avoid:**
  - Bento grids together with cards together with gradient blobs. This is the current SaaS default and is indistinguishable.
  - A marquee name over a portrait (now a template).
  - Borders around every block (the old PixelForge site's main problem).

### C. Photography and visual assets

- **The best imagery observed is consistent in tone, not just high resolution.**
  - The Row uses black-and-white portrait. Lemaire uses dusk street photography. Leica shows the product in use. EMP shows one dish from above on a grey field.
  - Each brand picks one light, one palette and one distance, and never mixes them.
- **Product-in-use beats product-on-white for small businesses.** Leica vs the AirPods render: the render works only for Apple-level product design.
- **Masks and crops.** Toteme's split (portrait and product detail) and Lemaire's diptych are simple, repeatable crops a small business can actually reproduce with a phone and good light.
- **For PixelForge specifically: the strongest legitimate imagery we own is our work.**
  - The five concept sites are original, fully functional and already licensed.
  - Screenshots of them, captured at 2x and served as responsive WebP, are the prototype's main imagery: the hero canvas, the service previews, the work panels and the ATELIER 09 flow.
  - This also removes the stock-photo look entirely.
- **Asset sources (licences read 3 December 2026):**
  - **Unsplash:**
    - Free for commercial use; no attribution needed (appreciated).
    - Not allowed: selling images without significant modification, or compiling them into a competing service.
    - The licence page says nothing about identifiable people or trademarks. Releases are not guaranteed, so avoid recognisable faces and logos in commercial client work.
  - **Pexels:**
    - Free for commercial use; no attribution.
    - Explicitly forbids implying endorsement by people or brands shown, using images in trademarks, or showing identifiable people in a bad light.
  - **Adobe Stock and similar:** paid licences with releases. Use them when a client needs guaranteed model or property releases.
  - **Commissioned photography:**
    - The real long-term answer for client sites. Shoot their own shop, staff and products in one consistent light.
    - For PixelForge's own site, commission a half-day shoot of the studio's process (hands, screens, sketches, phones in use) once it has real projects.
- **Integrity issue in the current production site, found during this research.**
  - Eight images from the original ZIP were AI-generated and carried a visible generator watermark.
  - In the earlier rebuild, those watermarks were cropped out. The new brief forbids this ("Do not crop out watermarks"), and we agree it was the wrong call.
  - The affected files are `a9-hero`, `a9-women-trench`, `a9-men-overcoat`, `a9-tote-travertine`, `st-breakfast`, `vd-console`, `kr-set-stone` and `rn-studio-desk`.
  - They are still used on the production homepage and in the concept demos. **The prototype does not use them anywhere**: the capture script hides any element showing them and verified that none were visible in any screenshot.
  - Replacing them in production should be the first item of the implementation plan, after approval.

### D. Motion and animation

Observed library use among captured sites:
- **GSAP:** Pentagram, Studio Dumbar, Snellenberg, Dogstudio. **ScrollTrigger:** Studio Dumbar and Snellenberg.
- **Lenis smooth scroll:** 14islands, Cuberto, Studio Dumbar, Nothing, BIG. **Locomotive Scroll:** Snellenberg.
- **Barba page transitions:** Snellenberg.

GSAP (including ScrollTrigger and SplitText) is now free for commercial use under Webflow's standard licence. The one restriction is building a competing no-code animation tool.

**Recommendations**
- **Use sparingly, one signature per section.**
  - The hero canvas.
  - Width-axis type that responds to scroll or hover.
  - One scroll-linked text reveal in the studio section.
  - One pinned horizontal sequence for the work.
  - Everything else (accordions, panels, reveals) uses short, quiet transitions with one shared easing curve.
- **Native scroll, no smooth-scroll hijack.**
  - Lenis and Locomotive are common at award tier but change scroll physics and can fight assistive technology and low-end Android devices. Our market is mostly phones on mobile data.
  - The prototype uses native scrolling with `scroll-padding` for anchors.
- **Framer Motion over GSAP for this site.**
  - The site is React. Framer Motion already covers scroll-linked values, presence animations and reduced-motion handling through `MotionConfig`.
  - Adding GSAP (about 25 KB gzipped core plus plugins) would duplicate that.
  - GSAP remains a good choice if the full site later needs complex timelines.
- **Avoid:**
  - Preloaders: Obys, Lusion, Igloo and Abeto all showed loaders in our first frame.
  - Custom cursors that replace the system cursor.
  - Magnetic buttons on every button.
  - Marquee text.
  - Letter-by-letter scrambles.
  - Any animation that blocks reading the headline.

### E. 3D and interactive experiences

- **WebGL at full screen is the product for Active Theory, Lusion, Bruno Simon, Igloo and Abeto.** In our software-rendered capture, every one of them showed a loader or a "browser not supported" message. Real phones on Indian mobile networks will see the same delay, and some will see the failure.
- **3D works as identity only when it means something.**
  - Teenage Engineering's embossed object grid and Nothing's dot-matrix are product-language, not decoration.
  - The current PixelForge arch is a generic voxel sculpture. It says "3D studio" rather than "we build websites that bring customers".
- **Decision: replace the 3D arch with a non-3D signature.**
  - The prototype's hero is a 2D canvas, the **Forge**. A real concept site appears as coarse pixels. Moving the pointer (or dragging a finger) heats the pixels with an ember edge and refines them into the finished page; they cool back slowly. Choosing another concept re-forges the grid in a wave.
  - It shows the offer literally (rough to finished), uses real work as its image, needs no WebGL, costs no extra library, and draws nothing when idle.
  - Under reduced motion it shows the finished page, static.
- **When 3D would be justified later:** a client product configurator (KRONOS-type electronics) or furniture viewer, built with React Three Fiber and Drei and lazy-loaded on that page only.

### F. Navigation and interaction

- **Minimal top bars are universal.**
  - Four links plus one action is the norm: Linear, Raycast, Cuberto.
  - Hiding on scroll-down and returning on scroll-up keeps the page clean without losing navigation.
- **Full-screen mobile menus with big type** (Collins, Cuberto, Pentagram mobile) are expected at this tier. The menu must close on Escape and on link selection, and return focus to its button.
- **Interactive service index.** A numbered list whose rows expand (not separate pages) and preview the work on hover is the best fit for five services. Pentagram's sentence filter is a future option.
- **Contact.**
  - Most agency sites end in a mailto link or a long form.
  - For PixelForge's audience, the strongest pattern is a short form that produces a clear brief and sends it through the visitor's own WhatsApp or email.
  - No backend is needed; it is honest about what happens and it fits how Indian small businesses already communicate.
- **Purpose test applied to every interaction in the prototype:**
  - Each one either shows the work (canvas, previews, viewer, ATELIER flow) or moves the visitor towards an enquiry (service CTAs, contact form).
  - The single exception is the footer wordmark, a small brand flourish that does nothing until hovered.

## What combines well, and what to avoid

| Works together | Why |
|---|---|
| Variable grotesk display + italic serif aside + mono labels | Three clear voices (statement, warmth, precision) without competing |
| Flat paper / bone / charcoal bands + one hot accent | Sections differ in tone without boxes or borders |
| Real work as imagery + honest "concept" labelling | Credibility without invented clients |
| One signature motion per section + shared easing | Feels designed, not busy |
| Native scroll + scroll-linked effects + pinned sequence on desktop only | Rich on desktop, plain and fast on phones |

| Avoid | Why |
|---|---|
| WebGL hero + preloader | Empty first screen on mid-range phones, and on failure |
| Smooth-scroll hijacking + custom cursor + magnetic everything | Fights users and assistive technology; reads as template |
| Dark UI + glow + gradient blobs | The current SaaS/agency default (Framer, Spline, Stripe-style) |
| Marquee names, bento grids, card grids with borders | Already generic, and the old site's main weakness |
| Stock lifestyle photos of laptops and handshakes | Instantly generic; undermines "designed, not templated" |
