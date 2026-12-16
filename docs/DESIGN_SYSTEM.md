# NuVique design system, v1

Single source of truth for fonts, colors, sections, animation and imagery. The build prompt and every agent follow this file. Change a decision here first, then in code.

## 1. Concept: "Confluence"

Many sources, one workspace. Dark **Ink** surfaces carry the focus moments (hero, pipeline, governance, footer); light **Mist** surfaces carry the reading sections. **Flux blue** is the brand and interactive color. **Signal amber** is the single highlight (one per viewport). Four **stage colors** (blue, cyan, amber, mint) always mean Extract, Transform, Validate, Load, on the page and in every illustration.

Tone: precise, calm, engineering-literate. Plain claims, no hype, no guilt-free "AI magic" language.

## 2. Fonts (exactly two)

| Role | Family | Weights | Used for |
|---|---|---|---|
| Display and special | **Sora** | 600, 700 | h1 to h4, eyebrow labels, nav links, buttons, badges, stat numbers, pricing numbers, status chips |
| Body and UI | **IBM Plex Sans** | 400, 500, 600 | paragraphs, form fields, captions, tables, FAQ answers, card text |

Load (index.html): `https://fonts.googleapis.com/css2?family=Sora:wght@600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap`

No monospace web font. Pipeline names or IDs use Plex Sans 500 with `tabular-nums`.

| Style | Spec |
|---|---|
| h1 | Sora 700, clamp(2.5rem, 1.6rem + 4.2vw, 4.5rem), line-height 1.04, tracking -0.035em |
| h2 | Sora 700, clamp(1.875rem, 1.3rem + 2.4vw, 3rem), line-height 1.1, tracking -0.025em |
| h3 | Sora 600, 1.25rem, line-height 1.3 |
| Eyebrow | Sora 600, 0.75rem, uppercase, tracking 0.14em |
| Body | Plex 400, 1rem (1.125rem lead paragraphs), line-height 1.65 |
| Small / caption | Plex 400, 0.875rem |
| Button | Sora 600, 0.9375rem |
| Stat number | Sora 700, clamp(2rem, 1.4rem + 2vw, 3rem) |

## 3. Colors

All pairings below were contrast-checked (WCAG ratio in the last column).

| Token | Hex | Role | Contrast |
|---|---|---|---|
| ink-950 | #060A15 | Hero and footer background | |
| ink-900 | #0A1020 | Dark section background, navbar | text-on-dark 16.6:1 |
| ink-800 | #101A33 | Cards on dark | muted-on-dark 8.5:1 |
| ink-700 | #18254A | Hover on dark cards | |
| ink-600 | #23325C | Borders and dividers on dark | |
| mist-50 | #F4F6FB | Main light background | text-strong 17.3:1 |
| mist-100 | #E9EEF8 | Alternate light background | muted 5.2:1 |
| mist-200 | #D5DCEC | Borders on light | |
| white | #FFFFFF | Cards on light, alternate sections | muted 6.1:1 |
| text-strong | #0A1126 | Headings on light | |
| text-body | #35415E | Body on light | 9.4:1 on mist-50 |
| text-muted | #56627F | Captions on light | 5.6:1 on mist-50 |
| text-on-dark | #EAF0FF | Headings and strong text on dark | 16.6:1 on ink-900 |
| text-on-dark-muted | #A9B6D6 | Body on dark | 9.3:1 on ink-900 |
| flux-400 | #6F8DFF | Brand on dark: links, eyebrow, focus | 6.3:1 on ink-900 |
| flux-500 | #4A6CFF | Glows and fills only, never text | |
| flux-600 | #2447E6 | Brand on light: links, primary button | 6.7:1 on white (white text on it 6.7:1) |
| flux-700 | #1C38C4 | Hover on light primary | 8.7:1 with white text |
| signal-400 | #FFB020 | Amber highlight, CTA on dark | 10.4:1 on ink-900; ink text on it 10.2:1 |
| signal-300 | #FFC95C | Amber hover | |
| signal-700 | #8A5300 | Only amber allowed as text on light | 6.3:1 on white |
| stage colors | #6F8DFF, #35C9E8, #FFB020, #34D9A6 | Extract, Transform, Validate, Load | 6.3 to 10.5:1 on ink-900 |
| success-400 / 700 | #34D9A6 / #0B7A5C | Success on dark / on light | 10.5:1 / 5.3:1 |
| danger-400 / 700 | #FF6B7D / #C42B44 | Failed on dark / on light | 6.9:1 / 5.6:1 |
| cyan-400 / 700 | #35C9E8 / #0E86A8 | Graphics only (no text) | |

