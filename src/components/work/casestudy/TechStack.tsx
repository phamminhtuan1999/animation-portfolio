import type { TechStack as TechStackData } from "@/data/projects/schema";
import styles from "./TechStack.module.css";

interface TechStackProps {
  stack?: TechStackData;
}

/** Human label for each known stack group; unknown keys are title-cased. */
const GROUP_LABELS: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  ai: "AI",
  infrastructure: "Infrastructure",
  integrations: "Integrations",
};

function labelFor(key: string): string {
  return GROUP_LABELS[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
}

/** Grouped tech-stack chips. Renders nothing when no group has entries. */
export function TechStack({ stack }: TechStackProps) {
  if (!stack) return null;

  const groups = Object.entries(stack).filter(
    (entry): entry is [string, string[]] => Array.isArray(entry[1]) && entry[1].length > 0
  );
  if (groups.length === 0) return null;

  return (
    <div className={styles.grid}>
      {groups.map(([key, items]) => (
        <section key={key} className={styles.group}>
          <h3 className={styles.groupLabel}>{labelFor(key)}</h3>
          <ul className={styles.chips}>
            {items.map((item) => (
              <li key={item} className={styles.chip}>
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
