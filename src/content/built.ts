import type { BuiltItem } from "./types";

/**
 * "Beyond the job description": products, tools and experiments.
 * Add a `link` with an href when something has a public URL. Use
 * `{ note: "..." }` when it doesn't (internal tool, not launched, etc).
 */
export const built: BuiltItem[] = [
  {
    id: "fypi",
    name: "FYPI",
    type: "Product",
    description: "An outfit recommendation platform.",
    status: "To confirm",
    context: "Independent",
    contribution: "Add your role",
    link: { note: "Add the product link" },
    preview: { kind: "placeholder", caption: "Add a FYPI screenshot" },
    caseStudy: "fypi",
  },
  {
    id: "competitor-intel",
    name: "AI Competitor Intelligence",
    type: "Product",
    description:
      "Turns competitors' activity in the Meta Ad Library into marketing insights and recommendations for early-stage founders.",
    status: "Prototype",
    context: "HelpStartup",
    contribution: "Co-founder · led discovery, scoping and a team of 4",
    link: { note: "Prototype · not publicly launched" },
    preview: {
      kind: "flow",
      caption: "Ad Library → AI → insights",
      steps: ["Meta Ad Library", "AI analysis", "Insights"],
    },
    caseStudy: "helpstartup",
  },
  {
    id: "research-hub",
    name: "Research Intelligence Hub",
    type: "Tool",
    description:
      "Conversational AI over research, customer feedback and Confluence, with a Jira-linked feed tying releases to business impact.",
    status: "Internal tool",
    context: "Olyv",
    contribution: "Built it",
    link: { note: "Internal tool · not public" },
    preview: {
      kind: "flow",
      caption: "Sources → hub → team",
      steps: ["Research", "Feedback", "Confluence", "AI hub"],
    },
    caseStudy: "ai-research-platform",
  },
  {
    id: "utility-placeholder",
    name: "Small utility",
    type: "Tool",
    description: "Add a small tool or utility you've built: what it does and why you made it.",
    status: "To confirm",
    context: "Independent",
    contribution: "Add your role",
    link: { note: "Add a link" },
    preview: { kind: "placeholder", caption: "Add a preview" },
  },
  {
    id: "experiment-placeholder",
    name: "Experiment",
    type: "Experiment",
    description: "Add an independent experiment: the question you were testing and what you found.",
    status: "To confirm",
    context: "Independent",
    contribution: "Add your role",
    link: { note: "Add a link" },
    preview: { kind: "placeholder", caption: "Add a preview" },
  },
];