Stage colors are never the only signal: each stage also carries a number (1 to 4) and a label, so the palette works for color-blind visitors.

### Rules

1. One amber element per dark viewport (the primary CTA). Amber is never text on light backgrounds.
2. Primary button: amber with ink text on dark, flux-600 with white text on light.
3. Never put flux-400 text on a light surface or flux-600 text on a dark one.
4. Body text is text-body on light and text-on-dark-muted on dark; only headings and key figures use the strongest text color.

## 4. Color by place

| Place | Background | Heading / text | Accent and details |
|---|---|---|---|
| Navbar (always dark) | transparent over hero, then ink-900 at 85% + blur + ink-600 bottom border after 20px scroll | links text-on-dark-muted, hover text-on-dark | active link flux-400 with a 4px amber dot; "Book a demo" amber button; mobile panel ink-900 |
| Hero | ink-950, `bg-dots-dark`, glow-blue top-right, glow-amber bottom-left at 70% | h1 text-on-dark with the key phrase in `text-gradient`; sub text-on-dark-muted | badge: ink-800 fill, ink-600 border, flux-400 text, amber live dot; primary CTA amber; secondary ghost (ink-600 border) |
| Hero stats and source strip | ink-900 band, top border ink-600 | numbers text-on-dark, labels muted | category icons text-on-dark-muted at 70%; marquee fades at both edges |
| Problem | mist-50 | h2 text-strong, body text-body | white cards, mist-200 border, shadow-card; icon tile flux-600 at 10%; closing line bold text-strong |
| Features | white | as above | cards on mist-50; hover: white, shadow-lift, flux-600 border at 30%, icon tile turns flux-600 with white icon; spotlight panel on mist-100 |
| How it works | ink-900 + `bg-blueprint-dark` | h2 text-on-dark | stage numbers and rail use the four stage colors |
| Demo | mist-100 | h2 text-strong | demo frame white, mist-200 border, shadow-lift; segmented control (later): white track, active flux-600 with white text |
| Use cases | white | as Problem | role cards mist-50; "See the workflow" link flux-600 with `nv-underline` |
| Governance | ink-900 | h2 text-on-dark | check icons success-400; audit log illustration on the right |
| Pricing | mist-50 | as Problem | plan cards white; featured plan ink-900 with amber "Most popular" badge and flux-400 checks; yearly badge success-700 on success at 12% |
| FAQ | white | as Problem | items separated by mist-200; open item gets a 3px flux-600 left border; plus icon flux-600 |
| Final CTA | mist-50 section holding a rounded-3xl ink-900 panel | headline text-on-dark | glow-blue left, glow-amber right (`nv-drift`), `bg-blueprint-dark` overlay at 60%; input ink-800 / ink-600 border; amber submit |
| Footer | ink-950 | logo on-dark, links text-on-dark-muted, hover text-on-dark | dividers ink-600; legal text muted at 80% |

## 5. Sections (12, in order)

