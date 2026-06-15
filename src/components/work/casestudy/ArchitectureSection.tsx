import type { Architecture } from "@/data/projects/schema";
import { MermaidDiagram } from "./MermaidDiagram";
import styles from "./ArchitectureSection.module.css";

interface ArchitectureSectionProps {
  architecture?: Architecture;
  /** Raw Mermaid source for the system diagram. */
  diagram?: string;
}

/** Architecture fields rendered as labelled prose (overview is the lead copy). */
const FIELDS: { key: keyof Architecture; label: string }[] = [
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "database", label: "Database" },
  { key: "dataFlow", label: "Data flow" },
  { key: "security", label: "Security" },
  { key: "scalability", label: "Scalability" },
];

/**
 * The system-design block: the Mermaid architecture diagram up top (when
 * present), then the per-layer narrative as a labelled stack. The `overview`
 * field is intentionally not rendered here — the page surfaces it as the
 * section lead so it isn't duplicated.
 */
export function ArchitectureSection({ architecture, diagram }: ArchitectureSectionProps) {
  const fields = architecture
    ? FIELDS.map((f) => ({ ...f, text: architecture[f.key] })).filter(
        (f): f is { key: keyof Architecture; label: string; text: string } =>
          typeof f.text === "string" && f.text.length > 0
      )
    : [];

  if (!diagram && fields.length === 0) return null;

  return (
    <div className={styles.wrap}>
      {diagram ? <MermaidDiagram chart={diagram} /> : null}

      {fields.length > 0 ? (
        <dl className={styles.layers}>
          {fields.map((f) => (
            <div key={f.key} className={styles.layer}>
              <dt>{f.label}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  );
}
