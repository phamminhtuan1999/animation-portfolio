import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  // Root layout's title template appends "— Tuan Pham".
  title: "Page not found",
};

/** Branded, in-voice 404 — a way back, never a dead end. */
export default function NotFound() {
  return (
    <main className={styles.wrap}>
      <p className={styles.code}>Error 404</p>
      <h1 className={styles.title}>
        This page took the <em>long way round</em>.
      </h1>
      <p className={styles.sub}>
        Whatever you were after isn&apos;t here — maybe it never was. Let&apos;s
        get you back to the good stuff.
      </p>
      <Link className={styles.home} href="/">
        Back home ↗
      </Link>
    </main>
  );
}
