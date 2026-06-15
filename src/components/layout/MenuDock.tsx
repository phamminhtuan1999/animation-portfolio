"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  type Variants,
} from "framer-motion";
import { easeElegant, slowMoSpring } from "@/lib/motion";
import styles from "./MenuDock.module.css";

// Root-relative so they work from case-study pages too; on the home page
// the Lenis click interceptor turns them into smooth glides.
const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Career", href: "/#play" },
  { label: "About", href: "/#about" },
];

/** Hysteresis (px) around zone boundaries so the dock doesn't flutter
 *  when the scroll rests right on a threshold. */
const ZONE_SLACK = 24;

/**
 * The links travel as ONE keyed group through a `mode="wait"`
 * AnimatePresence (see the swap in the JSX): in they stagger orb-outward
 * on the slow-mo spring; out they cascade back toward the orb on a quick
 * tween, last link first. The group stays in normal flow while exiting —
 * crucial, see the popLayout note at the swap site.
 */
const linkGroup: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};

const linkItem: Variants = {
  hidden: { opacity: 0, x: -18, scale: 0.85 },
  visible: { opacity: 1, x: 0, scale: 1, transition: slowMoSpring },
  exit: {
    opacity: 0,
    x: -10,
    scale: 0.85,
    transition: { duration: 0.16, ease: easeElegant },
  },
};

/**
 * Scroll zones, top to bottom:
 * - hero:   expanded, centered — the landing state.
 * - rest:   collapsed, centered; the orb/Menu toggle works manually.
 * - footer: docked right and fully expanded with the toggle removed —
 *           plus a back-to-top square on the left (mirrors the reference).
 */
type Zone = "hero" | "rest" | "footer";

/**
 * Floating bottom dock. Closed it reads [→] [Menu] [Resume]; open, the
 * Menu pill gives way to the nav links while Resume slides aside to make
 * room — every reflow runs on layout springs, and the orb's icon spins
 * between → and ✕.
 *
 * State follows the scroll (see Zone). Auto state is asserted only at
 * boundary crossings, so the manual toggle still wins within a zone. The
 * dock lives in the root layout and survives client navigations, so
 * boundaries re-measure per route; pages without a #work section (case
 * studies) collapse and opt out of auto-zoning entirely.
 */
