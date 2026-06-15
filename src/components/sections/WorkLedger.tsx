"use client";

import { useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { PROJECTS, type Project } from "@/data/portfolio";
import { easeElegant, premiumSpringOptions } from "@/lib/motion";
import { DeviceMock } from "@/components/work/DeviceMock";
import { MagneticPill } from "@/components/ui/MagneticPill";
import { SectionHeader } from "@/components/ui/SectionHeader";
import styles from "./WorkLedger.module.css";

/** Fraction of a row taken by the text column. Mirrors `--split` in the CSS. */
const SPLIT = 0.38;

interface AccordionItemProps {
  label: string;
  value: string;
  open: boolean;
  onToggle: () => void;
}

/**
 * Meta accordion (Discipline / My Role / Timeline): the panel animates
 * between 0 and `height: "auto"` while the chevron rotates.
 */
function AccordionItem({ label, value, open, onToggle }: AccordionItemProps) {
  return (
    <div className={styles.acc}>
      <button type="button" className={styles.accHead} onClick={onToggle} aria-expanded={open}>
        <span>{label}</span>
        <motion.span
          className={styles.accChevron}
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.35, ease: easeElegant }}
        >
          <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden>
            <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.2" fill="none" />
          </svg>
        </motion.span>
      </button>
      <motion.div
        className={styles.accPanel}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ height: { duration: 0.4, ease: easeElegant }, opacity: { duration: 0.3 } }}
      >
        <p className={styles.accBody}>{value}</p>
      </motion.div>
    </div>
  );
}

interface LedgerRowProps {
  project: Project;
  index: number;
  total: number;
  /** Scroll progress of the whole ledger, shared by every card. */
  progress: MotionValue<number>;
}

/**
 * One project card in the stacking deck. Each card sticks to the top of the
 * viewport; as the next card scrolls up and covers it, this one scales down
 * and dims — so the scroll itself drives the motion and the stack reads with
 * depth. The last card never recedes.
 */
function LedgerRow({ project, index, total, progress }: LedgerRowProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [openKey, setOpenKey] = useState("Discipline");
  const [hovered, setHovered] = useState(false);
  const [onCanvas, setOnCanvas] = useState(false);

  const isLast = index === total - 1;
  // Earlier cards recede further (more cards land on top of them). Recede via
  // scale ONLY — cards stay fully opaque so each occludes the ones behind it;
  // dimming them translucent would let stacked cards bleed through.
  const targetScale = isLast ? 1 : 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  // The "Open" chip rides right under the cursor (a custom-cursor affordance)
  // across the dark canvas — both axes spring-tracked, GPU-driven.
  const pillXRaw = useMotionValue(0);
  const pillYRaw = useMotionValue(0);
  const pillX = useSpring(pillXRaw, premiumSpringOptions);
  const pillY = useSpring(pillYRaw, premiumSpringOptions);

  function onMove(e: ReactMouseEvent) {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    const lx = e.clientX - r.left;
    const ly = e.clientY - r.top;
    pillXRaw.set(lx + 16);
    pillYRaw.set(ly + 16);
    // Only the mockup canvas (past the text seam), inside the card, is "Open".
    const inside = lx >= 0 && lx <= r.width && ly >= 0 && ly <= r.height;
    setOnCanvas(inside && lx > r.width * SPLIT);
  }

  const meta = [
    { label: "Discipline", value: project.discipline },
    { label: "My Role", value: project.role },
    { label: "Timeline", value: project.timeline },
  ];

  // Rich case studies override the route; the rest use the thin /work page.
  const caseStudyHref = project.caseStudyHref ?? `/work/${project.slug}`;

  return (
    <article
      /* Per-project anchor so case-study Back links land on this exact row. */
      id={`project-${project.slug}`}
      className={styles.row}
      // --tint feeds the canvas glow behind the mockup (inherits to the card).
      style={{ zIndex: index, ["--tint" as string]: project.tint } as CSSProperties}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setOnCanvas(false);
      }}
      onMouseMove={onMove}
    >
      {/* Inset card: framed by the page background, it sticks while its row
          scrolls, scaling down as later cards stack over it. */}
      <motion.div
        ref={cardRef}
        className={styles.card}
        style={{ scale: reduce ? 1 : scale }}
      >
        <div className={styles.content}>
          <div className={styles.textCol}>
            <span className={styles.year}>{project.year}</span>
            <h3 className={styles.title}>{project.title}</h3>
            <p className={styles.blurb}>{project.blurb}</p>
            <div className={styles.accList}>
              {meta.map((m) => (
                <AccordionItem
                  key={m.label}
                  label={m.label}
                  value={m.value}
                  open={openKey === m.label}
                  onToggle={() => setOpenKey((k) => (k === m.label ? "" : m.label))}
                />
              ))}
            </div>
            <div className={styles.cta}>
              <MagneticPill href={caseStudyHref} className={styles.ctaPill}>
                Case study <span className={styles.ctaArrow}>↗</span>
              </MagneticPill>
            </div>
          </div>
          {/* The whole canvas opens the case study — the hover pill is its affordance. */}
          <Link
            className={styles.canvasCol}
            href={caseStudyHref}
            aria-label={`Open case study: ${project.title}`}
          >
            <DeviceMock project={project} />
          </Link>
        </div>

        {!reduce ? (
          <motion.div
            className={styles.openPill}
            style={{ x: pillX, y: pillY }}
            initial={false}
            animate={{
              opacity: hovered && onCanvas ? 1 : 0,
              scale: hovered && onCanvas ? 1 : 0.8,
            }}
            transition={{ duration: 0.22, ease: easeElegant }}
          >
            Open <span className={styles.openPillArrow}>↗</span>
          </motion.div>
        ) : null}
      </motion.div>
    </article>
  );
}

/**
 * Work ledger: a scroll-driven stacking deck of project cards — light
 * metadata column against a dark mockup canvas — with a sticky badge rail
 * collecting each project's number along the top-right as it activates.
 */
export function WorkLedger() {
  const rowsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowsRef,
    offset: ["start start", "end end"],
  });

  return (
    <section className={styles.section} id="work">
      <div className={styles.headWrap}>
        <SectionHeader
          eyebrow="Selected work"
          title="Pro*jects*"
          count={`(${String(PROJECTS.length).padStart(2, "0")})`}
          note="Shipped to *production*."
        />
      </div>

      <div ref={rowsRef} className={styles.rows}>
        {PROJECTS.map((p, i) => (
          <LedgerRow
            key={p.idx}
            project={p}
            index={i}
            total={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}

        {/* Badge rail: each badge lives in its own absolutely-positioned lane
            running from its row's top edge to the end of the list, so
            `position: sticky` pins it at the top until the section scrolls
            away. Lanes get fixed horizontal slots — 01 rightmost. */}
        <div className={styles.rail} aria-hidden>
          {PROJECTS.map((p, i) => (
            <div
              key={p.idx}
              className={styles.lane}
              style={{ "--i": i } as CSSProperties}
            >
              <span className={styles.badge}>{p.idx}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
