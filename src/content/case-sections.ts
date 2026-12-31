import type { CaseSectionKey } from "./types";

/** Labels for the fixed case-study structure. */
export const caseSections: { key: CaseSectionKey; label: string }[] = [
  { key: "context", label: "Context" },
  { key: "problem", label: "Problem" },
  { key: "research", label: "Research & discovery" },
  { key: "observations", label: "Observations" },
  { key: "insights", label: "Key insights" },
  { key: "opportunity", label: "Opportunity" },
  { key: "hypothesis", label: "Hypothesis" },
  { key: "solution", label: "Solution & decisions" },
  { key: "execution", label: "Execution & collaboration" },
  { key: "results", label: "Results" },
  { key: "learnings", label: "Learnings" },
];
