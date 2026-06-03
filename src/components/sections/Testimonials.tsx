import { QUOTES } from "@/data/portfolio";
import { renderEmphasis } from "@/lib/emphasis";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import styles from "./Testimonials.module.css";

/** 2×2 endorsement grid; `*word*` segments render as italic emphasis. */
export function Testimonials() {
  return (
    <section className={styles.section} id="about">
      <SectionHeader
        eyebrow="From people I've worked with"
        title="Kind *words.*"
        count={`(${String(QUOTES.length).padStart(2, "0")})`}
      />
      <Reveal as="div">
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
    </section>
  );
}
