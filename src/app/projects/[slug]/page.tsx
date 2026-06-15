import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { WorkWithMe } from "@/components/sections/WorkWithMe";
import { CaseStudyHero } from "@/components/work/casestudy/CaseStudyHero";
import { CaseStudySection } from "@/components/work/casestudy/CaseStudySection";
import { CaseStudyToc, type TocItem } from "@/components/work/casestudy/CaseStudyToc";
import { ChallengeList } from "@/components/work/casestudy/ChallengeList";
import { MermaidDiagram } from "@/components/work/casestudy/MermaidDiagram";
import { MetricGrid } from "@/components/work/casestudy/MetricGrid";
import { ScreenshotGallery } from "@/components/work/casestudy/ScreenshotGallery";
import { getProjectCaseStudy, getProjectSlugs } from "@/lib/projects";
import styles from "./page.module.css";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectCaseStudy(slug);
  if (!project) return {};
  const description = project.tagline ?? project.summary?.oneLinePitch;
  return {
    title: project.projectName,
    description,
    alternates: { canonical: `/projects/${slug}` },
  };
}

/** One renderable section: its TOC entry plus its already-built node. */
interface Section {
  id: string;
  navLabel: string;
  node: ReactNode;
}

/**
 * Recruiter-optimized project case study. Rather than render every generated
 * field, the page curates: it leads with a verdict-first hero, merges
 * problem/solution, shows a three-shot product walkthrough, distils the applied
 * AI into the top engineering decisions, keeps architecture to a single diagram,
 * and closes on the highest-signal metrics. Curation is driven by data signals
 * (featured metrics/screenshots, authored priority order) — nothing is
 * project-specific in code, so a leaner `project.json` simply renders less.
 */
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectCaseStudy(slug);
  if (!project) notFound();

  const { summary, portfolioSections, architecture } = project;
  const problemText = summary?.problem ?? portfolioSections?.problem;
  const solutionText = summary?.solution ?? portfolioSections?.solution;
  const lessonsText = portfolioSections?.lessonsLearned;

  // Product walkthrough: the screenshots flagged for it (excluding the hero
  // shot at index 0); fall back to the first few after the hero when none are
  // flagged. Keeps the section to a tight, narrated few rather than a full reel.
  const flaggedShots = project.resolvedScreenshots.filter((s, i) => i > 0 && s.featured);
  const walkthroughShots =
    flaggedShots.length > 0 ? flaggedShots : project.resolvedScreenshots.slice(1, 4);

  // Results metrics: the curated, highest-signal proof points if any are
  // flagged, else a capped slice so the grid never becomes a spec dump.
  const allMetrics = project.metrics ?? [];
  const featuredMetrics = allMetrics.filter((m) => m.featured);
  const resultMetrics = featuredMetrics.length > 0 ? featuredMetrics : allMetrics.slice(0, 8);

  const hasArchitecture = !!project.architectureDiagram || !!architecture?.overview;

  // Build candidate sections in display order; `when: false` ones are dropped.
  const candidates: (Section & { when: boolean })[] = [
    {
      when: !!(problemText || solutionText),
      id: "problem",
      navLabel: "Problem",
      node: (
        <CaseStudySection
          id="problem"
          index="01"
          eyebrow="Problem → Solution"
          title="The problem, and the bet"
        >
          <div className={styles.split}>
            {problemText ? (
              <div className={styles.splitBlock}>
                <p className={styles.splitLabel}>The problem</p>
                <p className={styles.prose}>{problemText}</p>
              </div>
            ) : null}
            {solutionText ? (
              <div className={styles.splitBlock}>
                <p className={styles.splitLabel}>The solution</p>
                <p className={styles.prose}>{solutionText}</p>
              </div>
            ) : null}
          </div>
        </CaseStudySection>
      ),
    },
    {
      when: walkthroughShots.length > 0,
      id: "product",
      navLabel: "Product",
      node: (
        <CaseStudySection
          id="product"
          index="02"
          eyebrow="In the product"
          title="One honest loop"
          lead={summary?.impact}
        >
          <ScreenshotGallery screenshots={walkthroughShots} />
        </CaseStudySection>
      ),
    },
    {
      when: !!project.engineeringChallenges?.length,
      id: "ai",
      navLabel: "Applied AI",
      node: (
        <CaseStudySection
          id="ai"
          index="03"
          eyebrow="Applied AI engineering"
          title="Making an LLM *trustworthy*"
          lead="The hard part wasn't calling the model — it was drawing boundaries around it. Three decisions carry the product."
        >
          <ChallengeList challenges={project.engineeringChallenges} limit={3} compact />
        </CaseStudySection>
      ),
    },
    {
      when: hasArchitecture,
      id: "architecture",
      navLabel: "Architecture",
      node: (
        <CaseStudySection
          id="architecture"
          index="04"
          eyebrow="System design"
          title="Architecture"
          lead={architecture?.overview}
        >
          {project.architectureDiagram ? <MermaidDiagram chart={project.architectureDiagram} /> : null}
          {architecture?.dataFlow ? <p className={styles.diagramNote}>{architecture.dataFlow}</p> : null}
        </CaseStudySection>
      ),
    },
    {
      when: resultMetrics.length > 0 || !!lessonsText,
      id: "results",
      navLabel: "Results",
      node: (
        <CaseStudySection id="results" index="05" eyebrow="By the numbers" title="Results">
          {resultMetrics.length > 0 ? <MetricGrid metrics={resultMetrics} /> : null}
          {lessonsText ? (
            <div className={styles.callout}>
              <p className={styles.calloutLabel}>What I&apos;d carry forward</p>
              <p className={styles.calloutText}>{lessonsText}</p>
            </div>
          ) : null}
        </CaseStudySection>
      ),
    },
  ];

  const sections = candidates.filter((s) => s.when);
  const tocItems: TocItem[] = sections.map(({ id, navLabel }) => ({ id, label: navLabel }));

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <CaseStudyHero project={project} />

        <div className={styles.layout}>
          <CaseStudyToc backHref={`/#project-${slug}`} items={tocItems} />
          <article className={styles.body}>
            {sections.map((s) => (
              <div key={s.id}>{s.node}</div>
            ))}
          </article>
        </div>
      </div>

      <WorkWithMe id="case-end" />
    </main>
  );
}
