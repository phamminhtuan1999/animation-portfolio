"use client";

import { motion } from "framer-motion";
import { blurRiseItem, cascadeContainer } from "@/lib/motion";
import { Annotation } from "@/components/ui/Annotation";
import styles from "./WorkWithMe.module.css";

const LINKS = [
  { label: "phamminhtuan1999@gmail.com", href: "mailto:phamminhtuan1999@gmail.com", accent: true, newTab: false },
  { label: "Résumé (PDF)", href: "/resume.pdf", accent: false, newTab: true },
];

/**
 * Minimal closing CTA: a single oversized serif "Work with me." on the
 * warm canvas, a small "Still here?" lead-in, a playful hand-annotated
 * aside, and quiet contact links. Shared by the home page and each case
 * study (where `id="case-end"` cues the dock's closing move).
 */
export function WorkWithMe({ id }: { id?: string }) {
  return (
    // A <footer> on purpose: MenuDock measures its footer-zone boundary off
    // document.querySelector("footer") — a plain <section> never trips it.
    <footer id={id} className={styles.wrap}>
      <motion.div
        className={styles.inner}
        variants={cascadeContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      >
        <motion.span className={styles.eyebrow} variants={blurRiseItem}>
          Still here?
        </motion.span>

        <div className={styles.headlineRow}>
          <motion.h2 className={styles.headline} variants={blurRiseItem}>
            Work with <em>me.</em>
          </motion.h2>

          {/* Handwritten aside, pinned to the headline's upper-right. */}
          <span className={styles.note}>
            <Annotation tone="lime">I know you want to</Annotation>
          </span>
        </div>

        <motion.div className={styles.links} variants={blurRiseItem}>
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.newTab ? "_blank" : undefined}
              rel={l.newTab ? "noopener noreferrer" : undefined}
              className={l.accent ? styles.linkAccent : styles.link}
            >
              {l.label}
            </a>
          ))}
        </motion.div>
      </motion.div>
    </footer>
  );
}
