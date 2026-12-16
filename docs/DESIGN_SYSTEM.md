# NuVique design system, "Line Map"

Single source of truth for fonts, colors, sections, animation and imagery. The build prompt and every agent follow this file. Change a decision here first, then in code.

## 1. Concept: the page is a line map

Data integration is a routing problem, so the page looks like a transit map: thick colored lines with 45-degree bends, stations as ink-outlined circles, tickets, a departures board. It is **light first** (white and warm concrete) with ink-black "night" sections for the focus moments, and one bright yellow highlight.

- A **trunk rail** runs down the left gutter on desktop (>= 1280 px). It fills with four colors as the visitor scrolls. A small station dot sits at every section heading and turns sun-yellow once passed.
- Four **line colors** always mean the four pipeline stages: cobalt = Extract, violet = Transform, sun = Validate, emerald = Load. Vermilion is only ever an error.
- **Sun yellow** is the one highlight: the hero highlighter, the primary button on night, the active tab, the pass-through station. At most one or two per viewport.
- Shapes: 2 px ink outlines, 16 px radius cards, 24 px radius panels, 12 px radius buttons, tickets with notches. No gradients except the rail and no shadows except the hover lift.

Tone: precise, calm, engineering-literate. Plain claims, no hype.

How it differs from other landing pages: no dark gradient hero, no glow blobs, no glass cards, no stock illustrations. One idea (the line map), used consistently.

## 2. Fonts (exactly two)

| Role | Family | Used for |
|---|---|---|
| Display and special | **Archivo** (variable: weight 100 to 900, width 62 to 125) | h1 to h4, eyebrow and chip labels (narrow, wide-tracked caps), buttons, stat and price numbers, nav links, wordmark |
| Body and UI | **Instrument Sans** (variable: weight 400 to 700) | paragraphs, forms, tables, captions, FAQ answers, card text |

Self-hosted variable fonts (latin subset) in `public/fonts/`, declared in `src/styles/fonts.css`. The page makes no external font requests.

The width axis is the personality: headlines use an extended cut (`font-stretch` 108%), signage labels use a narrow cut (85%). No monospace font; run IDs and pipeline names use Instrument Sans 500 with `tabular-nums`.

| Style | Spec |
|---|---|
| h1 | Archivo 800, stretch 108%, clamp(2.5rem, 1.4rem + 4vw, 4rem), line-height 1, tracking -0.035em |
| h2 | Archivo 800, stretch 108%, clamp(1.875rem, 1.2rem + 2.6vw, 3.25rem), line-height 1.04, tracking -0.03em |
| h3 | Archivo 700, 1.25rem, line-height 1.25 |
| Eyebrow | Archivo 700, stretch 85%, 0.8125rem, uppercase, tracking 0.16em, with a short colored bar before it |
| Body | Instrument Sans 400, 1rem, line-height 1.65 (lead 1.125rem) |
| Button | Archivo 700, 0.9375rem |
| Stat / price number | Archivo 800, stretch 108%, clamp(2.25rem, 1.5rem + 2.4vw, 3.5rem) |

All of this is already implemented in `src/styles/tokens.css` (base layer and component classes). Components must not set heading sizes. Stage colors are looked up in `src/lib/stageStyles.js`, never built from strings.

## 3. Colors

The default Tailwind palette is switched off in `tokens.css`; only the colors below exist.

