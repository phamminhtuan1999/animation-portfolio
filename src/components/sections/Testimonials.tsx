"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { QUOTES } from "@/data/portfolio";
import { renderEmphasis } from "@/lib/emphasis";
import { blurRiseItem, cascadeContainer, revealVariants } from "@/lib/motion";
import styles from "./Testimonials.module.css";

/** Auto-advance cadence; comfortably longer than the 0.8s slide. */
const AUTOPLAY_MS = 3000;
const N = QUOTES.length;
/**
 * Tripled rail for a seamless infinite loop: the MIDDLE copy is the "live"
 * one, with a full copy of clones on each side as runway. When a slide lands
 * on a clone, we silently snap the offset back into the middle copy (see
 * `onSlideRest`), so the rail reads as an endless canvas in both directions.
 */
const RAIL = [...QUOTES, ...QUOTES, ...QUOTES];

/** Decorative blockquote glyph sitting faint at the top of each card. */
function QuoteMark() {
  return (
    <svg className={styles.mark} viewBox="0 0 32 24" fill="currentColor" aria-hidden>
      <path d="M0 24V13.4C0 6 4.5 1.2 12 0l1.1 3.5C9 5 6.8 7.6 6.7 11.1H12V24H0Zm18 0V13.4C18 6 22.5 1.2 30 0l1.1 3.5C27 5 24.8 7.6 24.7 11.1H30V24H18Z" />
    </svg>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg className={styles.chev} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * "By the numbers." — an infinite, auto-scrolling carousel of measured impact
 * (the card shape that once held testimonials). Heading and count sit left; the
 * prev/next controls ride the heading's baseline on the right. The rail bleeds
 * off the window edges, auto-advances every 3s, pauses while the pointer is over
 * it, and loops seamlessly via a tripled array. `*word*` segments in a metric
 * render as italic accent emphasis; `av` is the headline figure in the badge.
 */
export function Testimonials() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  // Start in the middle copy so there's runway to loop both ways.
  const [index, setIndex] = useState(N);
  // Per-card stride (card width + gap), measured from the live DOM.
  const [step, setStep] = useState(0);
  // Toggled off for the silent snap-back jump, then back on the next frame.
  const [animate, setAnimate] = useState(false);

  // Measure the stride from the first two cards — robust to the responsive
  // (clamp / mobile-fluid) widths without duplicating them in JS. A
  // ResizeObserver (not a one-shot mount read) re-measures when the CSS module
  // flips the rail to its flex-row layout and on every resize; a 0 reading
  // (cards momentarily stacked before styles apply) is ignored.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const cards = track.children;
      if (cards.length < 2) return;
      const next =
        (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft;
      if (next > 0) setStep(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  // Auto-advance, paused while hovered. Skipped entirely under reduced motion.
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      if (!pausedRef.current) setIndex((i) => i + 1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [reduce]);

  // Enable the slide transition only AFTER the stride is measured, so the
  // initial jump to the middle copy lands instantly (no first-paint slide).
  // Also re-arms the transition the frame after each silent snap-back.
  useEffect(() => {
    if (!animate && step > 0) {
      const r = requestAnimationFrame(() => setAnimate(true));
      return () => cancelAnimationFrame(r);
    }
  }, [animate, step]);

  // Normalize an index that landed on the clones back into the middle copy.
  const wrap = useCallback((i: number) => N + ((((i - N) % N) + N) % N), []);

  // After an animated slide settles on a clone boundary, snap the offset back
  // into the middle copy with the transition disabled — visually identical, so
  // the jump is invisible.
  const onSlideRest = useCallback(
    (e: React.TransitionEvent) => {
      if (e.target !== trackRef.current || e.propertyName !== "transform") return;
      if (index < N || index >= 2 * N) {
        setAnimate(false);
        setIndex((i) => wrap(i));
      }
    },
    [index, wrap]
  );

  // Reduced motion gets no transitionend (transition is "none"), so normalize
  // the index here instead — manual nav still works, it just jumps.
  useEffect(() => {
    if (reduce && (index < N || index >= 2 * N)) setIndex((i) => wrap(i));
  }, [reduce, index, wrap]);

  const go = (dir: -1 | 1) => setIndex((i) => i + dir);

  return (
    <section className={styles.section} id="about">
      <motion.div
        className={styles.head}
        variants={cascadeContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      >
        <motion.div className={styles.heading} variants={blurRiseItem}>
          <span className={styles.eyebrow}>Measured impact, pulled from the work</span>
          <h2 className={styles.title}>
            By the <em>numbers.</em>
            <span className={styles.count}>({String(N).padStart(2, "0")})</span>
          </h2>
        </motion.div>

        <motion.div className={styles.controls} variants={blurRiseItem}>
          <button
            type="button"
            className={styles.navBtn}
            aria-label="Previous metric"
            onClick={() => go(-1)}
          >
            <Chevron dir="left" />
          </button>
          <button
            type="button"
            className={styles.navBtn}
            aria-label="Next metric"
            onClick={() => go(1)}
          >
            <Chevron dir="right" />
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.viewport}
        variants={revealVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -120px 0px" }}
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
        aria-roledescription="carousel"
        aria-label="Impact metrics"
      >
        <div
          ref={trackRef}
          className={styles.track}
          style={{
            transform: `translate3d(${-index * step}px, 0, 0)`,
            transition: animate && !reduce ? "transform 0.8s var(--ease-elegant)" : "none",
          }}
          onTransitionEnd={onSlideRest}
        >
          {RAIL.map((t, i) => (
            <figure
              className={styles.card}
              key={i}
              aria-hidden={i < N || i >= 2 * N ? true : undefined}
            >
              <QuoteMark />
              <blockquote className={styles.quote}>
                &ldquo;{renderEmphasis(t.q)}&rdquo;
              </blockquote>
              <figcaption className={styles.who}>
                <span className={styles.avatar}>{t.av}</span>
                <span className={styles.meta}>
                  <span className={styles.name}>{t.name}</span>
                  <span className={styles.role}>
                    <span className={styles.arrow}>&rarr;</span> {t.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
