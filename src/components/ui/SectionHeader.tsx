"use client";

import { motion } from "framer-motion";
import { blurRiseItem, cascadeContainer } from "@/lib/motion";
import { renderEmphasis } from "@/lib/emphasis";
import { Annotation } from "@/components/ui/Annotation";
import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
  /** Quiet sentence-case lead-in above the title, e.g. "Still here?". */
  eyebrow: string;
  /** Display title; `*asterisks*` render as italic serif accents. */
  title: string;
  /** Mono count riding the title's baseline, e.g. "(05)". */
  count?: string;
  /** Hand-annotated sticker pinned to the title's upper-right; supports `*emphasis*`. */
  note?: string;
  /** Sticker tone — dark by default so it reads against the warm canvas. */
  noteTone?: "lime" | "ink";
}

/**
 * Editorial display header shared by every section — the same language as
 * the closing "Work with me." moment: a quiet lead-in, one oversized serif
 * line with italic accents, a mono count, and an optional hand-annotated
 * aside. Reveals with the staggered blur-rise cascade.
 */
export function SectionHeader({ eyebrow, title, count, note, noteTone = "ink" }: SectionHeaderProps) {
  return (
    <motion.header
      className={styles.head}
      variants={cascadeContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
    >
      <motion.span className={styles.eyebrow} variants={blurRiseItem}>
        {eyebrow}
      </motion.span>

      <div className={styles.titleRow}>
        <motion.h2 className={styles.title} variants={blurRiseItem}>
          {renderEmphasis(title)}
          {count ? <span className={styles.count}>{count}</span> : null}
        </motion.h2>

        {note ? (
          <span className={styles.noteSlot}>
            <Annotation tone={noteTone}>{renderEmphasis(note)}</Annotation>
          </span>
        ) : null}
      </div>
    </motion.header>
  );
}
