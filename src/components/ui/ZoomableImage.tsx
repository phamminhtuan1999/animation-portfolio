"use client";

import { useState } from "react";
import { Lightbox } from "./Lightbox";
import styles from "./ZoomableImage.module.css";

interface ZoomableImageProps {
  src: string;
  alt: string;
  /** Class applied to the inner <img> (e.g. the framed-shot style). */
  imgClassName?: string;
  loading?: "eager" | "lazy";
  /** Toolbar label in the preview; defaults to `alt`. */
  title?: string;
}

/**
 * An <img> that opens a zoom/pan {@link Lightbox} on click. A thin client
 * wrapper so server components (e.g. the case-study hero) can offer image
 * previews without becoming client components themselves.
 */
export function ZoomableImage({ src, alt, imgClassName, loading = "lazy", title }: ZoomableImageProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen(true)}
        aria-label={`Open preview: ${alt}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={imgClassName} src={src} alt={alt} loading={loading} draggable={false} />
        <span className={styles.zoom} aria-hidden>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="6" cy="6" r="4.2" />
            <path d="M9.2 9.2L12.5 12.5M6 4.2v3.6M4.2 6h3.6" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <Lightbox open={open} onClose={() => setOpen(false)} src={src} alt={alt} title={title ?? alt} />
    </>
  );
}
