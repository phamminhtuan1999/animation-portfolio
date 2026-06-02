import styles from "./SectionHeader.module.css";

export { styles as sectionStyles };

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  /** Right-aligned mono count, e.g. "(05)". */
  count?: string;
}

/** Editorial section header: eyebrow + serif title with a mono count. */
export function SectionHeader({ eyebrow, title, count }: SectionHeaderProps) {
  return (
    <div className={styles.head}>
      <div>
        <div className={styles.eyebrow}>{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {count ? <span className={styles.count}>{count}</span> : null}
    </div>
  );
}
