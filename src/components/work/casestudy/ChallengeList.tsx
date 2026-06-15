import type { EngineeringChallenge } from "@/data/projects/schema";
import styles from "./ChallengeList.module.css";

interface ChallengeListProps {
  challenges?: EngineeringChallenge[];
  /** Show at most this many challenges (highest-value first, as authored). */
  limit?: number;
  /**
   * Compact mode for a recruiter-skim: keep the decision spine
   * (problem → decision → tradeoffs → lesson) and drop the constraints,
   * options-considered, and outcome detail that read as documentation.
   */
  compact?: boolean;
}

/** A labelled prose row inside a challenge card, omitted when empty. */
function Row({ label, text }: { label: string; text?: string }) {
  if (!text) return null;
  return (
    <div className={styles.row}>
      <dt>{label}</dt>
      <dd>{text}</dd>
    </div>
  );
}

/** A bulleted sub-list (constraints / options), omitted when empty. */
function SubList({ label, items }: { label: string; items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <div className={styles.subList}>
      <p className={styles.subLabel}>{label}</p>
      <ul>
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Engineering challenges told as STAR-style cards: the problem as a lede, the
 * constraints and options weighed, the decision and its tradeoffs, the outcome,
 * and the lesson as a closing pull-quote. Each part is guarded so a partially
 * filled challenge still reads coherently.
 */
export function ChallengeList({ challenges, limit, compact = false }: ChallengeListProps) {
  if (!challenges || challenges.length === 0) return null;

  const shown = limit != null ? challenges.slice(0, limit) : challenges;

  return (
    <ol className={styles.list}>
      {shown.map((c, i) => (
        <li key={c.title} className={styles.card}>
          <div className={styles.cardHead}>
            <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            <h3 className={styles.title}>{c.title}</h3>
          </div>

          {c.problem ? <p className={styles.problem}>{c.problem}</p> : null}

          {!compact && ((c.constraints?.length ?? 0) > 0 || (c.optionsConsidered?.length ?? 0) > 0) ? (
            <div className={styles.subGrid}>
              <SubList label="Constraints" items={c.constraints} />
              <SubList label="Options considered" items={c.optionsConsidered} />
            </div>
          ) : null}

          {c.decision || c.tradeoffs || (!compact && c.outcome) ? (
            <dl className={styles.rows}>
              <Row label="Decision" text={c.decision} />
              <Row label="Tradeoffs" text={c.tradeoffs} />
              {!compact ? <Row label="Outcome" text={c.outcome} /> : null}
            </dl>
          ) : null}

          {c.lessonLearned ? (
            <blockquote className={styles.lesson}>
              <span className={styles.lessonLabel}>Lesson</span>
              {c.lessonLearned}
            </blockquote>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
