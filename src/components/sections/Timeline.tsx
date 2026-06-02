import { HISTORY } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { sectionStyles } from "@/components/ui/SectionHeader";
import styles from "./Timeline.module.css";

/** Two-column career history. */
export function Timeline() {
  return (
    <Reveal className={sectionStyles.section} id="play">
      <div className={styles.timeline}>
        <div>
          <div className={styles.eyebrow}>The long way round</div>
          <h2 className={styles.title}>Where I&apos;ve been</h2>
        </div>
        <div>
          {HISTORY.map((h, i) => (
            <div className={styles.item} key={i}>
              <div>
                <div className={styles.org}>{h.org}</div>
                <div className={styles.role}>{h.role}</div>
              </div>
              <div className={styles.when}>{h.when}</div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
