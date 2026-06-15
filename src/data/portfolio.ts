/**
 * Portfolio content for Minh Tuan Pham (Tuan) — Senior Backend Engineer.
 * Sourced from his résumé (docs/TuanPhamSWE.pdf). Project canvases render
 * placeholder device mockups — swap in real screenshots when available.
 */

export interface Project {
  idx: string;
  /** Route segment for the case-study page (/work/<slug>). */
  slug: string;
  year: string;
  title: string;
  /** Case-study display headline; `*word*` renders italic accent. */
  headline: string;
  /** Accent used by the placeholder mockup (chart bars, action pills). */
  tint: string;
  /** One-paragraph summary shown in the ledger's text column. */
  blurb: string;
  /** Accordion contents. Repurposed here as the project's tech stack. */
  discipline: string;
  role: string;
  timeline: string;
  /** Case-study body copy. */
  intro: string;
  outcome: string;
  /** Which placeholder device frame the canvas renders. */
  device: "laptop" | "phone";
  /**
   * Real screenshot shown inside the device frame (object-fit: cover from the
   * top). When omitted, the abstract placeholder art renders instead.
   */
  image?: string;
  /**
   * Override for the "Case study" link. Defaults to `/work/<slug>` (the thin
   * résumé case study); rich, generated case studies point at `/projects/<slug>`.
   */
  caseStudyHref?: string;
}

export const PROJECTS: Project[] = [
  {
    idx: "01",
    slug: "applywise",
    year: "2026",
    title: "ApplyWise — an AI career copilot for engineers breaking into AI roles",
    headline: "Building an AI copilot that *tells the truth* — apply now, or improve first.",
    tint: "#0E3B2E",
    blurb:
      "A full-stack AI product that analyzes resume-to-job fit and answers one question honestly — apply now, or improve first. Built solo: 11 schema-validated AI workflows, a deterministic decision engine, and a Truth Guard that structurally can't export a fabricated claim.",
    discipline: "Next.js 16 · FastAPI · Supabase · Google Gemini",
    role: "Solo Full-Stack & Applied AI Engineer",
    timeline: "2026 · solo · MVP feature-complete",
    intro:
      "ApplyWise analyzes resume-to-job fit for engineers transitioning into AI roles and answers one question honestly: apply now, or improve first. Verdict first, evidence second, mechanics last.",
    outcome:
      "An MVP-feature-complete product spanning 11 AI workflows, ~52 API endpoints, a 19-table schema, prepaid-credits billing, and a from-scratch design system — with a deterministic verdict engine and a Truth Guard that makes fabricated claims structurally impossible to export.",
    device: "laptop",
    image: "/projects/applywise/screenshots/01-job-analysis-overview.png",
    caseStudyHref: "/projects/applywise",
  },
  {
    idx: "02",
    slug: "autoquiz",
    year: "2026",
    title: "AutoQuiz — turn any PDF into AI study material in seconds",
    headline: "Turning any PDF into *gradeable* AI practice — quizzes, cram sheets, mock exams.",
    tint: "#2B1E5C",
    blurb:
      "A full-stack AI study SaaS that turns any PDF into three tiers of gradeable practice — auto-scored quizzes, rapid cram sheets, and timed mock exams with AI rubric-graded essays. Built solo on one resilient Gemini pipeline, credit-metered billing that can't double-charge, and exactly-once Stripe payments.",
    discipline: "Next.js 16 · React 19 · Supabase · Stripe · Google Gemini",
    role: "Solo Full-Stack & Applied AI Engineer",
    timeline: "2025–26 · solo · MVP feature-complete",
    intro:
      "AutoQuiz turns uploaded PDFs into three tiers of AI-generated study material — auto-graded multiple-choice quizzes, rapid cram sheets, and full timed mock exams with rubric-graded essays — on a credit-metered SaaS backed by Google Gemini, Supabase, and Stripe.",
    outcome:
      "An MVP-feature-complete product: three AI generation tiers on one resilient Gemini pipeline, credit-metered billing with idempotent Stripe payments, AI rubric grading for essays, and campus/global leaderboards — ~7,800 lines of TypeScript built solo, with a strict JSON contract and runtime model selection that survives Gemini's frequent renames.",
    device: "laptop",
    image: "/projects/autoquiz/screenshots/01-landing.png",
    caseStudyHref: "/projects/autoquiz",
  },
  {
    idx: "03",
    slug: "government-disclosure-system",
    year: "2022",
    title: "Government Disclosure System — secure financial filing for state-level transactions",
    headline: "Architecting a *high-security* financial disclosure platform for government.",
    tint: "#1A1A1A",
    blurb:
      "Led backend development of a high-security financial filing system for a U.S. government disclosure platform — stateless authorization, complex audit trails, and compliance for state-level financial transactions.",
    discipline: ".NET 8 · C# · Razor Pages · EF Core · SQL Server",
    role: "Senior Software Engineer — backend architecture & delivery",
    timeline: "Oct 2022 – Present · 10-person team",
    intro:
      "The Government Disclosure System lets a U.S. government Financial Transactions Team create, validate, and submit receipts, invoices, and filings. I architected the core Web APIs and led backend development of the high-security filing flow, integrating stateless authorization with complex audit trails to keep state-level financial transactions compliant.",
    outcome:
      "Compliance-ready validation rules, audit logging, and secure access patterns improved data integrity and unlocked downstream auditing and public-search use cases. Reliable EF Core migrations kept schema changes safe across environments, and a background job queue absorbed asynchronous post-filing processing.",
    device: "laptop",
  },
  {
    idx: "04",
    slug: "healthcare-management-system",
    year: "2023",
    title: "Healthcare Management System — multi-tenant platform for hospitals & clinics",
    headline: "Cutting healthcare API responses *from 6s to 1.5s* across a multi-tenant cloud.",
    tint: "#2E5E1E",
    blurb:
      "Engineered event-driven NestJS microservices for a Philippines-government healthcare ecosystem of hospitals and clinics — Redis caching and PostgreSQL optimization cut response times from 6s to 1.5s at 99.9% uptime.",
    discipline: "NestJS · PostgreSQL · Redis · AWS · ReactJS",
    role: "Senior Backend Engineer — microservices & cloud",
    timeline: "Jun 2023 – Present · 30-person team",
    intro:
      "A multi-tenant healthcare platform supporting hospital and clinic systems for a Philippines-government ecosystem. I built the backend as NestJS microservices in a modular architecture, with event-driven services over PostgreSQL and Redis for real-time, fault-tolerant data synchronization across tenants.",
    outcome:
      "Redis caching and PostgreSQL optimization cut response times from 6 seconds to 1.5 — and the platform ran end-to-end on AWS (EC2, RDS, S3, CloudWatch, SNS) with automated scaling holding 99.9% uptime.",
    device: "laptop",
  },
  {
    idx: "05",
    slug: "ipts-tax-management-system",
    year: "2023",
    title: "IPTS — tax management system for U.S. tax users",
    headline: "Stabilizing a *production tax platform* through its release and beyond.",
    tint: "#3A3A3A",
    blurb:
      "Hardened backend features and complex tax-billing calculations for a U.S.-government tax management system during its production release — .NET Core, SQL Server, and event-driven microservices on Azure.",
    discipline: ".NET Core · SQL Server · Azure · Angular 13",
    role: "Backend Engineer — features & stabilization",
    timeline: "Oct 2022 – May 2023 · 15-person team",
    intro:
      "IPTS is a tax management system serving U.S. tax users. I joined during the production release phase, focused on backend enhancements and bug resolution to keep the system stable and performant under real tax-season load.",
    outcome:
      "Delivered backend features supporting multiple tax-billing types — handling complex financial logic in .NET Core and SQL Server — while tightening stability and performance through the critical release window.",
    device: "laptop",
  },
  {
    idx: "06",
    slug: "tier-1-retail-platform",
    year: "2020",
    title: "Tier-1 Retail Platform — e-commerce backend at catalogue scale",
    headline: "Keeping a *12,000+ SKU* retail catalogue fast under peak-traffic surges.",
    tint: "#5BA91F",
    blurb:
      "Built and optimized .NET Core backend workflows for a Tier-1 retail website spanning 12,000+ SKUs — distributed caching, search indexing, and content delivery that earned first-page Google rankings.",
    discipline: ".NET Core · ElasticSearch · Redis · SQL Server",
    role: ".NET Developer — backend workflows & performance",
    timeline: "Oct 2020 – Sep 2022 · Mobile World Group",
    intro:
      "A Tier-1 retail website with an e-commerce catalogue of 12,000+ SKUs. I engineered the .NET Core backend workflows behind it, integrating ElasticSearch and Redis for distributed caching and rapid search indexing to offload the primary SQL Server databases during peak traffic.",
    outcome:
      "Refactored transaction modules enforced strict consistency between inventory and checkout, the system held stable through peak-traffic surges, and optimized server-side response and content-delivery structures earned first-page Google rankings with increased organic traffic.",
    device: "laptop",
  },
];