export function MenuDock() {
  const [open, setOpen] = useState(true);
  const [zone, setZoneState] = useState<Zone>("hero");
  const zoneRef = useRef<Zone>("hero");
  const bounds = useRef({ work: Infinity, footer: Infinity });
  const pathname = usePathname();
  const { scrollY } = useScroll();

  function applyZone(next: Zone) {
    zoneRef.current = next;
    setZoneState(next);
    setOpen(next === "hero");
  }

  /** Zone from a scroll position, with hysteresis; asserts only on change
   *  so a manual toggle still wins within a zone. */
  function evaluateZone(y: number) {
    if (!Number.isFinite(bounds.current.work)) return;
    const current = zoneRef.current;
    const { work, footer } = bounds.current;
    const next: Zone =
      y > footer + ZONE_SLACK
        ? "footer"
        : y < footer - ZONE_SLACK && y > work + ZONE_SLACK
          ? "rest"
          : y < work - ZONE_SLACK
            ? "hero"
            : current;
    if (next !== current) applyZone(next);
  }

  // Boundaries: #work's top clearing the lower half of the viewport, and
  // the footer's top clearing its lower third.
  useEffect(() => {
    function measure() {
      const work = document.getElementById("work");
      const footer = document.querySelector("footer");
      if (!work) return;
      bounds.current.work =
        work.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.5;
      bounds.current.footer = footer
        ? footer.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.65
        : Infinity;
    }
    if (!document.getElementById("work")) {
      bounds.current = { work: Infinity, footer: Infinity };
      zoneRef.current = "rest";
      setZoneState("rest");
      setOpen(false);
      return;
    }
    measure();
    const y = window.scrollY;
    applyZone(y > bounds.current.footer ? "footer" : y > bounds.current.work ? "rest" : "hero");
    // The serif-heavy layout shifts after mount (font swap, image loads) —
    // stale bounds make the footer zone fire late or never, and at rest no
    // scroll event will come to correct it. On any height change or resize,
    // re-measure AND re-assert the zone from the current position.
    const sync = () => {
      measure();
      evaluateZone(window.scrollY);
    };
    window.addEventListener("resize", sync);
    const ro = new ResizeObserver(sync);
    ro.observe(document.body);
    return () => {
      window.removeEventListener("resize", sync);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Auto open/close only where the boundaries exist (evaluateZone no-ops
  // on pages that opted out).
  useMotionValueEvent(scrollY, "change", evaluateZone);

  // In the footer zone the menu is always fully out — no toggle offered.
  const expanded = zone === "footer" || open;

  // Escape collapses (outside the forced-open footer zone).
  useEffect(() => {
    if (!open || zone === "footer") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, zone]);

  return (
    <div className={styles.dockWrap} data-zone={zone}>
      {/* Back-to-top square, footer zone only. Plain #top anchor: the
          Lenis interceptor turns it into a smooth glide. */}
      <AnimatePresence>
        {zone === "footer" ? (
          <motion.a
            key="toTop"
            className={styles.toTop}
            href="#top"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={slowMoSpring}
          >
            ↑
          </motion.a>
        ) : null}
      </AnimatePresence>

      <motion.nav className={styles.dock} layout transition={slowMoSpring} aria-label="Quick menu">
        <AnimatePresence mode="popLayout" initial={false}>
          {zone !== "footer" ? (
            <motion.button
              key="orb"
              type="button"
              layout
              className={styles.orb}
              data-open={expanded || undefined}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={expanded}
              aria-label={expanded ? "Close menu" : "Open menu"}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.2 } }}
              transition={slowMoSpring}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={expanded ? "close" : "arrow"}
                  className={styles.orbIcon}
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={slowMoSpring}
                >
                  {expanded ? "✕" : "→"}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          ) : null}
        </AnimatePresence>

        {/* Links ⇄ Menu swap. NOT popLayout: popping the links absolute the
            same frame the centered nav's box jumps narrower mis-pins them
            against the moved box — the whole dock scatters for a frame and
            the dead links double-expose over the incoming Menu pill.
            `mode="wait"` sequences it instead: the group recedes in flow,
            THEN the dock contracts on its layout spring as Menu lands. */}
        <AnimatePresence mode="wait" initial={false}>
          {expanded ? (
            <motion.div
              key="links"
              layout
              className={styles.linkGroup}
              variants={linkGroup}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* No `layout` on the links: they never reflow while mounted
                  (the group travels as the unit), and layout + the variant
                  x-tween would wake the projection tree mid-exit — the
                  whole nav paints one garbage frame.

                  No onClick collapse: selecting a link must NOT force the
                  menu shut — that read as a jarring auto-collapse. The
                  scroll zones still close it naturally when the glide lands
                  in the hero (top) or footer band; staying within `rest`
                  keeps the menu open, which is what the user expects. */}
              {LINKS.map((l) => (
                <motion.a
                  key={l.label}
                  className={styles.pill}
                  href={l.href}
                  variants={linkItem}
                >
                  {l.label}
                </motion.a>
              ))}
            </motion.div>
          ) : (
            <motion.button
              key="menu"
              type="button"
              layout
              className={styles.pill}
              onClick={() => setOpen(true)}
              initial={{ opacity: 0, x: -18, scale: 0.85 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -10, scale: 0.85, transition: { duration: 0.18 } }}
              transition={slowMoSpring}
            >
              Menu
            </motion.button>
          )}
        </AnimatePresence>

        {/* Résumé PDF, served from /public. Opens in a new tab. */}
        <motion.a
          layout
          className={styles.pill}
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          transition={slowMoSpring}
        >
          Resume
        </motion.a>
      </motion.nav>
    </div>
  );
}
