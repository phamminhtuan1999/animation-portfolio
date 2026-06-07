"use client";

import { HISTORY } from "@/data/portfolio";
import { motion } from "framer-motion";
import { blurRiseItem, cascadeContainer, revealVariants } from "@/lib/motion";
import styles from "./Timeline.module.css";

/** Hand-drawn arrow pointing at the heading — the brand's playful annotation motif. */
function Squiggle() {
  return (
    <svg className={styles.arrow} viewBox="0 0 132 96" fill="none" aria-hidden>
      <path d="M126 11C92 7 36 15 18 74" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M18 74l25-7M18 74l8-24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Ultra-light download glyph for the résumé CTA. */
function DownloadIcon() {
  return (
    <svg
      className={styles.dl}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3.5v10.5" />
      <path d="M7.5 10.5 12 15l4.5-4.5" />
      <path d="M5 20h14" />
    </svg>
  );
}

/**
 * Career history: a status note balances the oversized "Where I've been"
 * display head (with a hand-drawn arrow), over a timeline ledger of past roles
 * — lime nodes joined by a hairline spine, org · role · date per row — closing
 * on a résumé CTA. Everything rises + un-blurs in a staggered cascade as the
 * section enters view, so the spine builds downward node by node; on hover a
 * node fills and haloes, its row leans, and the date lifts to the accent.
 */
export function Timeline() {
  return (
    <section className={styles.section} id="play">
      <motion.header
        className={styles.head}
        variants={cascadeContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      >
        <motion.p className={styles.note} variants={blurRiseItem}>
          Currently a <strong>Senior Software Engineer</strong> at Datahouse Asia, based in Ho Chi Minh City
        </motion.p>
        <motion.div className={styles.headingWrap} variants={blurRiseItem}>
          <Squiggle />
          <h2 className={styles.title}>
            <em>Where</em>
            <br />
            I&rsquo;ve been
          </h2>
        </motion.div>
      </motion.header>

      <motion.ol
        className={styles.list}
        variants={cascadeContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      >
        {HISTORY.map((h, i) => (
          <motion.li className={styles.item} key={i} variants={blurRiseItem}>
            <span className={styles.node} aria-hidden />
            <span className={styles.org}>{h.org}</span>
            <span className={styles.role}>
              {h.role}
              {h.note && <em className={styles.roleNote}>{h.note}</em>}
            </span>
            <span className={styles.when}>{h.when}</span>
          </motion.li>
        ))}
      </motion.ol>

      <motion.div
        className={styles.cta}
        variants={revealVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      >
        <a
          className={styles.resume}
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Resume
          <DownloadIcon />
        </a>
      </motion.div>
    </section>
  );
}