| # | id | Section | Surface | Visual | Source in the brief |
|---|---|---|---|---|---|
| 1 | n/a | Navbar | dark, sticky | logo-full-dark | n/a |
| 2 | top | Hero | ink-950 | hero-confluence (inline, animated) | 1.2 objective, 2.2 landing page |
| 3 | problem | Problem | mist-50 | sources-scattered-light | 1.3 core business problem |
| 4 | product | Features | white | quality-gauge-light (spotlight) | 3.1 to 3.5 functional requirements |
| 5 | how-it-works | How it works | ink-900 | pipeline-stages-dark (inline, rail draws on scroll) | 3.2 pipeline stages: extract, transform, validate, load |
| 6 | demo | Demo (see contract below) | mist-100 | workspace-preview-light (placeholder) | tier demo, designed later |
| 7 | use-cases | Use cases | white | role icons (Lucide) | 1.3 target users |
| 8 | governance | Governance and traceability | ink-900 | governance-audit-dark | 5.3 governance and enterprise readiness |
| 9 | pricing | Pricing | mist-50 | none | 1.3 monetization |
| 10 | faq | FAQ | white | none | scope clarifications |
| 11 | cta | Final call to action | mist-50 + ink panel | glow patterns | n/a |
| 12 | n/a | Footer | ink-950 | logo-full-dark | company details |

This replaces the earlier technical showcase; no references to the retired technology may appear on the page.

### Demo section contract (design deferred)

- File `src/components/sections/Demo.jsx`, content in `src/data/demo.js`, id `demo`.
- It represents what a customer gets on their plan tier. For now render the placeholder: `workspace-preview-light` inside a rounded frame, a visible "Sample data" label, a short headline and three bullets from `data/demo.js`.
- Build `Demo.jsx` so the visual area is one swappable child, and keep a `tiers` array in `data/demo.js` (Starter, Growth, Enterprise) with the modules each unlocks. A tier selector can then be added later without touching the layout.
- Everything shown is hard-coded sample data. No claim of live connections, streaming or processing.

## 6. Animation catalogue

Defaults: 0.25 to 0.7 s, ease `cubic-bezier(.22,1,.36,1)`, opacity and transform only. With reduced motion on, every item below shows its final state.

| # | Where | Effect | Trigger | Implementation |
|---|---|---|---|---|
| A1 | Hero text | Badge, h1 lines, subtext, buttons stagger up 24px | page load | Motion `stagger(0.08)` + `fadeUp` |
| A2 | Hero art | Dashed lanes flow (1.6 s), data packets travel (3.6 s and 2.8 s), hub pulses (3.2 s), orbit rings turn (90 s and 140 s) | loops after nodes enter (0.7 s, 0.09 s stagger) | built into hero-confluence.svg |
| A3 | Every section | Fade up 24px | enters viewport, once | Motion `fadeUp` + `viewportOnce` |
| A4 | Hero stats | Count up | enters viewport, once | Motion `animate`, 1.6 s |
| A5 | Source strip | Slow marquee, 40 s | loops, pauses on hover | `nv-marquee-track` |
| A6 | Navbar | Blur and border appear | scroll past 20px | `useScrolled` hook, 250 ms |
| A7 | Cards | Lift 4px, shadow grows, icon tile fills | hover and focus | Tailwind transition, 250 ms |
| A8 | Buttons | Lift 1px, sheen sweep (amber and blue) | hover; press scales to 0.98 | `nv-sheen` |
| A9 | How it works | Rail draws left to right (1.8 s), stage cards stagger (0.15 s), amber packet loops (7 s) | enters viewport | pipeline-stages-dark.svg inlined |
| A10 | Demo | Cards stagger in, bars grow (0.9 s), "Running" chip blinks | enters viewport | workspace-preview.svg inlined; real tabs use `tabPanel` |
| A11 | Quality spotlight | Ring and three bars draw (1.6 s) | enters viewport | quality-gauge-light.svg inlined |
| A12 | Governance | Log rows slide in (0.14 s stagger), newest dot pulses (2.4 s) | enters viewport | governance-audit-dark.svg inlined |
| A13 | Problem art | Nodes float (6 s, offset), red X marks blink | loops | sources-scattered-light.svg |
| A14 | Pricing | Price number swaps, yearly badge pops | toggle change | Motion `priceSwap` |
| A15 | FAQ | Panel height eases open, plus icon turns 45 degrees | click or Enter | Motion `accordionPanel` |
| A16 | Final CTA | Glows drift slowly | loops, 12 s | `nv-drift` |