export interface Quote {
  /** `*word*` segments render as italic accent emphasis. */
  q: string;
  name: string;
  role: string;
  av: string;
}

/**
 * "By the numbers" — measured impact pulled straight from the résumé. The
 * carousel that once held testimonials now surfaces real engineering outcomes;
 * `av` is the headline metric shown in the badge, `role` the supporting stack.
 */
export const QUOTES: Quote[] = [
  {
    q: "Cut API latency by *75%* through strategic caching and query optimization across high-volume systems.",
    name: "Performance at scale",
    role: "Distributed, high-availability systems",
    av: "75%",
  },
  {
    q: "Brought healthcare API responses *from 6s down to 1.5s* with Redis caching and PostgreSQL tuning.",
    name: "Healthcare platform",
    role: "NestJS microservices · AWS",
    av: "1.5s",
  },
  {
    q: "Held *99.9% uptime* on multi-tenant AWS deployments with automated scaling and proactive monitoring.",
    name: "Reliability",
    role: "EC2 · RDS · CloudWatch · SNS",
    av: "99.9%",
  },
  {
    q: "Kept a Tier-1 retail catalogue of *12,000+ SKUs* stable through peak-traffic surges.",
    name: "E-commerce at volume",
    role: ".NET Core · ElasticSearch · Redis",
    av: "12k+",
  },
];

export interface HistoryItem {
  org: string;
  role: string;
  when: string;
  /** Optional aside rendered as a lime accent after the role. */
  note?: string;
}

export const HISTORY: HistoryItem[] = [
  { org: "Datahouse Asia", role: "Senior Software Engineer", when: "Oct 2022 — Present" },
  { org: "Mobile World Group", role: ".NET Developer", when: "Oct 2020 — Sep 2022" },
  { org: "HCM University of Technology", role: "B.S. Software Technology", when: "Scholarship" },
];
