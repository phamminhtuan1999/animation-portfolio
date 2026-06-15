import type { Feature } from "@/data/projects/schema";
import styles from "./FeatureList.module.css";

interface FeatureListProps {
  features?: Feature[];
}

const PRIORITY_RANK: Record<string, number> = { high: 0, medium: 1, low: 2 };

function rank(p?: string): number {
  return PRIORITY_RANK[p ?? ""] ?? 3;
}

/**
 * Feature cards, ordered by portfolio priority. Each card leads with title +
 * status, then the description, the user problem and business value as labelled
 * lines, and technical highlights as a list — every sub-part guarded so a
 * sparse feature still renders cleanly.
 */
export function FeatureList({ features }: FeatureListProps) {
  if (!features || features.length === 0) return null;

  const ordered = features
    .map((f, i) => ({ f, i }))
    .sort((a, b) => rank(a.f.portfolioPriority) - rank(b.f.portfolioPriority) || a.i - b.i)
    .map((x) => x.f);

  return (
    <ul className={styles.list}>
      {ordered.map((feature) => (
        <li key={feature.title} className={styles.card}>
          <div className={styles.cardHead}>
            <h3 className={styles.title}>{feature.title}</h3>
            {feature.status ? <span className={styles.status}>{feature.status}</span> : null}
          </div>

          <p className={styles.description}>{feature.description}</p>

          {feature.userProblem || feature.businessValue ? (
            <dl className={styles.facets}>
              {feature.userProblem ? (
                <div>
                  <dt>The problem</dt>
                  <dd>{feature.userProblem}</dd>
                </div>
              ) : null}
              {feature.businessValue ? (
                <div>
                  <dt>Why it matters</dt>
                  <dd>{feature.businessValue}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}

          {feature.technicalHighlights && feature.technicalHighlights.length > 0 ? (
            <ul className={styles.highlights}>
              {feature.technicalHighlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
