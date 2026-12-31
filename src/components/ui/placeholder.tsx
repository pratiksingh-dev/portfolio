import { FileText, Image as ImageIcon, Link2, PenTool, Sheet, TextCursorInput, User, FlaskConical } from "lucide-react";
import type { PlaceholderKind } from "@/content/types";
import { cn } from "@/lib/utils";

const icons: Record<PlaceholderKind, typeof FileText> = {
  screenshot: ImageIcon,
  figma: PenTool,
  artefact: FlaskConical,
  prd: FileText,
  data: Sheet,
  text: TextCursorInput,
  photo: User,
  link: Link2,
};

const names: Record<PlaceholderKind, string> = {
  screenshot: "Screenshot",
  figma: "Figma",
  artefact: "Research artefact",
  prd: "PRD extract",
  data: "Data",
  text: "Content",
  photo: "Photo",
  link: "Link",
};

/**
 * A clearly marked slot for evidence that still needs adding.
 * Never replaced with invented content: edit the matching entry in /src/content.
 */
export function Placeholder({
  kind,
  label,
  hint,
  className,
  compact,
}: {
  kind: PlaceholderKind;
  label: string;
  hint?: string;
  className?: string;
  compact?: boolean;
}) {
  const Icon = icons[kind];
  const visual = kind === "screenshot" || kind === "figma" || kind === "photo";
  return (
    <div
      className={cn(
        "relative flex gap-3 rounded-lg border border-dashed border-border-strong bg-surface-2/60 text-sm",
        visual && !compact ? "min-h-48 flex-col items-center justify-center p-8 text-center" : "items-start p-4",
        className,
      )}
    >
      <span
        className={cn(
          "grid shrink-0 place-items-center rounded-md border border-border bg-surface text-muted",
          visual && !compact ? "size-10" : "size-8",
        )}
        aria-hidden
      >
        <Icon className="size-4" strokeWidth={1.75} />
      </span>
      <span className="min-w-0">
        <span className="label block text-[0.6875rem]">Placeholder · {names[kind]}</span>
        <span className="mt-1 block font-medium text-fg">{label}</span>
        {hint && <span className="mt-1 block text-muted">{hint}</span>}
      </span>
    </div>
  );
}
