/**
 * Content types for the whole site.
 *
 * Everything a visitor reads lives in /src/content. Components only render it.
 * To add a project, add an entry to projects.ts; the homepage row, the case
 * study page, the sitemap and the previous/next links all update from it.
 */

/** How a piece of work was owned. Shown on rows, cards and case studies. */
export type Status =
  | "Shipped"
  | "Experiment"
  | "Internal tool"
  | "Prototype"
  | "In progress"
  | "Live"
  | "To confirm";

/**
 * A placeholder stands in for evidence that still needs to be added
 * (a screenshot, a PRD extract, a research artefact…). It renders as a
 * clearly marked dashed block so nothing is ever invented.
 */
export type PlaceholderKind =
  | "screenshot"
  | "figma"
  | "artefact"
  | "prd"
  | "data"
  | "text"
  | "photo"
  | "link";

export type Block =
  | { type: "text"; body: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; label: string; body: string }
  | {
      type: "metrics";
      items: { value: string; label: string; note?: string }[];
    }
  | {
      type: "bars";
      title: string;
      items: { label: string; value: number; display: string; highlight?: boolean }[];
      note?: string;
    }
  | {
      type: "compare";
      title: string;
      before: { label: string; value: number; display: string };
      after: { label: string; value: number; display: string };
      change: string;
      note?: string;
    }
  | {
      type: "flow";
      title: string;
      steps: { label: string; detail?: string }[];
    }
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
    }
  | { type: "placeholder"; kind: PlaceholderKind; label: string; hint?: string };

/** The fixed structure every case study follows (in this order). */
export type CaseSectionKey =
  | "context"
  | "problem"
  | "research"
  | "observations"
  | "insights"
  | "opportunity"
  | "hypothesis"
  | "solution"
  | "execution"
  | "results"
  | "learnings";

/** Pastel surface used for a project's card and case-study header. */
export type Tone = "lavender" | "powder" | "apricot" | "rose" | "sage";

/** Illustrated concept screens (see components/concepts). */
export type ConceptId = "lender" | "emi" | "ai-hub" | "competitor" | "fypi";

/** What a project's preview shows. */
export type Preview =
  | { kind: "image"; src: string; alt: string }
  | { kind: "concept"; id: ConceptId }
  | { kind: "bars"; items: { label: string; value: number; display?: string; highlight?: boolean }[]; caption: string }
  | { kind: "compare"; before: number; after: number; beforeLabel: string; afterLabel: string; caption: string }
  | { kind: "flow"; steps: string[]; caption: string }
  | { kind: "placeholder"; caption: string };

export type Project = {
  slug: string;
  title: string;
  /** Shorter name for tight spaces (prev/next links, previews). */
  shortTitle: string;
  organisation: string;
  category: string;
  period: string;
  role: string;
  status: Status;
  tone: Tone;
  /** One honest line on what was mine and what was shared. */
  contribution: string;
  /** One or two sentences for the homepage row. */
  summary: string;
  /**
   * Case-file readout on the project card (e.g. Problem / Insight / Shipped /
   * Result). Verified facts only; leave out rows you can't back up.
   */
  snapshot?: { label: string; value: string }[];
  /** Only verified numbers. Leave undefined when there is none. */
  metric?: { value: string; label: string };
  preview: Preview;
  /** Introduction paragraph at the top of the case study. */
  intro: string;
  /** Headline numbers shown under the case-study intro. */
  highlights?: { value: string; label: string }[];
  /** Missing sections render as placeholders automatically. */
  caseStudy: Partial<Record<CaseSectionKey, Block[]>>;
};

export type JourneyChapter = {
  id: string;
  number: string;
  title: string;
  organisation: string;
  period: string;
  /** One line shown while the chapter is collapsed. */
  oneLiner: string;
  doing: string[];
  problems: string[];
  learned: string[];
  built: string[];
  outcomes: string[];
  note?: string;
};

export type BuiltItem = {
  id: string;
  name: string;
  type: "Product" | "Tool" | "Experiment";
  description: string;
  status: Status;
  context: string;
  contribution: string;
  technology?: string[];
  link?: { href: string; label: string } | { note: string };
  preview: Preview;
  caseStudy?: string;
};

export type Principle = {
  id: string;
  /** One or two words for the tab. */
  short: string;
  title: string;
  body: string;
  example?: { label: string; body: string; href?: string };
};
