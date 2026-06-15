"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Lightbox } from "@/components/ui/Lightbox";
import styles from "./MermaidDiagram.module.css";

interface MermaidDiagramProps {
  /** Raw Mermaid source (e.g. the contents of architecture.mmd). */
  chart: string;
  /** Accessible label for the rendered diagram. */
  title?: string;
}

/**
 * Renders a Mermaid diagram client-side, themed to the portfolio's light
 * palette. Mermaid is heavy and DOM-dependent, so it's dynamically imported in
 * an effect (never on the server). If rendering fails, the raw source is shown
 * in a scrollable code block rather than crashing the page.
 */
export function MermaidDiagram({ chart, title = "System architecture diagram" }: MermaidDiagramProps) {
  const reactId = useId();
  const renderId = `mermaid-${reactId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(false);
  const [svg, setSvg] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          fontFamily: "var(--font-interface), Inter, system-ui, sans-serif",
          themeVariables: {
            fontSize: "13px",
            background: "transparent",
            primaryColor: "#FFFFFF",
            primaryTextColor: "#1A1A1A",
            primaryBorderColor: "rgba(26, 26, 26, 0.28)",
            secondaryColor: "#F2F5EC",
            tertiaryColor: "#F9F9F9",
            lineColor: "#8A8A8A",
            textColor: "#1A1A1A",
            clusterBkg: "rgba(26, 26, 26, 0.025)",
            clusterBorder: "rgba(26, 26, 26, 0.16)",
            titleColor: "#1A1A1A",
            edgeLabelBackground: "#F9F9F9",
            nodeBorder: "rgba(26, 26, 26, 0.28)",
          },
        });

        const { svg } = await mermaid.render(renderId, chart);
        if (!cancelled) {
          setSvg(svg);
          if (containerRef.current) containerRef.current.innerHTML = svg;
        }
      } catch {
        if (!cancelled) setError(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [chart, renderId]);

  if (error) {
    return (
      <pre className={styles.fallback} aria-label={title}>
        {chart}
      </pre>
    );
  }

  return (
    <figure className={styles.figure}>
      {svg ? (
        <button
          type="button"
          className={styles.expand}
          onClick={() => setOpen(true)}
          aria-label="Open diagram preview"
        >
          <svg width="15" height="15" viewBox="0 0 15 15" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M9 1.5h4.5V6M6 13.5H1.5V9M13.5 1.5L8.5 6.5M1.5 13.5L6.5 8.5" strokeLinecap="round" />
          </svg>
          Expand
        </button>
      ) : null}
      <div
        className={styles.scroll}
        role={svg ? "button" : undefined}
        tabIndex={svg ? 0 : undefined}
        aria-label={svg ? "Open diagram preview" : undefined}
        data-zoom={svg ? "" : undefined}
        onClick={() => svg && setOpen(true)}
        onKeyDown={(e) => {
          if (svg && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        <div ref={containerRef} className={styles.diagram} role="img" aria-label={title} />
      </div>

      <Lightbox open={open} onClose={() => setOpen(false)} html={svg} title={title} />
    </figure>
  );
}
