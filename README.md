# Studio Portfolio

A long-scroll personal portfolio with spring-physics motion treated as a
first-class material — editorial serif display, a clean sans interface, a single
electric-lime accent, and generous whitespace. Built from the **Studio Portfolio
Design System**.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Framer Motion 11 ·
Lenis smooth scroll · CSS Modules.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (runs type-checking)
npm run start    # serve the production build
npm run lint     # ESLint (next/core-web-vitals)
```

## Project structure

Components are organised by **role**, so a file's folder tells you what part it
plays. CSS Modules are co-located with their component, and there are no barrel
files — every import is a direct, statically-analyzable path.

```
src/
  app/                      # Routing layer (kept thin)
    layout.tsx              #   root shell, next/font wiring, global chrome
    page.tsx                #   home — composes the sections in scroll order
    providers.tsx           #   Lenis smooth-scroll provider
    globals.css             #   design tokens (:root) + base styles
    work/[slug]/page.tsx    #   dynamic case-study route

  components/
    ui/                     # Generic, content-unaware primitives
      Annotation            #   hand-annotated sticker badge + drawn arrow
      LocalClock            #   live timezone clock
      MagneticPill          #   link that leans toward the cursor
      Reveal                #   scroll-reveal wrapper (fade + slide up)
      SectionHeader         #   centered display header (eyebrow + oversized
                            #   serif title + mono count + annotation)
    layout/                 # Global chrome
      NavHeader             #   fixed top nav with "open for work" beacon
      MenuDock              #   floating dock — three scroll zones + back-to-top
    sections/               # Full-width page blocks
      Hero                  #   statement headline, staggered word-pull-up reveal
      WorkLedger            #   scroll-linked stacking deck of project cards
      Testimonials          #   endorsement grid
      Timeline              #   career history ledger under a display header
      WorkWithMe            #   minimal closing CTA (shared with case studies)
    work/                   # Work-domain pieces
      DeviceMock            #   laptop/phone mock used by the project cards

  data/portfolio.ts         # Single source of content: projects, quotes, history
  lib/
    motion.ts               # House springs, easings, and shared variants
    emphasis.tsx            # renders `*word*` → italic accent <em>
```

See [`CLAUDE.md`](CLAUDE.md) for the conventions that govern where new code goes.

## Design system

All colours, type scale, spacing, radii, shadows, and motion easings live as CSS
custom properties in [`globals.css`](src/app/globals.css). Components consume
them via `var(--token)` — no parallel styling system. Fonts (Instrument Serif,
Inter, JetBrains Mono) are self-hosted through `next/font/google` for zero
layout shift.

## Motion

Every interaction is built from a small set of shared springs and variants in
[`lib/motion.ts`](src/lib/motion.ts):

| Behavior | Implementation |
|---|---|
| Hero word reveal | Staggered `wordContainer`/`wordChild` variants — each word rises and un-blurs on the slow-mo spring |
| Work stacking deck | Sticky full-viewport cards; scroll progress drives a per-card `scale` so each recedes as the next lands on top |
| Cursor "Open" chip | Spring-tracked label that rides under the pointer across a card's canvas |
| Menu dock | Three scroll zones (hero / body / footer); docks right and reveals a back-to-top control at the close |
| Scroll reveal | `Reveal` wrapper with `whileInView` + the elegant cubic-bezier |
| Magnetic pills | Per-pill `useSpring`, offset toward the cursor within a small field |
| Smooth scroll | Lenis drives the whole page; exposed as `window.__lenis` for programmatic scrolling |

House springs: `premiumSpringOptions` (280 / 30 / 0.8) for snappy UI,
`slowMoSpringOptions` (120 / 20 / 1) for luxurious reveals, with the
`easeElegant` cubic-bezier `[0.16, 1, 0.3, 1]` for tweens. `prefers-reduced-motion`
is honoured throughout. The full animation system — math, failure modes, and how
to verify each piece — is documented in
[`docs/animation-patterns-guide.md`](docs/animation-patterns-guide.md).

## Notes

- **Project visuals** are styled device mocks and solid-colour tiles; drop in
  real case-study art when available.
- **Contact / social links** in the closing section are placeholders — wire them
  to real destinations when known.
- The fixed nav collapses its center links below 720px; pointer-only affordances
  (cursor chip) are hidden on touch viewports. All animations run on mobile.
