import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { renderEmphasis } from "@/lib/emphasis";
import styles from "./CaseStudySection.module.css";

interface CaseStudySectionProps {
  /** Anchor id for the table-of-contents rail. */
  id: string;
  /** Mono index riding the eyebrow, e.g. "03". */
  index?: string;
  /** Quiet uppercase lead-in above the title. */
  eyebrow: string;
  /** Display title; `*asterisks*` render as italic serif accents. */
  title: string;
  /** Optional serif lede paragraph under the title. */
  lead?: string;
  children?: ReactNode;
}

/**
 * The shared shell every case-study block uses: a numbered mono eyebrow, an
 * oversized serif heading with optional italic accents, an optional lede, then
 * the block's own content — all wrapped in the house scroll-reveal. Keeping the
 * chrome here is what makes the sections read as one consistent document.
 */
export function CaseStudySection({ id, index, eyebrow, title, lead, children }: CaseStudySectionProps) {
  return (
    <Reveal id={id} className={styles.section}>
      <header className={styles.head}>
        <p className={styles.eyebrow}>
          {index ? <span className={styles.index}>{index}</span> : null}
          {eyebrow}
        </p>
        <h2 className={styles.title}>{renderEmphasis(title)}</h2>
        {lead ? <p className={styles.lead}>{renderEmphasis(lead)}</p> : null}
      </header>
      {children}
    </Reveal>
  );
}
