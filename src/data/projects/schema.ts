/**
 * TypeScript schema for a generated project case study (`project.json`).
 *
 * These types mirror the shape emitted by the ai-resume-harness portfolio
 * generator. They are intentionally permissive on optional sections so a
 * partially-generated project still type-checks and renders — every section
 * the case-study page draws is guarded for absence at render time.
 *
 * Nothing here is ApplyWise-specific; any project that satisfies this schema
 * can be dropped into `src/data/projects/<slug>/` and rendered by the same
 * page and components.
 */

/** A grouped list of stack entries, e.g. `frontend: [...]`. */
export interface TechStack {
  frontend?: string[];
  backend?: string[];
  database?: string[];
  ai?: string[];
  infrastructure?: string[];
  integrations?: string[];
  /** Tolerate additional, unforeseen stack groups. */
  [group: string]: string[] | undefined;
}

export type FeatureStatus = "shipped" | "in-progress" | "planned" | string;
export type Priority = "high" | "medium" | "low" | string;

export interface Feature {
  title: string;
  description: string;
  userProblem?: string;
  businessValue?: string;
  technicalHighlights?: string[];
  status?: FeatureStatus;
  portfolioPriority?: Priority;
}

export interface AiSystem {
  models?: string[];
  useCases?: string[];
  promptingStrategy?: string;
  evaluationStrategy?: string;
  costOptimization?: string;
  fallbackStrategy?: string;
  risks?: string[];
}

export interface Architecture {
  overview?: string;
  frontend?: string;
  backend?: string;
  database?: string;
  dataFlow?: string;
  security?: string;
  scalability?: string;
}

export interface EngineeringChallenge {
  title: string;
  problem?: string;
  constraints?: string[];
  optionsConsidered?: string[];
  decision?: string;
  tradeoffs?: string;
  outcome?: string;
  lessonLearned?: string;
}

export type MetricType = "actual" | "estimated" | string;

export interface Metric {
  label: string;
  value: string;
  type?: MetricType;
  description?: string;
  /**
   * Curation flag: when any metric in the set is `featured`, the case study's
   * Results grid shows only the featured ones (the highest-signal proof points)
   * instead of the full list. Optional — projects with no flags fall back to a
   * capped slice, so this stays a pure content decision.
   */
  featured?: boolean;
}

/** External links shown as actions in the hero. All optional — hidden when absent. */
export interface ProjectLinks {
  /** Live product / demo URL. */
  demo?: string;
  /** Source repository URL. */
  github?: string;
  /** Any other primary link (case study deck, writeup, video). */
  website?: string;
}

/** Screenshot as authored in `project.json` (paths can be stale). */
export interface ProjectJsonScreenshot {
  title: string;
  path: string;
  description?: string;
  placement?: string;
  displayOrder?: number;
}

export interface Summary {
  oneLinePitch?: string;
  problem?: string;
  solution?: string;
  impact?: string;
}

export interface PortfolioSections {
  hero?: {
    headline?: string;
    subheadline?: string;
    ctaText?: string;
  };
  problem?: string;
  solution?: string;
  architecture?: string;
  results?: string;
  lessonsLearned?: string;
}

/** The full `project.json` document. */
export interface ProjectJson {
  projectName: string;
  slug: string;
  tagline?: string;
  status?: string;
  role?: string;
  duration?: string;
  links?: ProjectLinks;
  summary?: Summary;
  targetUsers?: string[];
  techStack?: TechStack;
  features?: Feature[];
  aiSystem?: AiSystem;
  architecture?: Architecture;
  engineeringChallenges?: EngineeringChallenge[];
  metrics?: Metric[];
  screenshots?: ProjectJsonScreenshot[];
  portfolioSections?: PortfolioSections;
  resumeBullets?: Record<string, string[]>;
  interviewTalkingPoints?: string[];
  linkedinPost?: string;
}

/**
 * Screenshot as authored in `screenshots.json` — the authoritative capture
 * manifest (its file paths match what's on disk; `project.json` paths may not).
 */
export interface ScreenshotManifestEntry {
  title: string;
  path: string;
  pathDark?: string;
  route?: string;
  description?: string;
  recommendedPlacement?: string;
  caption?: string;
  /**
   * Curation flag: marks a shot for the short product walkthrough. When any are
   * flagged, the case study shows only those (excluding the hero shot); with
   * none flagged it falls back to the first few after the hero.
   */
  featured?: boolean;
}

export interface ScreenshotManifest {
  note?: string;
  status?: string;
  capturedAt?: string;
  viewport?: string;
  themes?: string[];
  screenshots?: ScreenshotManifestEntry[];
  notCaptured?: string[];
  howToRecapture?: string;
}

/**
 * A screenshot resolved for rendering: web-rootabsolute `src`/`srcDark`
 * (under /public) plus display metadata, merged from the manifest.
 */
export interface ResolvedScreenshot {
  title: string;
  /** Web-root path under /public, ready for <img src>. */
  src: string;
  srcDark?: string;
  caption?: string;
  description?: string;
  route?: string;
  /** Marked for the curated product walkthrough (see ScreenshotManifestEntry). */
  featured?: boolean;
}

/**
 * The normalized case study consumed by the UI: the raw `project.json`
 * fields plus the resolved Mermaid source and screenshot list.
 */
export interface ProjectCaseStudy extends ProjectJson {
  /** Raw Mermaid source from the sibling `architecture.mmd`, if present. */
  architectureDiagram?: string;
  /** Screenshots resolved to public paths, from `screenshots.json`. */
  resolvedScreenshots: ResolvedScreenshot[];
}
