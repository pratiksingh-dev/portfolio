import type { Status } from "@/content/types";
import { cn } from "@/lib/utils";

const tone: Record<Status, string> = {
  Shipped: "bg-ok-bg text-ok-fg",
  Live: "bg-ok-bg text-ok-fg",
  Experiment: "bg-accent-soft text-accent",
  "Internal tool": "bg-surface-2 text-fg",
  Prototype: "bg-warn-bg text-warn-fg",
  "In progress": "bg-warn-bg text-warn-fg",
  "To confirm": "border border-dashed border-muted text-muted",
};

/** Ownership/maturity label. Always text, never colour alone. */
export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 text-[0.8125rem] leading-none font-semibold",
        tone[status],
        className,
      )}
    >
      {status}
    </span>
  );
}
