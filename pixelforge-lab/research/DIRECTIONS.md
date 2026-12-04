# PixelForge — three creative directions

All three answer the same brief: a small design and development studio selling websites to small and medium-sized Indian businesses. These businesses are practical, price-aware, phone-first and used to doing business on WhatsApp. They have often been burned by template sites, and many have never commissioned design before. Whatever the identity, it has to earn their trust quickly and show them, concretely, what they would get.

Site numbers below refer to the reference table in `RESEARCH.md`.

---

## Direction A — "Atelier" (premium editorial)

**Concept.** PixelForge as a quiet editorial house. The site reads like a design magazine, and the work is presented as features.

- **Mood:** calm, cultured, unhurried. Ivory paper, ink, warm stone.
- **Type:** a high-contrast display serif (for example Newsreader display or Fraunces at high optical size, both OFL), with a neutral grotesk for text. Small caps for labels.
- **Colour:** ivory `#F4F0E8`, ink `#191714`, stone `#A3927B`, one muted terracotta for links.
- **Layout:** magazine spreads, large margins, image-led two-column compositions, captions under images, generous whitespace.
- **Imagery:** commissioned editorial photography of craft and materials. Until that exists, licensed still life in one warm palette.
- **Hero:** a full-bleed editorial photograph with a serif headline set across it, and a feature-style caption.
- **Motion:** slow fades, line-mask headline reveals, gentle parallax on images.
- **3D:** none.
- **Supported by:** Collins (5), Lemaire (30), Kinfolk (51), The Row (29), Manual (15), Snøhetta (42).

| Advantages | Disadvantages |
|---|---|
| Elegant; easy to maintain; very fast | **Closest to what we have now** (Instrument Serif on ivory), which the brief asks us to move beyond |
| Flatters fashion and hospitality clients | Depends on photography PixelForge does not yet own |
|  | Reads as "luxury agency", which can intimidate a kirana owner or a clinic; says little about technology |

- **Complexity:** low.
- **Performance risk:** low; image weight is the only risk.
- **Customer fit:** strong for boutiques and restaurants, weak for trades, clinics and electronics retailers.

---

## Direction B — "The Forge" (precision workshop) — recommended

**Concept.** PixelForge as a workshop where websites are made: precise, hands-on and proud of the craft. The name finally means something. Pixels (the raw material) are forged into working sites (the product). The identity is built from a grid of square cells, a variable grotesk that literally changes width, and one hot ember colour used like a heated edge.

- **Mood:** confident, warm, exact, a little playful. Engineering drawing paper, graphite, a forge glow.
- **Type (all OFL):**
  - **Archivo** variable, weight 100 to 900 and width 62 to 125%. Expanded and heavy for statements. Width animates on scroll, hover and load as the brand's signature.
  - **Newsreader Italic** for warm, human asides inside headlines ("*for a living*", "*No surprises*").
  - **JetBrains Mono** only for numbers and labels.
- **Colour:**
  - Paper `#F1EFEA`, bone `#E7E3DA`, ink `#131211`, graphite `#55524C`, kiln `#191715`.
  - Ember `#FF4F1A` as the only accent: a heat signal, never large areas of body text.
- **Layout:**
  - A 12-column asymmetric grid with a narrow label column.
  - Statements at display size; numbered indexes instead of cards.
  - Flat full-bleed bands (paper, bone, kiln) to separate chapters. No borders around blocks, only rules.
- **Imagery:**
  - The work itself. Five fully built concept sites, captured at 2x, shown in browser and phone frames, in the hero canvas and in a full-page viewer.
  - Later: commissioned process photography (hands, phones, screens) in the same warm daylight.
- **Hero:**
  - A three-line headline: "Websites / that work / *for a living.*"
  - Beside it, on a dark stage, a real concept site shown sharp in browser and phone frames. Each concept is forged in from pixels in about a second, with a molten front, then stays fully clear. Five concepts cycle; the stage tilts slightly toward the pointer.
  - (Revision 1: the first version kept the page pixelated until the pointer refined it; feedback was that visitors should be impressed, not decoding the image.)
- **Motion:**
  - Width-axis type.
  - A scroll-linked reading reveal (studio).
  - A pinned horizontal work sequence on desktop (swipe carousel on phones).
  - A guided four-step product flow (ATELIER 09).
  - Quiet accordions.
  - One easing curve throughout; nothing loops when idle.
- **3D:** none. The canvas does the "make" metaphor better than a 3D object and works on every device.
- **Supported by:**
  - Teenage Engineering (36): cells as interface.
  - Nothing (37): pixel language done with craft.
  - Experimental Jetset (14) and ITF (67): the visible grid.
  - Instrument (11): wordmark at full width.
  - Linear (45) and Pentagram (4): the real work or product as the hero.
  - Lusion (7) and Spline (25): mono as a technical voice.
  - Klim (64): flat colour fields.

| Advantages | Disadvantages |
|---|---|
| Distinctive, and specific to the name | The ember accent must be policed: overused, it turns loud |
| Shows real work immediately, which is the strongest trust signal available without clients | Variable-font animation needs care for performance; done here with CSS `font-variation-settings`, no layout thrash measured |
| Feels technical and crafted at once, so it fits a clinic, an electronics shop and a fashion label equally | The workshop metaphor needs real process photography eventually |
| Fully open-licence type; no 3D, no extra animation library | |

