"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { slowMoSpring } from "@/lib/motion";
import styles from "./Annotation.module.css";

interface AnnotationProps {
  /** Badge copy. Pass pre-rendered emphasis for italic accent words. */
  children: ReactNode;
  /** lime: solid accent badge, all-italic. ink: dark badge, roman serif with accent italics. */
  tone?: "lime" | "ink";
  /** Reveal delay (s) so the sticker lands after its headline settles. */
  delay?: number;
}

/**
 * Hand-annotated aside: a slightly-rotated sticker badge over a hand-drawn
 * SVG arrow, springing in (scale + rotate) once in view. Decorative only
 * (aria-hidden). Position it via a wrapper element — it must not carry a
 * CSS translate itself, or the spring's transform would overwrite it.
 */
export function Annotation({ children, tone = "lime", delay = 0.5 }: AnnotationProps) {
  return (
    <motion.span
      className={`${styles.note} ${tone === "ink" ? styles.ink : styles.lime}`}
      initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ ...slowMoSpring, delay }}
      aria-hidden
    >
      <span className={styles.badge}>{children}</span>
      <svg className={styles.arrow} viewBox="0 0 120 92" fill="none">
        <path
          d="M113 9C88 3 34 9 16 66"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M16 66l21-4M16 66l7-20"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.span>
  );
}
