/**
 * Portfolio content. Sample copy faithful to the brand's first-person,
 * playful voice. Project canvases render placeholder device mockups —
 * swap in real case-study art when available.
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
  /** Accordion contents. */
  discipline: string;
  role: string;
  timeline: string;
  /** Case-study body copy. */
  intro: string;
  outcome: string;
  /** Which placeholder device frame the canvas renders. */
  device: "laptop" | "phone";
}

export const PROJECTS: Project[] = [
  {
    idx: "01",
    slug: "superreply",
    year: "2024",
    title: "Superreply — MVP for an Instagram engagement automation platform",
    headline: "Designing the *end-to-end MVP* for an automated social engagement platform.",
    tint: "#1A1A1A",
    blurb:
      "Designed an Instagram automation platform for creators and small businesses, driving ₹10,00,000+ in first-quarter revenue.",
    discipline: "End-to-end B2C SaaS",
    role: "Founding product designer (and everything design)",
    timeline: "6 weeks for the MVP",
    intro:
      "Superreply helps creators and small businesses manage and automate responses to Instagram comments and messages at scale. I joined as the founding product designer — in practice, all of design: research, flows, brand, and the interface itself.",
    outcome:
      "The MVP shipped in six weeks and drove ₹10,00,000+ in first-quarter revenue. Rule-based automation that competitors made technical became a guided, five-step flow — non-technical creators launch their first automation in under ten minutes.",
    device: "laptop",
  },
  {
    idx: "02",
    slug: "enterprise-workflows",
    year: "2025",
    title: "Enterprise Workflows — designing how AI supports decision-making",
    headline: "Designing how *AI supports decision-making* in enterprise workflows.",
    tint: "#2E5E1E",
    blurb:
      "Explored 3 AI-assisted flows for enterprise project management, sprint alignment, resource lookup, and report generation, with 5+ practical AI use cases embedded directly into each interaction.",
    discipline: "Webapp, data-rich dashboard, AI-assisted design, design system",
    role: "Product designer — flows, systems, prototypes",
    timeline: "8 weeks, three iteration cycles",
    intro:
      "An exploration of how AI should show up inside enterprise project management — not a chatbot bolted to a corner, but assistance embedded directly into the flows people already run: sprint alignment, resource lookup, and report generation.",
    outcome:
      "Three AI-assisted flows with five-plus practical use cases, each grounded in a real task rather than a demo. The interaction patterns hardened into a reusable design-system layer for data-rich dashboards.",
    device: "laptop",
  },
  {
    idx: "03",
    slug: "contextual-ai-editing",
    year: "2026",
    title: "Contextual AI editing for documents — iOS system architecture",
    headline: "Putting *AI editing* inside the text-selection gesture on iOS.",
    tint: "#3A3A3A",
    blurb:
      "Designed a selection-triggered AI editing layer for Google Docs mobile, embedding Gemini directly into the text selection gesture to reduce friction and keep users in flow.",
    discipline: "Mobile AI, contextual UX, interaction design",
    role: "Interaction designer — concept to spec",
    timeline: "4 weeks of focused exploration",
    intro:
      "A selection-triggered AI editing layer for Google Docs on iOS. Instead of a separate assistant panel, Gemini lives inside the text-selection gesture itself — the moment of intent — so edits happen without leaving the document.",
    outcome:
      "A concept-to-spec interaction model that reduces an edit to a single gesture and keeps writers in flow, mapped against the real constraints of a mobile editing surface.",
    device: "phone",
  },
  {
    idx: "04",
    slug: "flexd",
    year: "2025",
    title: "Flex'd — visual concept design & exploration",
    headline: "A visual language that *bends without breaking*.",
    tint: "#5BA91F",
    blurb:
      "Visual concept design and exploration for a flexible-living brand — art direction, motion studies, and a design language that bends without breaking.",
    discipline: "Brand, visual design, motion",
    role: "Visual designer",
    timeline: "3 weeks, end to end",
    intro:
      "Visual concept design for a flexible-living brand: art direction, motion studies, and a design language built around soft geometry, lime-on-ink contrast, and type that stretches with the layout.",
    outcome:
      "Three weeks from moodboard to a complete visual kit — logo behavior, motion principles, and layout templates ready to apply to product.",
    device: "laptop",
  },
  {
    idx: "05",
    slug: "speakaboo",
    year: "2025",
    title: "Speakaboo — assistive-tech research project",
    headline: "Hearing the world through *spatial audio*.",
    tint: "#222222",
    blurb:
      "Co-led research and experience design for Speakaboo, a voice-based mobile app helping blind and low-vision users understand their surroundings through spatial audio and custom iOS Shortcuts.",
    discipline: "UX research, mobile, accessibility, voice interaction",
    role: "UX research co-lead",
    timeline: "12 weeks alongside Benvision",
    intro:
      "Speakaboo is a voice-based mobile app helping blind and low-vision users understand their surroundings through spatial audio and custom iOS Shortcuts. I co-led research and experience design alongside Benvision.",
    outcome:
      "Twelve weeks of research with the community shaped a voice-first interaction model — hold-to-ask, spatially placed answers — that treats hearing, not the screen, as the primary interface.",
    device: "phone",
  },
];

export interface Quote {
  /** `*word*` segments render as italic accent emphasis. */
  q: string;
  name: string;
  role: string;
  av: string;
}

export const QUOTES: Quote[] = [
  { q: "She shipped our MVP in six weeks and made the whole thing feel *effortless*.", name: "Anubhav Agarwal", role: "Founder · Superreply", av: "AA" },
  { q: "Rare to find someone who codes *and* has this kind of taste.", name: "Marco Nobel", role: "Founder · Fuse Living", av: "MN" },
  { q: "Turned a messy brief into a flow our users actually *understood*.", name: "Payaswini K Rao", role: "Growth Manager · ScoreLeap", av: "PR" },
  { q: "Calm under pressure and obsessed with the details that *matter*.", name: "Nandesh Goudar", role: "Country Director · AIESEC", av: "NG" },
];

export interface HistoryItem {
  org: string;
  role: string;
  when: string;
}

export const HISTORY: HistoryItem[] = [
  { org: "The Peaces Collective", role: "Design Intern", when: "Summer 2025" },
  { org: "SuperReply", role: "Founding Product Designer", when: "May 2024" },
  { org: "Speakaboo (Benvision)", role: "UX Research Apprenticeship", when: "Mar 2025" },
  { org: "IQVIA", role: "Associate Software Developer", when: "2022 — 2024" },
];
