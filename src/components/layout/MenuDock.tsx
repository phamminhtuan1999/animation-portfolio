"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { slowMoSpring } from "@/lib/motion";
import styles from "./MenuDock.module.css";

// Root-relative so they work from case-study pages too; on the home page
// the Lenis click interceptor turns them into smooth glides.
const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Play", href: "/#play" },
  { label: "About", href: "/#about" },
];

/** Hysteresis (px) around zone boundaries so the dock doesn't flutter
 *  when the scroll rests right on a threshold. */
const ZONE_SLACK = 24;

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
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useMotionValueEvent(scrollY, "change", (y) => {
    // Auto open/close only where the boundaries exist.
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
  });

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

        <AnimatePresence mode="popLayout" initial={false}>
          {expanded ? (
            LINKS.map((l, i) => (
              <motion.a
                key={l.label}
                layout
                className={styles.pill}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -18, scale: 0.85 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                  transition: { ...slowMoSpring, delay: i * 0.05 },
                }}
                exit={{ opacity: 0, x: -10, scale: 0.85, transition: { duration: 0.18 } }}
              >
                {l.label}
              </motion.a>
            ))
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

        {/* Placeholder href — swap in the actual resume file when available. */}
        <motion.a layout className={styles.pill} href="#" transition={slowMoSpring}>
          Resume
        </motion.a>
      </motion.nav>
    </div>
  );
}
