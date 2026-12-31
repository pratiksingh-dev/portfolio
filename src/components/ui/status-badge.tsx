import type { Status } from "@/content/types";
import { cn } from "@/lib/utils";

const tone: Record<Status, string> = {
  Shipped: "bg-accent",
  Live: "bg-accent",
  Experiment: "bg-fg",
  "Internal tool": "bg-fg",
  Prototype: "bg-muted",
  "In progress": "bg-muted",
  "To confirm": "border border-dashed border-muted bg-transparent",
};

/** Ownership/maturity label. Uses a dot + text so it never relies on colour alone. */
export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[0.6875rem] tracking-wide text-muted uppercase",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", tone[status])} aria-hidden />
      {status}
    </span>
  );
}
