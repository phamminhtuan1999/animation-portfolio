"use client";

import { useState } from "react";
import { Lightbox } from "@/components/ui/Lightbox";
import type { ResolvedScreenshot } from "@/data/projects/schema";
import styles from "./ScreenshotGallery.module.css";

interface ScreenshotGalleryProps {
  screenshots: ResolvedScreenshot[];
  /** Skip this many leading shots (e.g. the one already used in the hero). */
  skip?: number;
  /** Cap the number of shots shown after skipping (curated walkthrough). */
  limit?: number;
}

/**
 * Product screenshots as framed cards with title, route, and caption. Each shot
 * is clickable to open a zoom/pan lightbox that pages through the gallery. Skips
 * the shots already shown elsewhere (the hero), caps to `limit` when curating a
 * short walkthrough, and renders nothing when none remain.
 */
export function ScreenshotGallery({ screenshots, skip = 0, limit }: ScreenshotGalleryProps) {
  const shots = screenshots.slice(skip, limit != null ? skip + limit : undefined);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  if (shots.length === 0) return null;

  const active = openIndex != null ? shots[openIndex] : null;

  return (
    <>
      <ul className={styles.grid}>
        {shots.map((shot, i) => (
          <li key={shot.src} className={styles.card}>
            <button
              type="button"
              className={styles.frame}
              onClick={() => setOpenIndex(i)}
              aria-label={`Open preview: ${shot.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.img} src={shot.src} alt={shot.title} loading="lazy" />
              <span className={styles.zoom} aria-hidden>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <circle cx="6" cy="6" r="4.2" />
                  <path d="M9.2 9.2L12.5 12.5M6 4.2v3.6M4.2 6h3.6" strokeLinecap="round" />
                </svg>
              </span>
            </button>
            <div className={styles.meta}>
              <div className={styles.titleRow}>
                <h3 className={styles.title}>{shot.title}</h3>
                {shot.route ? <code className={styles.route}>{shot.route}</code> : null}
              </div>
              {shot.caption ? <p className={styles.caption}>{shot.caption}</p> : null}
            </div>
          </li>
        ))}
      </ul>

      <Lightbox
        open={active != null}
        onClose={() => setOpenIndex(null)}
        src={active?.src}
        alt={active?.title}
        title={active?.title}
        index={openIndex ?? undefined}
        total={shots.length}
        onPrev={shots.length > 1 ? () => setOpenIndex((i) => (i! - 1 + shots.length) % shots.length) : undefined}
        onNext={shots.length > 1 ? () => setOpenIndex((i) => (i! + 1) % shots.length) : undefined}
      />
    </>
  );
}
