"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import styles from "./Lightbox.module.css";

interface LightboxProps {
  open: boolean;
  onClose: () => void;
  /** Raster image to preview. */
  src?: string;
  /** Inline SVG markup to preview (e.g. a rendered diagram). */
  html?: string;
  alt?: string;
  /** Short label shown in the toolbar. */
  title?: string;
  /** Optional gallery navigation. */
  onPrev?: () => void;
  onNext?: () => void;
  /** 0-based position + count, shown as "2 / 5" when both are provided. */
  index?: number;
  total?: number;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 6;

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

/**
 * A full-screen image/diagram previewer with zoom + pan. Opens in a portal over
 * everything, locks page scroll (and Lenis) while open, and supports wheel /
 * buttons / double-click to zoom, drag to pan, Escape to close, and arrow keys
 * to move through a gallery. Works for both raster `src` images and inline
 * `html` SVG (which stays crisp at any zoom).
 */
export function Lightbox({
  open,
  onClose,
  src,
  html,
  alt = "",
  title,
  onPrev,
  onNext,
  index,
  total,
}: LightboxProps) {
  const [mounted, setMounted] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [stageW, setStageW] = useState(0);
  const [baseW, setBaseW] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  // Mirrors `zoom` synchronously so rapid clicks accumulate (state lags a frame).
  const zoomRef = useRef(1);
  // Pending scroll target so a wheel/button zoom can keep a point anchored.
  const anchorRef = useRef<{ x: number; y: number } | null>(null);
  // Pointer-drag panning state.
  const dragRef = useRef<{ x: number; y: number; left: number; top: number; moved: boolean } | null>(null);

  useEffect(() => setMounted(true), []);

  // Reset zoom whenever the previewed media changes or the box (re)opens.
  useEffect(() => {
    if (open) {
      zoomRef.current = 1;
      setZoom(1);
    }
  }, [open, src, html]);

  // Measure the stage so we can size content to fit, and keep it in sync.
  useLayoutEffect(() => {
    if (!open) return;
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => setStageW(stage.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [open]);

  // Lock page scroll (and Lenis smooth-scroll) while the overlay is up.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    return () => {
      document.body.style.overflow = prev;
      lenis?.start();
    };
  }, [open]);

  const fitW = baseW > 0 ? Math.min(baseW, stageW * 0.98) : stageW * 0.98;
  const displayW = fitW * zoom;

