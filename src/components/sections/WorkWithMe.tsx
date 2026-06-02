"use client";

import { motion, type Variants } from "framer-motion";
import { easeElegant, slowMoSpring } from "@/lib/motion";
import styles from "./WorkWithMe.module.css";

const LINKS = [
  { label: "Email", href: "mailto:hello@example.com", accent: false },
  { label: "LinkedIn", href: "https://www.linkedin.com", accent: false },
  { label: "@studioportfolio", href: "https://www.instagram.com", accent: true },
];

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.04 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(7px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: easeElegant },
  },
};

/**
 * Minimal closing CTA: a single oversized serif "Work with me." on the
 * warm canvas, a small "Still here?" lead-in, a playful hand-annotated
 * aside, and quiet contact links. Shared by the home page and each case
 * study (where `id="case-end"` cues the dock's closing move).
 */
export function WorkWithMe({ id }: { id?: string }) {
  return (
    <section id={id} className={styles.wrap}>
      <motion.div
        className={styles.inner}
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      >
        <motion.span className={styles.eyebrow} variants={item}>
          Still here?
        </motion.span>

        <div className={styles.headlineRow}>
          <motion.h2 className={styles.headline} variants={item}>
            Work with <em>me.</em>
          </motion.h2>

          {/* Handwritten aside, pinned to the headline's upper-right. */}
          <motion.span
            className={styles.note}
            initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ ...slowMoSpring, delay: 0.5 }}
            aria-hidden
          >
            <span className={styles.noteBadge}>I know you want to</span>
            <svg className={styles.noteArrow} viewBox="0 0 120 92" fill="none">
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
        </div>

        <motion.div className={styles.links} variants={item}>
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={l.accent ? styles.linkAccent : styles.link}
            >
              {l.label}
            </a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
