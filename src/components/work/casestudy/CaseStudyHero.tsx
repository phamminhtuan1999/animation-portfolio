import { renderEmphasis } from "@/lib/emphasis";
import { ZoomableImage } from "@/components/ui/ZoomableImage";
import type { ProjectCaseStudy } from "@/data/projects/schema";
import styles from "./CaseStudyHero.module.css";

interface CaseStudyHeroProps {
  project: ProjectCaseStudy;
}

/** Small definition pair in the hero meta strip, rendered only when present. */
function Meta({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className={styles.meta}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

/** Major stack groups, in the order they read as a one-line marquee. */
const STACK_ORDER = ["frontend", "backend", "ai", "database", "infrastructure"] as const;

/** Drop a trailing parenthetical so a verbose stack entry reads as a chip. */
function marqueeLabel(entry: string): string {
  return entry.split(" (")[0].trim();
}

/**
 * The headline tech marquee: the first entry of each major stack group,
 * trimmed, so a recruiter sees the spine of the stack in one glance instead of
 * scrolling a grouped list. Derived generically from `techStack`.
 */
function topTech(project: ProjectCaseStudy): string[] {
  const stack = project.techStack;
  if (!stack) return [];
  const picks: string[] = [];
  for (const group of STACK_ORDER) {
    const first = stack[group]?.[0];
    if (first) picks.push(marqueeLabel(first));
    if (picks.length >= 4) break;
  }
  return picks;
}

/**
 * Headline proof numbers for the hero strip: the first few metrics whose value
 * is short enough to read as a stat (so "11" / "~52" surface, while prose-y
 * values like "19 tables / 29 migrations" stay in the Results grid).
 */
function heroStats(project: ProjectCaseStudy) {
  return (project.metrics ?? []).filter((m) => m.value.length <= 12).slice(0, 3);
}

/**
 * Editorial top of the case study: a status pill, the project's headline and
 * tagline, action links (demo / source), a compact stat strip and tech
 * marquee, the role/timeline meta, then the signature product shot. Every
 * optional block is guarded so a sparser project still renders cleanly.
 */
export function CaseStudyHero({ project }: CaseStudyHeroProps) {
  const hero = project.portfolioSections?.hero;
  const headline = hero?.headline ?? project.projectName;
  const subheadline = hero?.subheadline ?? project.tagline;
  const shot = project.resolvedScreenshots[0];
  const links = project.links;
  const stats = heroStats(project);
  const tech = topTech(project);

  return (
    <header className={styles.hero}>
      <div className={styles.intro}>
        <p className={styles.eyebrow}>
          <span className={styles.name}>{project.projectName}</span>
          {project.status ? <span className={styles.status}>{project.status}</span> : null}
        </p>

        <h1 className={styles.headline}>{renderEmphasis(headline)}</h1>
        {subheadline ? <p className={styles.tagline}>{subheadline}</p> : null}

        {links && (links.demo || links.github || links.website) ? (
          <div className={styles.links}>
            {links.demo ? (
              <a className={`${styles.link} ${styles.linkPrimary}`} href={links.demo} target="_blank" rel="noreferrer">
                Live demo <span aria-hidden>↗</span>
              </a>
            ) : null}
            {links.github ? (
              <a className={styles.link} href={links.github} target="_blank" rel="noreferrer">
                Source <span aria-hidden>↗</span>
              </a>
            ) : null}
            {links.website ? (
              <a className={styles.link} href={links.website} target="_blank" rel="noreferrer">
                Website <span aria-hidden>↗</span>
              </a>
            ) : null}
          </div>
        ) : null}

        {stats.length > 0 ? (
          <dl className={styles.stats}>
            {stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <dt className={styles.statValue}>{s.value}</dt>
                <dd className={styles.statLabel}>{s.label}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {tech.length > 0 ? (
          <p className={styles.tech}>
            {tech.map((t, i) => (
              <span key={t}>
                {i > 0 ? <span className={styles.techDot} aria-hidden>·</span> : null}
                {t}
              </span>
            ))}
          </p>
        ) : null}

        <dl className={styles.metaRow}>
          <Meta label="Role" value={project.role} />
          <Meta label="Timeline" value={project.duration} />
        </dl>
      </div>

      {shot ? (
        <figure className={styles.shotFrame}>
          <ZoomableImage src={shot.src} alt={shot.title} imgClassName={styles.shot} loading="eager" />
          {shot.caption ? <figcaption className={styles.shotCaption}>{shot.caption}</figcaption> : null}
        </figure>
      ) : null}
    </header>
  );
}
