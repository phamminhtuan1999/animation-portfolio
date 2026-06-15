import type { Metric } from "@/data/projects/schema";
import styles from "./MetricGrid.module.css";

interface MetricGridProps {
  metrics?: Metric[];
}

/**
 * Metrics as a stat grid: each card leads with the value in display serif, then
 * the label, an "estimated" tag where the metric isn't a hard number, and the
 * supporting description. Renders nothing when there are no metrics.
 */
export function MetricGrid({ metrics }: MetricGridProps) {
  if (!metrics || metrics.length === 0) return null;

  return (
    <ul className={styles.grid}>
      {metrics.map((m) => (
        <li key={m.label} className={styles.card}>
          <p className={styles.value}>
            {m.value}
            {m.type && m.type !== "actual" ? <span className={styles.tag}>{m.type}</span> : null}
          </p>
          <p className={styles.label}>{m.label}</p>
          {m.description ? <p className={styles.description}>{m.description}</p> : null}
        </li>
      ))}
    </ul>
  );
}
