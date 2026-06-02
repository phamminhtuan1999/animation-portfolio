"use client";

import { type ReactNode, useEffect } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import Lenis from "lenis";

declare global {
  interface Window {
    /** Active Lenis smooth-scroll instance; absent under reduced motion.
     *  Named to avoid clashing with lenis's own (differently-typed)
     *  `window.lenis` global. */
    __lenis?: Lenis;
  }
}

/**
 * Lerped smooth scrolling (Lenis): wheel input eases the real window
 * scroll over a few frames, so scroll-linked motion (work-ledger pinning,
 * sticky badges) glides instead of stepping with each wheel notch.
 * Skipped under reduced motion — native scrolling remains.
 */
function SmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    // Low lerp + slightly damped wheel = a slower, heavier glide; each
    // wheel notch travels less and eases out over more frames.
    // stopInertiaOnNavigate: clicking through to another page kills any
    // in-flight glide, so leftover momentum can't drag the next page away
    // from its scroll-to-top position.
    const lenis = new Lenis({
      lerp: 0.07,
      wheelMultiplier: 0.85,
      autoRaf: true,
      stopInertiaOnNavigate: true,
    });

    // Expose the instance so UI controls (e.g. the dock's scroll-to-top)
    // can drive a Lenis glide instead of a native jump that would fight
    // Lenis's own RAF loop. Cleared on teardown.
    window.__lenis = lenis;

    // Same-page anchor clicks glide through Lenis. (Its own `anchors`
    // option leaves the native hash-jump default in place, which flashes
    // the target for a frame before the glide starts — so intercept and
    // prevent it here.) Links to other pages pass through untouched, so
    // "/#work"-style hrefs work from subpages too.
    function onClick(e: MouseEvent) {
      const link = (e.target as Element).closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.getAttribute("href") === "#") {
        e.preventDefault(); // placeholder links shouldn't jump to top
        return;
      }
      const url = new URL(link.href);
      const samePage =
        url.origin === location.origin && url.pathname === location.pathname;
      if (!samePage || !url.hash) return;
      e.preventDefault();
      const target = document.querySelector<HTMLElement>(url.hash);
      if (!target) return;
      lenis.scrollTo(target, { duration: 1.4 });
      history.pushState(null, "", url.hash);
    }
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, [reduce]);

  return null;
}

/**
 * Honours the user's reduced-motion preference for Framer Motion's
 * JS-driven animations (the global CSS rule only covers CSS animations
 * and transitions, not motion values / variants).
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      {children}
    </MotionConfig>
  );
}