- **Complexity:** medium; one custom canvas component, the rest standard React and Framer Motion.
- **Performance risk:** low to medium. The canvas is the only continuous work; it runs only while something changes and while visible.
- **Customer fit:** the strongest. It speaks to a business owner's practical goals: working, found, ordered from. Its visual sophistication still matches agency-tier sites.

---

## Direction C — "Night Studio" (cinematic immersive)

**Concept.** PixelForge as a cinematic digital studio: a dark, immersive WebGL world where the visitor travels through the services as scenes.

- **Mood:** dramatic, nocturnal, futuristic.
- **Type:** a wide geometric display face (for example Unbounded, OFL) with a light grotesk.
- **Colour:** near-black `#0B0B0E`, cool white, an electric accent (cyan or violet), additive glow.
- **Layout:** full-screen scenes, scroll-driven camera moves, minimal text per screen.
- **Imagery:** real-time 3D, particles and shader backgrounds; the concept sites projected onto 3D planes.
- **Hero:** a full-screen R3F scene (for example a field of pixels assembling into a monitor), with the headline overlaid.
- **Motion:** smooth-scroll hijack (Lenis), GSAP timelines, camera flights, a custom cursor.
- **3D:** central. Three.js / React Three Fiber / Drei with postprocessing.
- **Supported by:** Active Theory (2), Lusion (7), Dogstudio (9), Igloo (23), Abeto (24), Bruno Simon (18).

| Advantages | Disadvantages |
|---|---|
| Spectacular on high-end desktops | In our own capture every comparable site showed a loader or nothing on first paint |
| Award-friendly | Heavy on Indian mid-range phones and mobile data; accessibility and reduced-motion handling are hard to do well |
| | Says "we make experiences", not "we make websites that bring customers"; small-business owners may read it as expensive and not for them |
| | Dark glow aesthetics are already crowded |

- **Complexity:** high.
- **Performance risk:** high. Initial JS around 300 to 500 KB gzipped, GPU-bound.
- **Customer fit:** weak, except for premium tech or entertainment clients.

---

## Comparison

| Criterion | A Atelier | B Forge | C Night Studio |
|---|---|---|---|
| Visual originality | Low–medium (close to current) | **High** | Medium (crowded genre) |
| Commercial credibility | High | **High** | Medium |
| Distinctiveness / tie to the name | Low | **High** | Medium |
| User experience | High | **High** | Medium–low |
| Performance | **High** | High | Low |
| Maintainability | **High** | High | Low |
| Small-business suitability | Medium | **High** | Low |

## Recommendation: Direction B, "The Forge"

- **It is the only direction that turns the name into an idea**: pixels forged into a working site, shown with the visitor's own hand in the first screen.
- **It solves the credibility gap honestly.** The real, working concepts are the imagery, clearly labelled as concepts.
- **It is fast on the phones our customers use**:
  - Production build of the prototype: about 106 KB gzipped JavaScript, no WebGL, no preloader.
  - Measured with 4x CPU throttling on a mid-range phone profile: LCP about 1.1 s, CLS 0.002.
- **It borrows A's discipline** (editorial spacing, an italic serif voice, restraint) without A's sameness, and none of C's risk.

## Design system (as built in the prototype)

**Colour**

| Token | Hex | Use |
|---|---|---|
| paper | `#F1EFEA` | Page ground |
| bone | `#E7E3DA` | Featured-concept band, image grounds |
| ink | `#131211` | Text, primary buttons, footer |
| graphite | `#55524C` | Secondary text (6.8:1 on paper) |
| kiln | `#191715` | "Why" band |
| ember | `#FF4F1A` | Accent: active states, heat, markers. Not for body text on paper (2.9:1) |
| ember-deep | `#B5340B` | Error text (5.3:1 on paper) |

**Type**

| Role | Family | Setting |
|---|---|---|
| Display | Archivo variable | weight 720–800, width 82–125, tracking -0.035 to -0.055 em, line-height 0.82–0.95 |
| Aside | Newsreader Italic | weight 320–380, inside display lines, never on its own as body |
| Body | Archivo | 15–18 px, line-height 1.5, width 100 |
| Label | JetBrains Mono | 10–12 px uppercase, tracking 0.08 em; numbers, section labels, metadata |

**Space and grid**
- Page padding `clamp(20px, 4vw, 56px)`, maximum width 1680 px, 12-column grid with a 3-column label rail on desktop.
- Section spacing `clamp(96px, 12vw, 180px)`.

**Motion principles**
1. One signature per section; everything else is quiet.
2. A single easing curve, `cubic-bezier(0.2, 0.7, 0.1, 1)`, for 0.35 to 1.1 s.
3. Motion explains: it shows making (the hero forge), sequence (process, ATELIER flow) or focus (width change on the active item).
4. Nothing loops while idle; nothing hides the headline; no preloader.
5. `prefers-reduced-motion`:
   - Canvas static on the finished page.
   - Reveals and width animations off.
   - The pinned work sequence becomes a vertical list.
   - Auto-advance off.

**Image art direction**
- Concept screenshots at 2x, top-anchored crops, real states (a selected size, an open bag).
- Browser and phone frames are neutral and thin.
- Future photography: warm daylight, hands and devices in real Indian workplaces, no posed handshakes, no recognisable faces without releases.

**Components** (prototype): Nav, Hero + ForgeShot stage, Studio, Services index, Work sequence + full-page viewer, ATELIER flow, Process, Principles, FAQ, Enquiry, Footer wordmark, mobile sticky bar.
