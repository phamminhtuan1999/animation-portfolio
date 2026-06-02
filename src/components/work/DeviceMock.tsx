import type { CSSProperties } from "react";
import type { Project } from "@/data/portfolio";
import styles from "./DeviceMock.module.css";

/** Deterministic bar heights (%) for the placeholder dashboard chart. */
const CHART = [34, 58, 42, 78, 52, 88, 66, 96];
/** Deterministic line widths (%) for the placeholder phone copy. */
const LINES = [92, 84, 70, 88, 62, 90, 45];

/**
 * Placeholder case-study art: an abstract laptop dashboard or phone
 * screen rendered in CSS, tinted per project. Shared by the work ledger
 * canvases and the case-study hero bands. Swap for real screenshots when
 * available.
 */
export function DeviceMock({ project }: { project: Project }) {
  const tint = { "--tint": project.tint } as CSSProperties;

  if (project.device === "phone") {
    return (
      <div className={styles.phone} style={tint}>
        <div className={styles.phoneNotch} />
        <div className={styles.mockLines}>
          {LINES.map((w, i) => (
            <i key={i} style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className={styles.phoneActionGhost} />
        <div className={styles.phoneAction} />
      </div>
    );
  }

  return (
    <div className={styles.laptop} style={tint}>
      <div className={styles.screen}>
        <div className={styles.chromeBar}>
          <i />
          <i />
          <i />
        </div>
        <div className={styles.screenBody}>
          <div className={styles.mockSide}>
            <i data-active />
            <i />
            <i />
            <i />
          </div>
          <div className={styles.mockMain}>
            <div className={styles.mockStats}>
              {[0, 1, 2].map((i) => (
                <div className={styles.statCard} key={i}>
                  <i className={styles.statLabel} />
                  <i className={styles.statNum} />
                </div>
              ))}
            </div>
            <div className={styles.mockChart}>
              {CHART.map((h, i) => (
                <i key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.deck} />
    </div>
  );
}
