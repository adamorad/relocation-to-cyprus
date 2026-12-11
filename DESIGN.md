---
version: alpha
name: "RealCy"
description: "Brand kit for realcy.app. Tokens from app/globals.css and a dembrandt scan of the live site on 2026-12-11; guidance below from the live pages and public/brand/."
colors:
  ink: "#0B2145"
  muted: "#506580"
  body: "#1E293B"
  primary: "#087F98"
  primary-hover: "#066D83"
  focus: "#075985"
  sky: "#E8F8FF"
  sky-strong: "#D8F3FC"
  line: "#D9E5EF"
  coral: "#FA794D"
  coral-text: "#C2410C"
  sun: "#FFAE52"
  logo-teal: "#108CA5"
  logo-wave: "#21ABC7"
  surface: "#FFFFFF"
  on-primary: "#FFFFFF"
  footer: "#0F172A"
typography:
  display:
    fontFamily: "Manrope"
    fontSize: "64px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-2.24px"
  display-mobile:
    fontFamily: "Manrope"
    fontSize: "36px"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.9px"
  headline:
    fontFamily: "Manrope"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.8px"
  title:
    fontFamily: "Manrope"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.24px"
  subtitle:
    fontFamily: "Manrope"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Manrope"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.6
  label:
    fontFamily: "Manrope"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
  eyebrow:
    fontFamily: "Manrope"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "2.4px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "40px"
  section: "64px"
  container: "1280px"
rounded:
  sm: "4px"
  field: "12px"
  card: "16px"
  panel: "24px"
  full: "9999px"
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 400ms
    delay: 0ms
    timingFunction: ease
  hover-lift:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  page-crossfade:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
  menu-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: ease-out
components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.body}"
  meta-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
  link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
  link-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-hover}"
  focus-ring:
    backgroundColor: "{colors.focus}"
    width: "2px"
  divider:
    backgroundColor: "{colors.line}"
    height: "1px"
  highlight-panel:
    backgroundColor: "{colors.sky-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  chart-accent:
    backgroundColor: "{colors.coral}"
  accent-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.coral-text}"
  logo-mark:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
  logo-mountain:
    backgroundColor: "{colors.logo-teal}"
  logo-waves:
    backgroundColor: "{colors.logo-wave}"
    rounded: "{rounded.full}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.field}"
    padding: "12px 20px"
    height: "48px"
  button-dark:
    backgroundColor: "{colors.footer}"
    textColor: "{colors.surface}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
    height: "45px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0px 12px 0px 44px"
    height: "48px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px"
  hero-panel:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "40px"
---

# RealCy brand kit

The brand layer for everything made for RealCy: site pages, social posts, ad images, thumbnails, video and slides. Read this first. The tokens in the front matter are the exact values for tools; the prose below is how to use them. It is taken from what is live on realcy.app (`app/globals.css`, `components/ui/`, `components/home/`, `public/brand/`), not invented. When this file and the code disagree, the code wins: fix this file.

Site pages are built from the shared components and templates in [docs/design-system.md](docs/design-system.md). This file does not repeat them.

## The feeling

Calm, sunny and practical. A friendly local who knows how things work, not a real-estate brochure and not a travel ad. Lots of white, soft sky blue, navy text, one teal action per view.

Tagline: "Everyday life in Cyprus, made easier."

## Logo

- Files: `public/brand/logo.svg` (mark and name), `public/brand/logo-mark.svg` (mark only), `public/favicon.svg`.
- The mark: an orange sun over a teal mountain with two wave lines. Sun `#ffae52`, mountain `#108ca5`, waves `#21abc7`.
- The name is set in Manrope: "RealCy" at weight 800, ".app" at a lighter weight, tight letter spacing, navy `#0b2145` on light and white on navy.
- Clear space: half the mark's width on every side. Smallest size: 24 px for the mark, 120 px wide for mark and name.
- On photos or busy art, put the logo on a white or navy patch.
- Never redraw, recolor, tilt, outline or add effects to the mark. Never write the name as "Realcy", "REALCY" or "Real Cy" in designs.

## Palette and roles

| Color | Hex | Role |
|---|---|---|
| Ink (navy) | `#0b2145` | Headings, body text on light, the footer and dark panels |
| Muted | `#506580` | Secondary text, card descriptions, meta lines |
| Primary (teal) | `#087f98` | The one main action, links, selected chips, eyebrow labels, icons |
| Primary dark | `#066d83` | Hover, and teal text on sky backgrounds |
| Sky | `#e8f8ff` | Header bands, hero background, soft panels |
| Sky strong | `#d8f3fc` | Icon tiles, neutral badges, "best value" highlight |
| Line | `#d9e5ef` | 1 px borders on cards, fields and tables |
| White | `#ffffff` | Page and card background |
| Coral | `#fa794d` | Accent for fills only: chart bars, a small highlight. Never text on white |
| Coral text | `#c2410c` | Coral when it must be text or a thin line |
| Sun | `#ffae52` | Logo only, and a warm accent in illustrations |

