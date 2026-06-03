# CLAUDE.md

Guidance for AI agents working in this repo. A scroll-driven personal
portfolio built on **Next.js (App Router)** + **React 18** + **framer-motion**
+ **lenis**, styled with **CSS Modules** and a small design-token system.

## Folder structure

Layout is **role-based** — a file's folder tells you what part it plays, so an
agent can place or find any component without grepping. CSS Modules are
**co-located** next to their component (`Foo.tsx` + `Foo.module.css`).

```
src/
  app/                      # Routing layer ONLY — keep thin.
    layout.tsx              #   root shell; renders global chrome (MenuDock)
    page.tsx                #   home page — composes the sections in order
    providers.tsx           #   client providers (lenis smooth-scroll, window.__lenis)
    globals.css             #   design tokens + resets (the ONLY global stylesheet)
    not-found.tsx           #   404
    work/[slug]/page.tsx    #   dynamic case-study route (reuses sections + work parts)

  components/
    ui/                     # Generic, domain-agnostic primitives. Reusable anywhere,
                            #   know nothing about portfolio data.
                            #   Annotation, LocalClock, MagneticPill, Reveal, SectionHeader
    layout/                 # Global chrome rendered once (nav / fixed dock).
                            #   NavHeader, MenuDock
    sections/               # Full-width page blocks that page.tsx stacks vertically.
                            #   Hero, WorkLedger, Testimonials, Timeline, WorkWithMe
    work/                   # Work/case-study DOMAIN pieces (coupled to Project data),
                            #   not themselves page sections.  DeviceMock

  data/portfolio.ts         # Single source of content (PROJECTS, QUOTES, HISTORY) + types.
  lib/                      # Framework-agnostic helpers, no JSX UI.
    motion.ts               #   shared springs/easings/variants — reuse these, don't redefine
    emphasis.tsx            #   text-emphasis renderer
```

### Where new code goes

- A reusable, content-unaware widget (button, badge, animated wrapper) → `ui/`.
- A new full-bleed home block → `sections/`, then add it to `app/page.tsx`.
- Something tied to a project / case study → `work/`.
- Fixed/global navigation chrome → `layout/`.
- Content (a new project, quote, role) → edit `data/portfolio.ts` only; the
  sections render from it.
- A shared spring/easing/variant → add to `lib/motion.ts` and import it; never
  hand-roll duplicate motion configs in a component.

## Import conventions

Following the installed **vercel-react-best-practices** skill
(`bundle-barrel-imports`, `bundle-analyzable-paths`):

- **No barrel files.** There are no `index.ts` re-export hubs. Import each
  component from its own statically-analyzable path so bundling/tree-shaking
  and traces stay tight.
- **Cross-folder imports use the `@/` alias** (`@/*` → `src/*`), e.g.
  `import { SectionHeader } from "@/components/ui/SectionHeader"`.
- **Co-located CSS Modules use a relative import**:
  `import styles from "./Foo.module.css"`.
- `"use client"` only on components that need browser APIs / hooks / motion;
  keep route and data files as Server Components where possible.

## Verify before done

```bash
npx tsc --noEmit     # expect: TypeScript: No errors found
npx next lint        # expect: Errors: 0 | Warnings: 0
```

Dev server runs on `:3000` (`PORT=3000 npx next dev`). UI is verified by driving
system Chrome with puppeteer-core against the dev server (no Playwright/Preview
MCP in this environment) — see `~/.claude/.../memory/ui-screenshot-verification.md`.

## Animation system

All scroll/motion mechanics (stacking-deck Work ledger, three-zone Menu dock,
closing CTA, lenis layer) are specified with their math, failure modes, and
verification steps in **`docs/animation-patterns-guide.md`** — read it before
touching animation code.
