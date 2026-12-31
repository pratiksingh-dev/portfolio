import type { JourneyChapter } from "./types";

/**
 * Career chapters, oldest first. Empty arrays are fine: the timeline shows a
 * clean "to add" placeholder for any list you haven't filled in yet.
 */
export const journey: JourneyChapter[] = [
  {
    id: "helpstartup-community",
    number: "01",
    title: "HelpStartup — Student Organisation",
    organisation: "HelpStartup · Lovely Professional University",
    period: "Add dates",
    oneLiner: "Where it started: building a community around startups and founders.",
    doing: [],
    problems: [],
    learned: [],
    built: [],
    outcomes: [],
    note: "Add what the student organisation did, your role in it, and what you organised.",
  },
  {
    id: "helpstartup-startup",
    number: "02",
    title: "HelpStartup — Startup Initiative",
    organisation: "HelpStartup",
    period: "Sep 2024 – Dec 2025",
    oneLiner: "From community to company: a startup studio building AI tools for early-stage founders.",
    doing: [
      "Co-led the transition from student organisation to a startup consulting initiative",
      "Supported founders with product discovery and MVP scoping",
      "Led product discovery, problem validation and scoping for an AI competitor-intelligence platform",
    ],
    problems: ["Helping early-stage founders understand what competitors are advertising, using Meta Ad Library data"],
    learned: [],
    built: [
      "Product workflows and feature requirements for the competitor-intelligence tool",
      "A prototype, taken into partial development",
    ],
    outcomes: ["Led a four-person team across product, design and development, from ideation to prototype"],
  },
  {
    id: "olyv",
    number: "03",
    title: "Olyv — Product & User Research",
    organisation: "Olyv",
    period: "Jan 2026 – Present",
    oneLiner: "One continuous role, from internship to full-time: research that turns into shipped product.",
    doing: [
      "Owning product initiatives end to end: research, behavioural data and market insight into PRDs, roadmaps and go-to-market plans",
      "Presenting research and product proposals to the CPO and SPMs",
      "Running research across lending and payments: user interviews, funnel analysis, competitive benchmarking and product analytics",
    ],
    problems: [
      "Borrowers choosing a single lender and getting rejected more often",
      "Making EMI repayment reminders more relevant to each borrower",
      "Getting research insights to the people making product decisions",
    ],
    learned: [],
    built: [
      "Approval-probability indicator and “Select All” in lender selection (shipped)",
      "AI research & product intelligence platform (internal tool)",
      "10+ PRDs, with the product team",
    ],
    outcomes: [
      "Single-lender selections down from ~10% to ~7%",
      "+45% average click-through in the EMI reminder experiment",
      "2× Quarterly Performance Recognition",
    ],
    note: "Joined as an intern and continued full-time. The work is one continuous journey.",
  },
  {
    id: "independent",
    number: "04",
    title: "Independent Products & Experiments",
    organisation: "Independent",
    period: "Ongoing",
    oneLiner: "Building my own things to test ideas end to end, outside the job description.",
    doing: ["Building FYPI, an outfit recommendation platform"],
    problems: [],
    learned: [],
    built: ["FYPI"],
    outcomes: [],
    note: "Add other independent products and small tools as they ship.",
  },
];

/** Recognition along the way (verified). */
export const recognition = [
  "Led LPU's C-Summit '25 and secured ₹1.5L in CSR funding",
  "2× Quarterly Performance Recognition at Olyv",
  "Top 10 Campus Ambassadors, IIT Roorkee E-Summit",
];
