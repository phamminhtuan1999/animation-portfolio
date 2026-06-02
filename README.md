# Studio Portfolio

A long-scroll personal portfolio built from the **Studio Portfolio Design
System** (Claude Design handoff bundle). Editorial serif display, clean sans
interface, one electric-lime accent, oceans of whitespace, and spring-physics
motion as a first-class material.

Built with **Next.js (App Router)** + **TypeScript** + **Framer Motion**.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build + typecheck
```

## Structure

```
src/
  app/
    layout.tsx          # next/font wiring (Instrument Serif, Inter, JetBrains Mono) + metadata
    page.tsx            # assembles the long-scroll page
    globals.css         # design tokens (:root) + base + semantic .ds-* classes
  components/
    NavHeader.tsx       # fixed nav, mix-blend-difference, live "open for work" beacon
    Hero.tsx            # full-viewport statement + staggered word-pull-up reveal
    WorkLedger.tsx      # line-based project rows + cursor-following thumbnail
    Testimonials.tsx    # 2×2 endorsement grid
    Timeline.tsx        # two-column career history
    FooterMarquee.tsx   # infinite marquee + closing CTA
    MagneticPill.tsx    # footer link that leans toward the cursor
    Reveal.tsx          # scroll-reveal wrapper (fade + slide up on enter)
    SectionHeader.tsx   # shared eyebrow + serif title + mono count
    *.module.css        # co-located component styles
  data/portfolio.ts     # projects, testimonials, career history
  lib/
    motion.ts           # house spring presets + reveal/word variants
    emphasis.tsx        # renders `*word*` → italic accent <em>
```

## Design tokens

All colors, type scale, spacing, radii, shadows, and motion easings live as CSS
custom properties in [`globals.css`](src/app/globals.css), ported verbatim from
the design system's `colors_and_type.css`. Components consume them via
`var(--token)` and the shared `.ds-*` semantic classes — no parallel system.

## Motion (Framer Motion)

Translated from the brief's animation matrix:

| Behavior | Implementation |
|---|---|
| Hero word reveal | Staggered `wordContainer`/`wordChild` variants, slow-mo spring, blur-in |
| Scroll reveal | `Reveal` wrapper, `whileInView`, elegant cubic-bezier |
| Cursor thumbnail | `useMotionValue` + `useSpring`, trailing drift behind the pointer |
| Magnetic pills | Per-pill spring `useMotionValue`, `offset × 0.35` within a 40px field |
| Marquee | CSS keyframes (pause on hover), matching the prototype |

House springs: `premiumSpring` (280/30/0.8) for snappy UI, `slowMoSpring`
(120/20/1) for luxurious reveals. `prefers-reduced-motion` is honoured globally.

## Notes & assumptions

- **Fonts** are loaded via `next/font/google` (the specified Instrument Serif,
  Inter, JetBrains Mono) for self-hosting + zero layout shift.
- **Project thumbnails** are solid color tiles, per the design system — drop in
  real case-study art when available.
- The fixed nav collapses its center links and the `PST` tag below 720px, as
  specified; the cursor thumbnail is hidden on touch viewports.
- Footer link `href`s are placeholders (`mailto:`, social URLs) — wire to real
  destinations when known.
