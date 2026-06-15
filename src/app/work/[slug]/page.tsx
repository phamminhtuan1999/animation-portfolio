import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeviceMock } from "@/components/work/DeviceMock";
import { WorkWithMe } from "@/components/sections/WorkWithMe";
import { PROJECTS } from "@/data/portfolio";
import { renderEmphasis } from "@/lib/emphasis";
import styles from "./page.module.css";

interface Props {
  params: Promise<{ slug: string }>;
}

const SECTIONS = [
  { id: "introduction", label: "Introduction" },
  { id: "details", label: "Details" },
  { id: "outcome", label: "Outcome" },
];

// Projects with their own rich case study (caseStudyHref) live at /projects/<slug>,
// not here — exclude them so this thin route never shadows them.
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.filter((p) => !p.caseStudyHref).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  const name = project.title.split("—")[0].trim();
  // Root layout supplies the "%s — Tuan Pham" title template + canonical base.
  return {
    title: name,
    description: project.blurb,
    alternates: { canonical: `/work/${slug}` },
  };
}

/**
 * Case-study page: TOC rail on the left, editorial headline, a hero band
 * in the project's tint holding the device mock, then the story.
 */
export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  // This thin route only serves résumé projects; rich ones have caseStudyHref.
  if (project.caseStudyHref) notFound();
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const nextHref = next.caseStudyHref ?? `/work/${next.slug}`;
  const name = project.title.split("—")[0].trim();

  return (
    <main className={styles.main}>
      <div className={styles.page}>
      <aside className={styles.rail}>
        {/* Returns to this project's exact row in the ledger. */}
        <Link className={styles.back} href={`/#project-${project.slug}`}>
          <span aria-hidden>←</span> Back
        </Link>
        <nav className={styles.toc} aria-label="On this page">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.label}
            </a>
          ))}
        </nav>
      </aside>

      <article className={styles.body}>
        <p className={styles.eyebrow}>{name}</p>
        <h1 className={styles.headline}>{renderEmphasis(project.headline)}</h1>
        <div className={styles.metaLine}>
          <span>{project.discipline}</span>
          <span>{project.year}</span>
        </div>

        <div className={styles.band} style={{ background: project.tint }}>
          <DeviceMock project={project} />
        </div>

        <section className={styles.section} id="introduction">
          <p className={styles.sectionLabel}>Introduction</p>
          <h2 className={styles.sectionTitle}>What is {name}?</h2>
          <p className={styles.sectionBody}>{project.intro}</p>
        </section>

        <section className={styles.section} id="details">
          <p className={styles.sectionLabel}>Details</p>
          <dl className={styles.details}>
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.timeline}</dd>
            </div>
            <div>
              <dt>Discipline</dt>
              <dd>{project.discipline}</dd>
            </div>
            <div>
              <dt>My role</dt>
              <dd>{project.role}</dd>
            </div>
          </dl>
        </section>

        <section className={styles.section} id="outcome">
          <p className={styles.sectionLabel}>Outcome</p>
          <h2 className={styles.sectionTitle}>Where it landed</h2>
          <p className={styles.sectionBody}>{project.outcome}</p>
        </section>

        <Link className={styles.next} href={nextHref}>
          <span className={styles.nextLabel}>Next project</span>
          <span className={styles.nextTitle}>
            {next.title.split("—")[0].trim()} <span aria-hidden>→</span>
          </span>
        </Link>
      </article>
      </div>

      {/* Closing CTA — also where the dock performs its end-of-page move. */}
      <WorkWithMe id="case-end" />
    </main>
  );
}
