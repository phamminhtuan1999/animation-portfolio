import type { AiSystem as AiSystemData } from "@/data/projects/schema";
import styles from "./AiSystem.module.css";

interface AiSystemProps {
  ai?: AiSystemData;
}

const STRATEGIES: { key: keyof AiSystemData; label: string }[] = [
  { key: "promptingStrategy", label: "Prompting" },
  { key: "evaluationStrategy", label: "Evaluation" },
  { key: "costOptimization", label: "Cost optimization" },
  { key: "fallbackStrategy", label: "Fallback" },
];

/**
 * The applied-AI breakdown: model tiers and use-cases as lists, the four
 * strategy narratives (prompting / evaluation / cost / fallback) as a labelled
 * stack, and risks as a final list. Every block is omitted when its field is
 * absent, so this renders for any project with even a partial `aiSystem`.
 */
export function AiSystem({ ai }: AiSystemProps) {
  if (!ai) return null;

  const strategies = STRATEGIES.map((s) => ({ ...s, text: ai[s.key] })).filter(
    (s): s is { key: keyof AiSystemData; label: string; text: string } => typeof s.text === "string" && s.text.length > 0
  );

  const hasContent =
    (ai.models?.length ?? 0) > 0 ||
    (ai.useCases?.length ?? 0) > 0 ||
    strategies.length > 0 ||
    (ai.risks?.length ?? 0) > 0;
  if (!hasContent) return null;

  return (
    <div className={styles.wrap}>
      {(ai.models?.length ?? 0) > 0 || (ai.useCases?.length ?? 0) > 0 ? (
        <div className={styles.cols}>
          {ai.models && ai.models.length > 0 ? (
            <section className={styles.col}>
              <h3 className={styles.colLabel}>Models</h3>
              <ul className={styles.bullets}>
                {ai.models.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {ai.useCases && ai.useCases.length > 0 ? (
            <section className={styles.col}>
              <h3 className={styles.colLabel}>Use cases</h3>
              <ul className={styles.bullets}>
                {ai.useCases.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      ) : null}

      {strategies.length > 0 ? (
        <dl className={styles.strategies}>
          {strategies.map((s) => (
            <div key={s.key} className={styles.strategy}>
              <dt>{s.label}</dt>
              <dd>{s.text}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {ai.risks && ai.risks.length > 0 ? (
        <section className={styles.risks}>
          <h3 className={styles.colLabel}>Risks &amp; mitigations</h3>
          <ul className={styles.bullets}>
            {ai.risks.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
