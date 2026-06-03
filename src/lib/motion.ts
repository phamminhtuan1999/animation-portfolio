import type { SpringOptions, Transition, Variants } from "framer-motion";

/**
 * House spring configs, lifted verbatim from the design brief's
 * Framer-Motion animation matrix. Everything moves on a spring.
 * These bare `SpringOptions` are what `useSpring` consumes directly.
 */
export const premiumSpringOptions: SpringOptions = {
  stiffness: 280,
  damping: 30,
  mass: 0.8,
};

export const slowMoSpringOptions: SpringOptions = {
  stiffness: 120,
  damping: 20,
  mass: 1,
};

/** `Transition` form (with `type: "spring"`) for variants/animate props. */
export const premiumSpring: Transition = { type: "spring", ...premiumSpringOptions };
export const slowMoSpring: Transition = { type: "spring", ...slowMoSpringOptions };

/** Elegant ease used for scroll-reveal opacity/translate tweens. */
export const easeElegant = [0.16, 1, 0.3, 1] as const;

/**
 * Scroll-reveal: sections fade + slide up as they enter the viewport.
 * opacity 0→1, y 40→0 over 0.8s with the elegant cubic-bezier.
 */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeElegant },
  },
};

/**
 * Display-header cascade (section headers + closing CTA): the container
 * staggers its children; each child rises + un-blurs on the elegant
 * tween. Blur must TWEEN, never spring — springs overshoot into a
 * negative blur radius (see wordChild).
 */
export const cascadeContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.04 } },
};

export const blurRiseItem: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(7px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: easeElegant },
  },
};

/**
 * Word-pull-up reveal for headlines. The container staggers each word
 * by 0.08s; each word rises + un-blurs on the slow-mo spring.
 */
export const wordContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.08 },
  },
};

export const wordChild: Variants = {
  hidden: { y: "0.45em", opacity: 0, filter: "blur(4px)" },
  visible: {
    y: "0em",
    opacity: 1,
    filter: "blur(0px)",
    // Springs overshoot — fine for y, invalid for blur (negative radius
    // logs "Invalid keyframe value" warnings). Tween the filter instead.
    transition: {
      ...slowMoSpring,
      filter: { duration: 0.5, ease: easeElegant },
    },
  },
};
