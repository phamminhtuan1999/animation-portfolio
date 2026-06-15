"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./CaseStudyToc.module.css";

export interface TocItem {
  id: string;
  label: string;
}

interface CaseStudyTocProps {
  /** Where the "Back" link returns to. */
  backHref: string;
  items: TocItem[];
}

/**
 * Sticky case-study rail: a back link plus an anchor list that scroll-spies the
 * active section via IntersectionObserver, mirroring the highlight pattern used
 * elsewhere in the site. Purely presentational — anchors still work without JS.
 */
export function CaseStudyToc({ backHref, items }: CaseStudyTocProps) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // Bias the active band toward the upper third of the viewport.
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );

    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className={styles.rail}>
      <Link className={styles.back} href={backHref}>
        <span aria-hidden>←</span> Back
      </Link>
      <nav className={styles.toc} aria-label="On this page">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={active === item.id ? styles.activeLink : undefined}
            aria-current={active === item.id ? "true" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
