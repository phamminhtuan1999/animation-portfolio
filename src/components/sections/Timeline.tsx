import { HISTORY } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import styles from "./Timeline.module.css";

/** Career history: display header over a centered ledger of roles. */
export function Timeline() {
  return (
    <section className={styles.section} id="play">
      <SectionHeader eyebrow="The long way round" title="Where I've *been.*" />
      <Reveal as="div">
        <div className={styles.list}>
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
      </Reveal>
    </section>
  );
}