Share of a design: about 60% white, 25% sky, 10% navy, 5% teal. Coral is a pinch, not a block.

Contrast that is safe (AA): navy on white 15.9, navy on sky 14.6, muted on white 6.0, white on teal 4.7, white on navy 15.9, primary dark on sky 5.5.
Not safe: teal `#087f98` text on sky (4.3), coral `#fa794d` text on white (2.7).

Green, amber and red appear only for real states (open or closed, a deadline, a warning, a form error), never for decoration or neutral comparisons. Chart colors come from `lib/chart-colors.ts`.

## Type

One family: Manrope, weights 500, 600, 700 and 800. No second font, no serif, no italics for emphasis.

| Style | Size and weight | Use |
|---|---|---|
| Hero headline | 34 to 64 px, 800, line height 1.05 to 1.12, letter spacing -0.035em | Homepage H1 only |
| Page title | 30 px (36 px on wide screens), 800, tight | Every other H1 |
| Section heading | 26 to 32 px, 800, letter spacing -0.025em | H2 |
| Sub heading | 20 px, 700 | H3, card group titles |
| Card title | 16 px, 700 | Cards and list rows |
| Intro | 18 px, 500, muted | One or two lines under a title |
| Body | 16 px, 500, line height 1.6 | Reading text |
| Small | 14 px, muted | Meta lines, footers |
| Eyebrow label | 12 px, 600, uppercase, letter spacing 0.2em, teal | One short label above a title |

Headings are navy and sentence case ("Guides for living in Cyprus"), never all caps. Only the eyebrow label is uppercase.

For social posts, ads and thumbnails the same roles scale up:

| Role | Style | Limit |
|---|---|---|
| Hook | Manrope 800, navy or white, tight | 7 words |
| Body | Manrope 500 or 600, navy or muted | 20 words a slide |
| Label | Eyebrow style, teal on white or sky | 3 words |

## Shape, spacing and motion

- Corners: 12 px fields and buttons, 16 px cards, 24 px large panels, full round chips and badges.
- Borders: 1 px line color. Shadow: one soft shadow, `0 8px 28px rgb(25 85 112 / 8%)`.
- Spacing steps: 4, 8, 12, 16, 20, 24, 32, 40, 48 px. Cards have 16 to 20 px inside, 16 px between cards, 40 to 48 px between sections.
- Page widths: 1280 px wide or a 768 px reading column, side padding 20 px on phones and 32 px above.
- Touch targets 44 px or more, always a visible focus ring.
- Motion is quiet: 180 ms ease-out, cards lift 4 px on hover, pages crossfade in 200 ms. Everything stops when the visitor asks for reduced motion.

## Pictures

- Illustrations are soft painted scenes in a watercolor style: white houses with terracotta roofs, blue doors, sea, olive and cypress trees, bougainvillea, warm daylight. They fade to white at the edges and sit on white or sky.
- People are everyday residents doing everyday things (carrying shopping, talking, walking), seen from the side or back, never posed models.
- Photos are used for real places and real listings only, 16:9, with 16 px corners.
- Icons are simple line icons from `components/icons/Icon.tsx`, teal on a sky-strong tile.

## Layouts that work

Site (see the live pages, they are the reference):

- Homepage hero: sky background, big navy headline at the left, one line under it, a white search card with one teal button, painted scene at the right (below on phones).
- Hub page: sky band with breadcrumb, eyebrow, title and intro; filter chips; a grid of white cards, 3 across on desktop and 1 on phones.
- Topic cards: a painted vignette on top, a bold title, one muted line, centered.
- Guide: reading column, a short answer first, navy table headers, sky quote blocks with a teal left edge.

Outside the site (same parts, bigger):

- Carousel cover (4:5): sky or white background, eyebrow label, a hook of 7 words at most in navy, one painted vignette, the logo small at the bottom left.
- Carousel slide: white card on sky, one idea, a number or a short list of 3, the source in small text.
- Story or reel cover (9:16): keep text inside the middle 60% of the height, hook in navy on sky or white on navy.
- Link preview and ad image (1200 x 630 or 1:1): headline at the left, vignette at the right, logo at the top left, one teal button shape at most.
- Thumbnail (16:9): 3 words at most, navy on sky or white on navy, one clear object.

## Voice in designs

Plain, specific and useful: "Opening a bank account in Cyprus", "29 clubs to join, by city". Numbers and years when they help. No hype, no exclamation marks, no promises about visas, tax or prices that a source does not back.

## Never do

- No second typeface, no all-caps headlines, no centered long paragraphs.
- No new colors, no gradients as decoration, no glows, no neon, no dark mode pages, no glass effects.
- No coral or teal as a full background behind text; no coral text on white.
- No more than one teal button in one view.
- No traffic-light colors for neutral comparisons.
- No stock photos of models, no luxury-villa or drone-brochure look, no flags or passports as decoration.
- No video in a hero, no autoplay motion, no effects that ignore reduced motion.
- No emoji, no em dashes, no "Relocation guide" label in any text.
- No page-level widths, chip or button styles beyond the shared components.
- No logo changes (see Logo).
