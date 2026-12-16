# NuVique design pack

Original brand assets, design tokens, animation code and the integration prompt for the NuVique landing page (React + Vite + Tailwind v4 + Motion).

## What is inside

```
nuvique-design-pack/
  INTEGRATION_PROMPT.md          give this to the coding agent
  docs/DESIGN_SYSTEM.md          fonts, colors, color by place, sections, animation, assets
  public/
    favicon.svg
    og-image.png                 1200x630 social preview
  src/
    assets/
      brand/                     logo-mark, logo-full-dark, logo-full-light, favicon
      hero/                      hero-confluence.svg (animated)
      illustrations/             sources-scattered, quality-gauge, pipeline-stages,
                                 workspace-preview (demo placeholder), governance-audit
                                 each in -light and -dark
      patterns/                  grid-dots, blueprint (light and dark), glow-blue, glow-amber
    styles/
      tokens.css                 Tailwind v4 @theme + base styles + surfaces + cards + patterns
      motion.css                 CSS-only motion (marquee, float, sheen, glow drift)
    lib/
      motionPresets.js           Motion variants (reveal, stagger, tabs, accordion, price swap)
    components/ui/
      InlineSvg.jsx              inlines animated SVGs, starts them on scroll, honors reduced motion
      Logo.jsx                   logo variants
```

## Design at a glance

- Fonts: **Sora** (headings and special text) + **IBM Plex Sans** (body and UI).
- Colors: Ink (dark) and Mist (light) surfaces, Flux blue as the brand color, one Signal amber highlight, four stage colors (blue, cyan, amber, mint).
- Dark sections: hero, how it works, governance, footer. Light sections: problem, features, demo, use cases, pricing, FAQ.
- Imagery: original SVG illustrations, no stock photos. Text in the SVGs is outlined, so no font dependency.

## Notes

- Animated SVGs are meant to be inlined (`InlineSvg`), not used with `<img>`.
- Numbers inside illustrations are sample values and are labeled as such.
- The `workspace-preview` illustration is a placeholder for the demo section, which is designed later.
- Licenses: Sora and IBM Plex Sans are SIL Open Font License (Google Fonts). Lucide icons (a separate dependency) are ISC. Everything else in this pack is original to NuVique.
