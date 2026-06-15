import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import type {
  ProjectCaseStudy,
  ProjectJson,
  ResolvedScreenshot,
  ScreenshotManifest,
} from "@/data/projects/schema";

/**
 * Filesystem-backed loader for generated project case studies.
 *
 * Convention (no per-project code): each project lives in its own folder
 *
 *   src/data/projects/<slug>/
 *     project.json        — the case-study content (required)
 *     architecture.mmd    — Mermaid system diagram (optional)
 *     screenshots.json    — authoritative capture manifest (optional)
 *
 * with its captured images served from
 *
 *   public/projects/<slug>/screenshots/*.png
 *
 * Adding a project is a pure content drop — no loader changes. Reads run at
 * build time inside Server Components / generateStaticParams, so synchronous
 * fs access is intentional and cheap.
 */

const PROJECTS_DIR = join(process.cwd(), "src", "data", "projects");

/** Web-root path (under /public) where a project's static assets live. */
function publicBase(slug: string): string {
  return `/projects/${slug}`;
}

/** All project slugs that have a readable `project.json`. */
export function getProjectSlugs(): string[] {
  if (!existsSync(PROJECTS_DIR)) return [];
  return readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter((e) => e.isDirectory() && existsSync(join(PROJECTS_DIR, e.name, "project.json")))
    .map((e) => e.name)
    .sort();
}

function readJson<T>(path: string): T | undefined {
  if (!existsSync(path)) return undefined;
  try {
    return JSON.parse(readFileSync(path, "utf8")) as T;
  } catch {
    return undefined;
  }
}

function readText(path: string): string | undefined {
  if (!existsSync(path)) return undefined;
  const text = readFileSync(path, "utf8").trim();
  return text.length > 0 ? text : undefined;
}

/**
 * Resolve the gallery from `screenshots.json` (its paths match disk) and fall
 * back to `project.json`'s own list if no manifest is present. Every entry's
 * path is rewritten to a /public web-root URL; entries are de-duped by src.
 */
function resolveScreenshots(slug: string, project: ProjectJson, dir: string): ResolvedScreenshot[] {
  const base = publicBase(slug);
  const toSrc = (p: string) => `${base}/${p.replace(/^\/+/, "")}`;

  const manifest = readJson<ScreenshotManifest>(join(dir, "screenshots.json"));
  const fromManifest = manifest?.screenshots?.map((s) => ({
    title: s.title,
    src: toSrc(s.path),
    srcDark: s.pathDark ? toSrc(s.pathDark) : undefined,
    caption: s.caption,
    description: s.description,
    route: s.route,
    featured: s.featured,
  }));

  const fromProject = project.screenshots
    ?.slice()
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
    .map((s) => ({
      title: s.title,
      src: toSrc(s.path),
      caption: s.description,
      description: s.description,
    }));

  const resolved = fromManifest ?? fromProject ?? [];

  // Keep only screenshots whose image actually exists on disk, so a stale
  // manifest entry never renders a broken image.
  const seen = new Set<string>();
  return resolved.filter((s) => {
    if (seen.has(s.src)) return false;
    const filePath = join(process.cwd(), "public", s.src.replace(/^\/+/, ""));
    if (!existsSync(filePath)) return false;
    seen.add(s.src);
    return true;
  });
}

/** Load and normalize a single project, or `undefined` if it doesn't exist. */
export function getProjectCaseStudy(slug: string): ProjectCaseStudy | undefined {
  const dir = join(PROJECTS_DIR, slug);
  const project = readJson<ProjectJson>(join(dir, "project.json"));
  if (!project) return undefined;

  return {
    ...project,
    architectureDiagram: readText(join(dir, "architecture.mmd")),
    resolvedScreenshots: resolveScreenshots(slug, project, dir),
  };
}

/** Load every project case study (build-time helper for indexes/static params). */
export function getAllProjectCaseStudies(): ProjectCaseStudy[] {
  return getProjectSlugs()
    .map((slug) => getProjectCaseStudy(slug))
    .filter((p): p is ProjectCaseStudy => Boolean(p));
}