| Token | Hex | Role | Contrast |
|---|---|---|---|
| paper / white | #FFFFFF | Main light background, cards | ink on paper 18.9:1 |
| concrete | #F1F2EE | Alternate light background | ink 16.8:1, muted 5.3:1 |
| concrete-200 | #E6E8E2 | Skeleton and track fills | |
| rule | #D8DBD3 | Hairlines on light, ticket perforation | |
| ink | #0E1116 | Text on light, night background, outlines | on white 18.9:1 |
| ink-800 | #1A1F27 | Cards on night | on-night-muted 7.6:1 |
| ink-600 | #2B323C | Hairlines on night | |
| ink-500 | #3A424E | Ghost button border on night | |
| body | #3B424D | Body text on light | 10.1:1 on white, 9.0:1 on concrete |
| muted | #5C6470 | Captions on light | 6.0:1 on white, 5.3:1 on concrete |
| on-night | #F4F5F2 | Headings on night | 17.3:1 |
| on-night-muted | #A9B0BA | Body on night | 8.7:1 |
| rail | #8A919C | Rail track (decorative) | |
| cobalt-600 | #2447F0 | Links, text accents on light; (white text on it 6.5:1) | 6.5:1 on white |
| cobalt-700 | #1B3BD0 | Hover (white text on it 8.1:1) | |
| cobalt-500 | #2F5BFF | Graphics on light, focus ring, stage Extract | 5.2:1 on white |
| cobalt-300 / 400 | #7F9BFF / #6F8DFF | Text / graphics on night | 7.2:1 on ink |
| violet-500 | #8B4DFF | Stage Transform graphics on light | 4.6:1 on white |
| violet-700 | #6A2FD6 | Violet as text or chip fill on light | 7.0:1 on white |
| violet-300 / 400 | #B28CFF / #A97FFF | On night | 7.3:1 on ink |
| sun | #FFC21A | Highlight fills, highlighter, graphics on night; ink text on it 11.7:1 | |
| sun-600 | #F2A100 | Stage Validate graphics on light | |
| sun-800 | #7A5200 | The only sun-family text on light | 6.9:1 on white |
| emerald-500 | #0A9E5C | Stage Load graphics on light | |
| emerald-700 | #06774A | Emerald as text or chip fill on light | 5.6:1 on white |
| emerald-400 | #2ED08A | On night | 9.5:1 on ink |
| vermilion-600 | #D42A10 | Error fills (white text 5.1:1) | |
| vermilion-700 | #C8321A | Error text on light | 5.4:1 |
| vermilion-400 | #FF6A4D | Error on night | 6.7:1 on ink |

Rules that keep it accessible:

- **Sun on white is only 1.6:1**, so sun never carries meaning alone on a light surface. Stations have ink outlines, chips carry text, bars carry values, and the highlighter sits behind ink text.
- Never use `cobalt-300/400`, `violet-300/400`, `sun` or `emerald-400` as text on a light surface. Never use `cobalt-600` text on night.
- Color is never the only signal: statuses are text plus color, stages are numbers plus names.
- Focus ring: 3 px cobalt-500 on light, cobalt-300 on night (set globally).

### Color by place

| Place | Surface | Accent |
|---|---|---|
| Navbar | ink, always solid | links on-night-muted, active link on-night with a sun bar, "Book a demo" `btn-sun` |
| Hero | paper + grid-paper pattern | marker on "one map.", `btn-ink` and `btn-ghost`, art in the four line colors |
| Problem | concrete | tiles in extract / transform / validate colors on hover |
| Features | paper | `card-line` + tiles |
| How it works | night + grid-paper-night | route art, stage-colored step numbers |
| Demo | concrete | ink-outlined window, active module `bg-sun`, status chips |
| Use cases | paper | `card-line`, cobalt-600 links |
| Governance | night | `card-night`, run-history board |
| Pricing | concrete | tickets; featured ticket is ink with a sun chip and `btn-sun` |
| FAQ | paper | ink hairlines, sun-filled open toggle |
| Final CTA | paper, with an ink panel | line-bundle-night band, `btn-sun` |
| Footer | night | on-night-muted links, sun hover |

## 4. Sections (main page, in order)

| # | Section | id | Surface | Art |
|---|---|---|---|---|
| 1 | Navbar | | ink, always solid | wordmark |
| 2 | Hero | top | paper + grid-paper | `hero-line-map` (+ mobile) |
| 3 | About (problem) | about | concrete | `sources-scattered-light` |
| 4 | Features | product | paper | tiles + night "Data quality" panel with `line-bundle-night` |
| 5 | How it works | how-it-works | night | `route-stages-night` (lg and up), vertical step list below |
| 6 | Demo (static sample) | demo | concrete | `workspace-preview-light` in a window frame |
| 7 | Workspace structure | workspace | paper | tiles |
| 8 | Use cases | use-cases | concrete | tiles |
| 9 | Testimonials | testimonials | paper | portraits |
| 10 | Governance | governance | night | `run-board-night` (sm and up) |
| 11 | Pricing | pricing | concrete | tickets |
| 12 | FAQ | faq | paper | none |
| 13 | Contact | contact | concrete | form |
| 14 | Demo request (CTA) | cta | paper + ink panel | `line-bundle-night` |
| | Footer | | night | wordmark |

Floating: the cookie/storage notice and the local "Ask NuVique" guide (both night-styled, sun buttons).

## 5. Animation catalogue

Everything respects `prefers-reduced-motion` (CSS media queries inside the SVGs and `motion.css`, and `<MotionConfig reducedMotion="user">` in React). With "reduce motion" on, every element shows its final state.