  // Apply any anchor scroll after the new width lands in the DOM.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const a = anchorRef.current;
    if (stage && a) {
      stage.scrollLeft = a.x;
      stage.scrollTop = a.y;
      anchorRef.current = null;
    }
  }, [zoom, stageW, baseW]);

  // Zoom to `next`, keeping the content point under (clientX, clientY) fixed.
  const zoomTo = useCallback((next: number, clientX?: number, clientY?: number) => {
    const stage = stageRef.current;
    const clamped = clamp(next, MIN_ZOOM, MAX_ZOOM);
    if (stage && clientX != null && clientY != null) {
      const rect = stage.getBoundingClientRect();
      const px = clientX - rect.left + stage.scrollLeft;
      const py = clientY - rect.top + stage.scrollTop;
      const r = clamped / zoomRef.current;
      anchorRef.current = { x: px * r - (clientX - rect.left), y: py * r - (clientY - rect.top) };
    }
    zoomRef.current = clamped;
    setZoom(clamped);
  }, []);

  const zoomAtCenter = useCallback(
    (factor: number) => {
      const stage = stageRef.current;
      const rect = stage?.getBoundingClientRect();
      zoomTo(
        zoomRef.current * factor,
        rect ? rect.left + rect.width / 2 : undefined,
        rect ? rect.top + rect.height / 2 : undefined
      );
    },
    [zoomTo]
  );

  const resetZoom = useCallback(() => {
    zoomRef.current = 1;
    setZoom(1);
  }, []);

  // Keyboard: Escape closes, arrows navigate, +/- zoom.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && onPrev) onPrev();
      else if (e.key === "ArrowRight" && onNext) onNext();
      else if (e.key === "+" || e.key === "=") zoomAtCenter(1.4);
      else if (e.key === "-") zoomAtCenter(1 / 1.4);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, onPrev, onNext, zoomAtCenter]);

  // Native (non-passive) wheel listener so preventDefault reliably stops the
  // page/stage from scrolling and the gesture zooms instead.
  useEffect(() => {
    if (!open) return;
    const stage = stageRef.current;
    if (!stage) return;
    const handler = (e: WheelEvent) => {
      e.preventDefault();
      zoomTo(zoomRef.current * (e.deltaY < 0 ? 1.18 : 1 / 1.18), e.clientX, e.clientY);
    };
    stage.addEventListener("wheel", handler, { passive: false });
    return () => stage.removeEventListener("wheel", handler);
  }, [open, zoomTo]);

  function onPointerDown(e: ReactPointerEvent) {
    const stage = stageRef.current;
    if (!stage) return;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    dragRef.current = { x: e.clientX, y: e.clientY, left: stage.scrollLeft, top: stage.scrollTop, moved: false };
  }

  function onPointerMove(e: ReactPointerEvent) {
    const drag = dragRef.current;
    const stage = stageRef.current;
    if (!drag || !stage) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) drag.moved = true;
    stage.scrollLeft = drag.left - dx;
    stage.scrollTop = drag.top - dy;
  }

  function onPointerUp(e: ReactPointerEvent) {
    const drag = dragRef.current;
    dragRef.current = null;
    // A click on the empty stage (not a drag, not on the content) closes.
    if (drag && !drag.moved && !contentRef.current?.contains(e.target as Node)) onClose();
  }

  function onDoubleClick(e: ReactMouseEvent) {
    zoomTo(zoomRef.current > 1 ? 1 : 2.5, e.clientX, e.clientY);
  }

  if (!mounted || !open) return null;

  const canPan = displayW > stageW;

  return createPortal(
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={title ?? alt ?? "Image preview"}>
      <div className={styles.toolbar}>
        <span className={styles.title}>
          {title}
          {typeof index === "number" && typeof total === "number" ? (
            <span className={styles.counter}>
              {index + 1} / {total}
            </span>
          ) : null}
        </span>
        <div className={styles.tools}>
          <button type="button" className={styles.tool} onClick={() => zoomAtCenter(1 / 1.4)} aria-label="Zoom out">
            −
          </button>
          <button type="button" className={styles.tool} onClick={resetZoom} aria-label="Reset zoom">
            {Math.round(zoom * 100)}%
          </button>
          <button type="button" className={styles.tool} onClick={() => zoomAtCenter(1.4)} aria-label="Zoom in">
            +
          </button>
          <button type="button" className={`${styles.tool} ${styles.close}`} onClick={onClose} aria-label="Close preview">
            ✕
          </button>
        </div>
      </div>

      {onPrev ? (
        <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={onPrev} aria-label="Previous">
          ‹
        </button>
      ) : null}
      {onNext ? (
        <button type="button" className={`${styles.nav} ${styles.next}`} onClick={onNext} aria-label="Next">
          ›
        </button>
      ) : null}

      <div
        ref={stageRef}
        className={styles.stage}
        data-pan={canPan ? "" : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onDoubleClick={onDoubleClick}
      >
        <div className={styles.center}>
          {src ? (
            <div ref={contentRef} className={styles.media} style={{ width: displayW || undefined }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={styles.img}
                src={src}
                alt={alt}
                draggable={false}
                onLoad={(e) => setBaseW(e.currentTarget.naturalWidth)}
              />
            </div>
          ) : html ? (
            <div
              ref={contentRef}
              className={`${styles.media} ${styles.svg}`}
              style={{ width: displayW || undefined }}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  );
}