## 7. Images and assets

All graphics are original SVG, generated for NuVique. Text inside them is converted to outlines, so they look the same with or without the web fonts. No stock photography, no third-party marks, so there is no license to check. Fonts are SIL OFL (Google Fonts). UI icons come from Lucide (ISC).

| File | Size | Used in | Theme | How to use |
|---|---|---|---|---|
| brand/logo-full-dark.svg | 195x48 | Navbar, footer, OG | dark | `<Logo variant="on-dark" />` |
| brand/logo-full-light.svg | 195x48 | light headers, emails | light | `<Logo variant="on-light" />` |
| brand/logo-mark.svg | 48x48 | small badges, loading | both | `<Logo variant="mark" />` |
| brand/favicon.svg, public/favicon.svg | 48x48 | browser tab | dark tile | `<link rel="icon" type="image/svg+xml">` |
| public/og-image.png | 1200x630 | social previews | dark | `og:image` and `twitter:image` |
| hero/hero-confluence.svg | 960x720 | Hero | dark | `InlineSvg`, label "Data sources flowing into one workspace" |
| illustrations/sources-scattered-light / dark | 800x520 | Problem | both | `InlineSvg`, decorative |
| illustrations/quality-gauge-light / dark | 760x420 | Features spotlight | both | `InlineSvg`; show an "Illustrative sample data" caption nearby |
| illustrations/pipeline-stages-dark / light | 1200x380 | How it works | both | `InlineSvg`; on mobile show it in a horizontally scrollable box or switch to the vertical step list |
| illustrations/workspace-preview-light / dark | 1200x760 | Demo placeholder | both | `InlineSvg`, label "Sample NuVique workspace" |
| illustrations/governance-audit-dark / light | 720x520 | Governance | both | `InlineSvg`, label "Sample activity log" |
| patterns/grid-dots-dark / light | 24x24 tile | Hero, CTA | both | CSS `bg-dots-dark`, `bg-dots-light` |
| patterns/blueprint-dark / light | 64x64 tile | How it works, CTA | both | CSS `bg-blueprint-dark`, `bg-blueprint-light` |
| patterns/glow-blue, glow-amber | 900x900 | Hero, CTA | dark | CSS `bg-glow-blue`, `bg-glow-amber` on absolutely positioned, `pointer-events-none` divs |

Animated SVGs must be inlined with `InlineSvg`, not used as `<img>`: inline is what guarantees the page's reduced-motion setting applies and lets the animation start on scroll.

## 8. Space, shape, elevation

- Section padding 64px mobile, 96px desktop. Content width 1200px, side padding 20px (32px from 640px).
- Radius: cards 16px, buttons 12px, chips and badges fully round, panels (CTA, demo frame) 24px.
- Shadows: `shadow-card` for cards at rest, `shadow-lift` on hover and for the demo frame. Dark cards use a border instead of a shadow.
- Tap targets 44px minimum. Breakpoints as in the roadmap doc: 640, 768, 1024, 1280. Test at 360, 390, 768, 1024, 1440.

## 9. Content integrity (carried over from the brief)

- No references to the retired technology anywhere.
- The product documents and reviews integrations. Do not claim live connectors, streaming, automated ingestion or hardware acceleration; the brief places those outside the core scope. "Data integration and processing management" is the accurate wording.
- Every number in an illustration or the demo is sample data and is labeled so.
- No invented customer logos, testimonials or certifications.