| Id | Where | What | Source |
|---|---|---|---|
| B1 | Hero text | staggered fade-up on load | `stagger` + `fadeUp` |
| B2 | Hero headline | highlighter bar draws under "one map." | `.marker` in motion.css |
| B3 | Hero art | routes draw in, stations pop, white packets travel the lines, hub pulses | inside the SVG |
| B4 | Section content | fade up once on scroll | `Reveal` |
| B5 | Trunk rail | four-color line reveals with scroll; stations turn yellow | `Rail`, `Station` |
| B6 | Hero stats | count up once | `CountUp` |
| B7 | Source strip | marquee, pauses on hover | `.nv-marquee-track` |
| B8 | Cards | lift 4 px, tile fills with its stage color | `.card-line`, `.tile` |
| B9 | Buttons | color swap, press scale | `.btn` |
| B10 | How it works | route draws, stations pop, packets travel | `route-stages-night.svg` |
| B11 | Demo | tab panel cross-fade, bars grow | `tabPanel`, `DemoBars` |
| B12 | Governance | split-flap board: one row flips from RUNNING to SUCCESS | `run-board-night.svg` |
| B13 | Pricing | price number swaps | `priceSwap` |
| B14 | FAQ | panel height, toggle rotates | `accordionPanel` |
| B15 | Links | underline grows from the left | `.nv-underline` |
| B16 | Problem art | broken links float gently | `sources-scattered-light.svg` |

Rules: only `opacity` and `transform` (plus panel height, and the highlighter's `background-size`); 0.25 to 0.7 s; curve `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-nv`).

## 6. Assets (all original, all SVG except the social image)

| File | Size | Use |
|---|---|---|
| `brand/logo-full-light.svg`, `logo-full-night.svg` | | wordmark with mark (ink on light, white on night) |
| `brand/logo-mark-light.svg`, `logo-mark-night.svg` | 48 x 48 | mark only |
| `brand/favicon.svg`, `public/favicon.svg` | 48 x 48 | sun tile with the mark |
| `hero/hero-line-map.svg` | 960 x 614 | hero art, tablet and desktop |
| `hero/hero-line-map-mobile.svg` | 480 x 790 | hero art, phones (vertical) |
| `illustrations/sources-scattered-light.svg` | 800 x 520 | Problem; five source nodes with broken links; contains no text |
| `illustrations/route-stages-night.svg` | 1200 x 310 | How it works (lg and up) |
| `illustrations/route-stages-light.svg` | 1200 x 310 | spare, same art for a light surface |
| `illustrations/run-board-night.svg` | 760 x 560 | Governance; split-flap run history, sample data |
| `illustrations/workspace-preview-light.svg`, `-night.svg` | 1200 x 760 | Demo section (light version is used; below lg it scrolls sideways inside its window) |
| `patterns/grid-paper-light.svg`, `-night.svg` | 48 x 48 tile | hero and night sections (`bg-grid-paper`, `bg-grid-night`) |
| `patterns/diagonal-light.svg` | 16 x 16 tile | optional hatching (`bg-diagonal`) |
| `patterns/line-bundle-light.svg`, `-night.svg` | 1440 x 140 | four-line band (`bg-bundle-light`, `bg-bundle-night`) |
| `public/og-image.png` | 1200 x 630 | social preview ("Many sources, one workspace.") |

Every animated SVG is inlined with `InlineSvg` (`?raw` import) so the page's reduced-motion setting applies and the animation starts when it scrolls into view. Inline each file at most once per page (the SVGs use unique id and class prefixes: hb, hv, rt, rb, sb, wp).

## 7. Where each illustration may appear (minimum widths)

SVG text scales with the image, so each piece has a minimum display width.

| Illustration | Rule |
|---|---|
| `hero-line-map.svg` | `hidden md:block`; below `xl` it sits under the text with `max-w-3xl`; at `xl` it is the right column |
| `hero-line-map-mobile.svg` | `md:hidden`, `mx-auto max-w-sm` |
| `sources-scattered-light.svg` | all widths |
| `route-stages-night.svg` | `hidden lg:block`; below `lg` use the vertical step list |
| `run-board-night.svg` | `hidden sm:block` |
| `workspace-preview-light.svg` | min width 820 px; below lg it scrolls sideways inside the window frame |

## 8. Spacing, shape and layout

- Container: max 1200 px, side padding 20 px (32 px from 640 px). Section padding 72 px (112 px from 1024 px).
- Breakpoints: sm 640, md 768, lg 1024, xl 1280. Test widths: 360, 390, 768, 1024, 1440.
- The rail needs 1280 px: the heading wrapper of each section must start at the container's left edge and be `position: relative`, and `Station` goes first inside it.
- Radius: cards 16, panels 24, buttons 12, chips pill. Outlines: 2 px ink on light, 2 px ink-600 on night.
- Tap targets at least 44 px (buttons are 48 px).
