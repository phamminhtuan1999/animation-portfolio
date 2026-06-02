import { QUOTES } from "@/data/portfolio";
import { renderEmphasis } from "@/lib/emphasis";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader, sectionStyles } from "@/components/ui/SectionHeader";
import styles from "./Testimonials.module.css";

/** 2×2 endorsement grid; `*word*` segments render as italic emphasis. */
export function Testimonials() {
  return (
    <Reveal className={sectionStyles.section} id="about">
      <SectionHeader eyebrow="Kind words" title="People I've worked with" count="(04)" />
      <div className={styles.grid}>
        {QUOTES.map((t, i) => (
          <div className={styles.card} key={i}>
            <div className={styles.quote}>&ldquo;{renderEmphasis(t.q)}&rdquo;</div>
            <div className={styles.who}>
              <div className={styles.avatar}>{t.av}</div>
              <div>
                <div className={styles.name}>{t.name}</div>
                <div className={styles.role}>{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
