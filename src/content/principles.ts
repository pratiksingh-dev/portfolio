import type { Principle } from "./types";

/** "How I think". Each example points at real work on this site. */
export const principles: Principle[] = [
  {
    id: "problem-first",
    short: "Problem",
    title: "Start with the problem, not the solution.",
    body: "A feature idea is a guess about a problem. I'd rather understand the problem first and let the solution follow.",
    example: {
      label: "Lender selection",
      body: "The work began by looking at who gets rejected, not with a feature request. The approval indicator and “Select All” came after the pattern was clear.",
      href: "/work/lender-selection",
    },
  },
  {
    id: "research-decisions",
    short: "Decide",
    title: "Research should lead to decisions.",
    body: "Research that ends in a slide deck hasn't finished its job. I frame findings as choices the team can act on.",
    example: {
      label: "Olyv",
      body: "I present research and product proposals to the CPO and SPMs, framed as recommendations for prioritisation and the roadmap.",
    },
  },
  {
    id: "what-and-why",
    short: "Why",
    title: "Data tells you what is happening. People tell you why.",
    body: "Funnels show where people drop off. Conversations explain the reason. I use both, because either one alone misleads.",
    example: {
      label: "How I research",
      body: "At Olyv I combine funnel analysis and product analytics with user interviews and competitive benchmarking.",
    },
  },
  {
    id: "insights-change",
    short: "Change",
    title: "An insight matters when it changes what you build.",
    body: "The test for an insight is simple: did the product change because of it?",
    example: {
      label: "Lender selection",
      body: "About 65% rejection for one lender versus about 50% for two became two shipped features, and single-lender selections fell from ~10% to ~7%.",
      href: "/work/lender-selection",
    },
  },
  {
    id: "ownership",
    short: "Own",
    title: "Ownership goes beyond recommendations.",
    body: "When something should exist, I'd rather build a first version than write a memo about it.",
    example: {
      label: "AI research platform",
      body: "Instead of proposing a better way to find research, I built a hub for it. The CPO, the Director of Design and the PM team use it.",
      href: "/work/ai-research-platform",
    },
  },
  {
    id: "iterate",
    short: "Iterate",
    title: "Build, measure, learn, iterate.",
    body: "Ship the smallest change that tests the idea, measure it honestly, and let the result decide the next step.",
    example: {
      label: "EMI repayment",
      body: "A 50/50 test of risk-segmented messages in six languages raised average click-through by 45%.",
      href: "/work/emi-repayment",
    },
  },
];
