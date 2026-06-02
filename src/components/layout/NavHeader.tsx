import { LocalClock } from "@/components/ui/LocalClock";
import styles from "./NavHeader.module.css";

/**
 * Fixed header with mix-blend-difference: just the wordmark and a live
 * "open for work" status with the visitor's local time — navigation
 * lives in the floating MenuDock.
 */
export function NavHeader() {
  return (
    <header className={styles.nav}>
      <a className={styles.logo} href="#top">
        Studio Portfolio
      </a>
      <div className={styles.status}>
        <LocalClock />
        <span className={styles.beacon}>
          <span className={styles.beaconPing} />
          <span className={styles.beaconDot} />
        </span>
        <span>Open for work</span>
      </div>
    </header>
  );
}
