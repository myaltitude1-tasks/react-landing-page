# NuVique design pack, "Line Map"

Brand assets, design tokens and animation code used by the landing page. `docs/DESIGN_SYSTEM.md` is the source of truth for fonts, colors, color by place, sections, animation and imagery.

## Where things live

```
src/assets/brand/          logo-mark-{light,night}, logo-full-{light,night}, favicon
src/assets/hero/           hero-line-map.svg (desktop), hero-line-map-mobile.svg (phones)
src/assets/illustrations/  sources-scattered-light, route-stages-{light,night},
                           run-board-night, workspace-preview-{light,night}
src/assets/patterns/       grid-paper-{light,night}, diagonal-light, line-bundle-{light,night}
src/styles/tokens.css      Tailwind v4 theme + component classes (.btn, .card-line, .ticket, .rail ...)
src/styles/motion.css      CSS-only motion (inside prefers-reduced-motion: no-preference)
src/styles/fonts.css       self-hosted Archivo + Instrument Sans
src/lib/motionPresets.js   Motion (motion/react) presets
src/lib/stageStyles.js     stage color lookup (extract, transform, validate, load)
src/components/ui/         Rail, Station, InlineSvg, Logo, Button, IconTile, ...
public/                    favicon.svg, og-image.png, fonts/
```

## Rules to keep

- Fonts: **Archivo** (headings, labels, buttons, numbers) and **Instrument Sans** (body). Nothing else.
- Stage colors always mean the same thing: cobalt Extract, violet Transform, sun Validate, emerald Load. Vermilion is only for errors.
- Animated SVGs are inlined with `InlineSvg` (`?raw`) so reduced-motion settings apply. Inline each file at most once.
- Illustrations have minimum display widths (see section 7 of the design system).
- Licenses: Archivo and Instrument Sans are SIL Open Font License (texts in `public/fonts/`). Lucide icons are ISC. Everything else is original to NuVique.
