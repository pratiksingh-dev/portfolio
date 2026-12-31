import type { Block, PlaceholderKind, Project } from "./types";

/** Shorthand for an evidence placeholder. */
const todo = (kind: PlaceholderKind, label: string, hint?: string): Block => ({
  type: "placeholder",
  kind,
  label,
  hint,
});

/**
 * Selected work. Order here = order on the homepage.
 *
 * Rule for this file: only verified facts. Anything not yet confirmed is a
 * `todo(...)` placeholder, which renders as a clearly marked block.
 */
export const projects: Project[] = [
  {
    slug: "lender-selection",
    title: "Lender Selection & Approval Optimisation",
    shortTitle: "Lender Selection",
    organisation: "Olyv",
    category: "Fintech · Lending",
    period: "2026",
    role: "Product & User Research",
    status: "Shipped",
    tone: "lavender",
    contribution: "Collaborative — with PMs and SPMs at Olyv",
    summary:
      "Found that borrowers who chose a single lender were rejected far more often, and shipped changes that made the better choice the easier one.",
    snapshot: [
      { label: "Problem", value: "Single-lender applications were rejected more often" },
      { label: "Insight", value: "~65% rejection with 1 lender vs ~50% with 2" },
      { label: "Shipped", value: "Approval-probability indicator and “Select All”" },
      { label: "Result", value: "Single-lender selections ~10% → ~7%" },
    ],
    metric: { value: "10% → 7%", label: "single-lender selections" },
    preview: { kind: "concept", id: "lender" },
    intro:
      "In Olyv's lending flow, borrowers choose which lenders to apply to. Funnel analysis showed that how many lenders they picked was tied to whether they were approved. We shipped an approval-probability indicator and a “Select All” option, and single-lender selections fell from about 10% to about 7%.",
    highlights: [
      { value: "₹57 Cr", label: "monthly disbursals through the funnel" },
      { value: "~65% vs ~50%", label: "rejection: 1 lender vs 2 lenders" },
      { value: "10% → 7%", label: "share of single-lender selections" },
    ],
    caseStudy: {
      context: [
        {
          type: "text",
          body: "Olyv's lending funnel handles about ₹57 Cr in disbursals every month. Borrowers choose which lenders to send their application to, so behaviour at that step affects approvals at scale.",
        },
        todo("text", "More context", "Where lender selection sits in the flow, and who the borrowers are."),
      ],
      problem: [
        {
          type: "text",
          body: "A share of borrowers selected only one lender, and single-lender applications were rejected noticeably more often than applications sent to two lenders.",
        },
        todo("text", "How the problem surfaced", "What first pointed to lender selection as the issue?"),
      ],
      research: [
        {
          type: "list",
          items: ["Funnel analysis of lender-selection behaviour against approval outcomes"],
        },
        todo("data", "Research method details", "Data sources, time window, sample size, and any user interviews or usability sessions."),
        todo("artefact", "Research artefact", "e.g. the funnel breakdown or analysis notebook (redacted)."),
      ],
      observations: [
        {
          type: "bars",
          title: "Rejection rate by number of lenders selected",
          items: [
            { label: "1 lender", value: 65, display: "~65%", highlight: true },
            { label: "2 lenders", value: 50, display: "~50%" },
          ],
          note: "Approximate figures from funnel analysis.",
        },
      ],
      insights: [
        {
          type: "callout",
          label: "Key insight",
          body: "Selecting more than one lender was associated with a lower rejection rate — about 50% instead of about 65%.",
        },
        todo("text", "The user-side insight", "Why did borrowers pick only one lender? Add what research showed."),
      ],
      opportunity: [
        {
          type: "text",
          body: "Help borrowers make selections with better approval odds at the moment they choose, while keeping the choice theirs.",
        },
      ],
      hypothesis: [
        todo(
          "text",
          "Product hypothesis",
          "e.g. If borrowers can see their approval probability for each lender and select several in one step, fewer will apply to only one lender.",
        ),
      ],
      solution: [
        {
          type: "list",
          items: [
            "An approval-probability indicator shown for each lender",
            "A “Select All” option to choose every eligible lender in one step",
          ],
        },
        todo("screenshot", "Before / after screens", "Lender selection screen before and after the change."),
        todo("text", "Decisions and trade-offs", "Options you considered and why these two were chosen."),
      ],
      execution: [
        {
          type: "text",
          body: "Delivered in collaboration with PMs and SPMs at Olyv.",
        },
        todo("prd", "PRD extract", "Problem statement, success metric and scope from the PRD."),
      ],
      results: [
        {
          type: "compare",
          title: "Share of borrowers selecting only one lender",
          before: { label: "Before", value: 10, display: "~10%" },
          after: { label: "After", value: 7, display: "~7%" },
          change: "−3 pts",
          note: "Approximate figures.",
        },
        todo("data", "Approval impact", "If measured: the effect on approval or disbursal rates."),
      ],
      learnings: [todo("text", "What you learned", "What would you do differently, and what carried into later work?")],
    },
  },

  {
    slug: "emi-repayment",
    title: "EMI Repayment Experimentation",
    shortTitle: "EMI Repayment",
    organisation: "Olyv",
    category: "Fintech · Experimentation",
    period: "2026",
    role: "Product & User Research",
    status: "Experiment",
    tone: "apricot",
    contribution: "Ran the experiment · details to confirm",
    summary:
      "A 50/50 A/B test of EMI repayment messages tailored by borrower risk and localised into six languages.",
    snapshot: [
      { label: "Method", value: "50/50 A/B test on repayment reminders" },
      { label: "Variant", value: "Segmented by borrower risk, in 6 languages" },
      { label: "Result", value: "+45% average click-through rate" },
    ],
    metric: { value: "+45%", label: "average click-through" },
    preview: { kind: "concept", id: "emi" },
    intro:
      "Repayment reminders are one of the main ways a lender talks to borrowers. I ran a 50/50 A/B experiment comparing standard communication with messages segmented by borrower risk and localised into six languages. Average click-through rose 45%.",
    highlights: [
      { value: "+45%", label: "average click-through rate" },
      { value: "6", label: "languages" },
      { value: "50/50", label: "A/B split" },
    ],
    caseStudy: {
      context: [
        {
          type: "text",
          body: "EMI repayment communications remind borrowers about upcoming and due instalments.",
        },
        todo("text", "More context", "Channel (SMS, push, WhatsApp…), audience, and how reminders worked before."),
      ],
      problem: [todo("text", "Problem definition", "What wasn't working with the existing reminders, and how you knew.")],
      research: [todo("artefact", "Research and discovery", "What informed the segmentation and the choice of languages.")],
      observations: [todo("data", "Important observations", "Baseline engagement or patterns that shaped the test.")],
      insights: [todo("text", "Key insights")],
      opportunity: [
        {
          type: "text",
          body: "Make each reminder more relevant to the borrower receiving it: their risk segment and their language.",
        },
      ],
      hypothesis: [
        todo(
          "text",
          "Product hypothesis",
          "e.g. Reminders tailored to a borrower's risk segment and written in their language will get more clicks than one generic message.",
        ),
      ],
      solution: [
        {
          type: "list",
          items: ["Messages segmented by borrower risk", "Localised into six languages"],
        },
        todo("screenshot", "Message examples", "Control and variant messages (anonymised)."),
      ],
      execution: [
        {
          type: "flow",
          title: "Experiment design",
          steps: [
            { label: "Borrowers", detail: "eligible for a reminder" },
            { label: "50/50 split", detail: "random assignment" },
            { label: "Control", detail: "standard message" },
            { label: "Variant", detail: "risk-segmented, localised" },
          ],
        },
        todo("text", "Collaboration and duration", "Who you worked with, how long it ran, and sample size."),
      ],
      results: [
        {
          type: "bars",
          title: "Average click-through rate, control indexed to 100",
          items: [
            { label: "Control", value: 100, display: "100" },
            { label: "Variant", value: 145, display: "145" },
          ],
          note: "Indexed values. The verified result is a 45% increase in average CTR; absolute rates are not shown.",
        },
        todo("data", "Downstream impact", "If measured: effect on on-time repayment."),
      ],
      learnings: [todo("text", "What you learned")],
    },
  },

  {
    slug: "ai-research-platform",
    title: "AI Research & Product Intelligence Platform",
    shortTitle: "AI Research Platform",
    organisation: "Olyv",
    category: "AI · Internal tools",
    period: "2026",
    role: "Product & User Research",
    status: "Internal tool",
    tone: "powder",
    contribution: "Built it · adopted by product leadership",
    summary:
      "An AI research hub over research, feedback and Confluence, plus an automated feed linking each release to business impact.",
    snapshot: [
      { label: "Built", value: "Conversational AI hub over research and feedback" },
      { label: "Connects", value: "Confluence, user research, customer feedback, Jira" },
      { label: "Adopted by", value: "CPO, Director of Design and PMs" },
    ],
    metric: { value: "CPO", label: "Director of Design and PMs use it" },
    preview: { kind: "concept", id: "ai-hub" },
    intro:
      "I built an AI-powered research hub that brings together Confluence, user research and customer feedback, and lets the team ask questions in plain language to surface insights and product opportunities. Alongside it, an automated Jira-integrated feed connects feature releases to business impact. It is used by the CPO, the Director of Design and the PM team.",
    highlights: [
      { value: "3", label: "knowledge sources connected" },
      { value: "Jira", label: "automated product feed" },
      { value: "CPO", label: "Director of Design and PMs adopted it" },
    ],
    caseStudy: {
      context: [
        {
          type: "text",
          body: "Product knowledge at Olyv lives in several places: Confluence, user research and customer feedback.",
        },
      ],
      problem: [todo("text", "Problem definition", "What was hard about finding or using research before the hub?")],
      research: [todo("artefact", "Discovery", "Conversations with PMs and design about how they look for insights.")],
      observations: [todo("text", "Important observations")],
      insights: [todo("text", "Key insights")],
      opportunity: [
        {
          type: "text",
          body: "One place to ask what users are telling us, and a direct line from each release to its business impact.",
        },
      ],
      hypothesis: [todo("text", "Product hypothesis")],
      solution: [
        {
          type: "flow",
          title: "How it fits together",
          steps: [
            { label: "Sources", detail: "Confluence · user research · customer feedback" },
            { label: "AI research hub", detail: "conversational search over all sources" },
            { label: "Insights", detail: "patterns and product opportunities" },
          ],
        },
        {
          type: "list",
          items: [
            "Conversational AI over research, feedback and Confluence",
            "An automated, Jira-integrated product feed connecting releases to business impact",
          ],
        },
        todo("screenshot", "Product screenshots", "The hub's chat view and the release feed (redact anything sensitive)."),
        todo("text", "Technology", "Models, tools and integrations used."),
      ],
      execution: [todo("text", "Execution and collaboration", "How you built and rolled it out, and with whom.")],
      results: [
        {
          type: "metrics",
          items: [
            { value: "CPO", label: "uses it" },
            { value: "Director of Design", label: "uses it" },
            { value: "PM team", label: "uses it" },
          ],
        },
        todo("data", "Usage or impact data", "If available: queries per week, decisions it informed."),
      ],
      learnings: [todo("text", "What you learned")],
    },
  },

  {
    slug: "helpstartup",
    title: "HelpStartup — Early-stage Product Building",
    shortTitle: "HelpStartup",
    organisation: "HelpStartup",
    category: "Entrepreneurship · AI",
    period: "Sep 2024 – Dec 2025",
    role: "Co-founder, Product",
    status: "Prototype",
    tone: "rose",
    contribution: "Co-founder · led a cross-functional team of 4",
    summary:
      "Co-founded a startup studio for early-stage founders, and led an AI competitor-intelligence product from idea to prototype.",
    snapshot: [
      { label: "Role", value: "Co-founder, product: discovery, validation, scoping" },
      { label: "Built", value: "AI competitor intelligence on Meta Ad Library data" },
      { label: "Stage", value: "Prototype, partially developed, not launched" },
    ],
    metric: { value: "Team of 4", label: "product, design and development" },
    preview: { kind: "concept", id: "competitor" },
    intro:
      "HelpStartup began as a student organisation and became a startup studio building AI-powered solutions for early-stage founders. As co-founder on the product side, I led discovery, problem validation and scoping for an AI competitor-intelligence platform built on Meta Ad Library data, and took a four-person team from ideation to prototype and partial development.",
    highlights: [
      { value: "4", label: "person cross-functional team" },
      { value: "Prototype", label: "partially developed, not launched" },
      { value: "2024–25", label: "Sep 2024 to Dec 2025" },
    ],
    caseStudy: {
      context: [
        {
          type: "text",
          body: "I co-led HelpStartup's move from a student organisation to a startup initiative that supported founders with product discovery and MVP scoping, and then built its own AI products.",
        },
      ],
      problem: [
        todo("text", "Problem definition", "What problem did founders have with tracking competitors' advertising?"),
      ],
      research: [
        {
          type: "text",
          body: "I led product discovery and problem validation for the competitor-intelligence idea.",
        },
        todo("artefact", "Validation evidence", "Founder interviews, survey results or other validation artefacts."),
      ],
      observations: [todo("text", "Important observations")],
      insights: [todo("text", "Key insights")],
      opportunity: [
        {
          type: "text",
          body: "Use public Meta Ad Library data to show founders what competitors are advertising, and turn it into marketing insights and recommendations.",
        },
      ],
      hypothesis: [todo("text", "Product hypothesis")],
      solution: [
        {
          type: "flow",
          title: "Product concept",
          steps: [
            { label: "Meta Ad Library", detail: "competitors' advertising activity" },
            { label: "AI analysis", detail: "patterns across ads" },
            { label: "Insights", detail: "actionable marketing insights and recommendations" },
          ],
        },
        {
          type: "text",
          body: "I defined the product workflows and feature requirements.",
        },
        todo("figma", "Figma screens", "Key screens or the prototype."),
      ],
      execution: [
        {
          type: "flow",
          title: "How far it went",
          steps: [
            { label: "Ideation" },
            { label: "User validation" },
            { label: "Prototyping" },
            { label: "Partial development" },
          ],
        },
        {
          type: "text",
          body: "I led a four-person team across product, design and development.",
        },
      ],
      results: [
        {
          type: "callout",
          label: "Where it landed",
          body: "The product reached prototype and partial development. It was not launched.",
        },
        todo("text", "Outcomes", "What came out of it for the team and the founders you worked with."),
      ],
      learnings: [todo("text", "What you learned", "What building as a founder taught you about product.")],
    },
  },

  {
    slug: "fypi",
    title: "FYPI — Outfit Recommendation Platform",
    shortTitle: "FYPI",
    organisation: "Independent",
    category: "Consumer · Independent product",
    period: "To confirm",
    role: "To confirm",
    status: "To confirm",
    tone: "sage",
    contribution: "Independent project · details to add",
    summary: "An outfit recommendation platform. Add a one-line description of what it does and for whom.",
    preview: { kind: "concept", id: "fypi" },
    intro: "FYPI is an outfit recommendation platform. Add an introduction: the idea, who it is for, and where it stands today.",
    caseStudy: {
      solution: [todo("screenshot", "Product screenshots", "The main recommendation flow.")],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getAdjacent = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? projects[i - 1] : undefined,
    next: i >= 0 && i < projects.length - 1 ? projects[i + 1] : undefined,
  };
};
