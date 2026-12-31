import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { Preview } from "@/content/types";
import { cn } from "@/lib/utils";
import { Concept } from "@/components/concepts/concepts";

/**
 * Preview for a project or experiment.
 * - `image`: a real screenshot (preferred, add it in /src/content).
 * - `bars` / `compare` / `flow`: a small diagram drawn from verified numbers,
 *   used until a screenshot is added. It's a chart, never a fake UI.
 * - `placeholder`: a clearly marked empty slot.
 */
export function ProjectPreview({
  preview,
  label,
  className,
  size = "lg",
}: {
  preview: Preview;
  label?: string;
  className?: string;
  size?: "lg" | "sm";
}) {
  const lg = size === "lg";
  return (
    <div
      className={cn(
        "relative flex aspect-[4/3] w-full flex-col overflow-hidden rounded-xl border border-border bg-surface",
        className,
      )}
    >
      {preview.kind === "image" ? (
        <Image
          src={preview.src}
          alt={preview.alt}
          fill
          sizes={lg ? "(min-width: 1024px) 420px, 100vw" : "(min-width: 768px) 33vw, 100vw"}
          className="object-cover"
        />
      ) : preview.kind === "concept" ? (
        <div className="relative flex-1 overflow-hidden bg-surface-2">
          <div className="absolute top-6 left-1/2 origin-top -translate-x-1/2 scale-[0.8]">
            <Concept id={preview.id} />
          </div>
        </div>
      ) : (
        <>
          {label && (
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <span className="label truncate text-[0.6875rem]">{label}</span>
              <span className="flex gap-1" aria-hidden>
                <span className="size-1.5 rounded-full bg-border-strong" />
                <span className="size-1.5 rounded-full bg-border-strong" />
                <span className="size-1.5 rounded-full bg-border-strong" />
              </span>
            </div>
          )}
          <div className={cn("flex flex-1 flex-col justify-center", lg ? "p-7" : "p-5")}>
            <PreviewBody preview={preview} lg={lg} />
          </div>
          {"caption" in preview && preview.kind !== "placeholder" && (
            <p className={cn("label border-t border-border text-[0.6875rem]", lg ? "px-4 py-2.5" : "px-4 py-2")}>
              {preview.caption}
            </p>
          )}
        </>
      )}
    </div>
  );
}

function PreviewBody({ preview, lg }: { preview: Preview; lg: boolean }) {
  switch (preview.kind) {
    case "bars": {
      const max = Math.max(...preview.items.map((i) => i.value));
      return (
        <div className="flex flex-col gap-3" role="img" aria-label={preview.caption}>
          {preview.items.map((item) => (
            <div key={item.label} className="grid grid-cols-[4.5rem_1fr_2.75rem] items-center gap-3">
              <span className="font-mono text-xs text-muted">{item.label}</span>
              <span className="relative h-6 overflow-hidden rounded-[4px]">
                <span
                  className={cn(
                    "absolute inset-y-0 left-0 origin-left rounded-r-[4px] transition-transform duration-500 ease-out",
                    item.highlight ? "bg-accent" : "bg-chart-muted",
                  )}
                  style={{ width: `${(item.value / max) * 100}%` }}
                />
              </span>
              <span className={cn("text-right font-mono text-xs", item.highlight ? "text-accent" : "text-fg")}>
                {item.display ?? item.value}
              </span>
            </div>
          ))}
        </div>
      );
    }
    case "compare": {
      const max = Math.max(preview.before, preview.after);
      return (
        <div className="flex h-full items-end justify-center gap-6" role="img" aria-label={preview.caption}>
          {[
            [preview.beforeLabel, preview.before, false],
            [preview.afterLabel, preview.after, true],
          ].map(([l, v, hi]) => (
            <div key={String(l)} className="flex h-full flex-col items-center justify-end gap-2">
              <span
                className={cn("w-10 rounded-t-[4px]", hi ? "bg-accent" : "bg-chart-muted")}
                style={{ height: `${((v as number) / max) * 70}%` }}
              />
              <span className="font-mono text-xs text-muted">{String(l)}</span>
            </div>
          ))}
        </div>
      );
    }
    case "flow":
      return (
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-2" aria-label={preview.caption}>
          {preview.steps.map((s, i) => {
            const last = i === preview.steps.length - 1;
            return (
              <li key={s} className="flex items-center gap-2">
                <span
                  className={cn(
                    "rounded-md border px-2.5 py-1 text-xs whitespace-nowrap",
                    last ? "border-accent bg-accent-soft text-accent" : "border-border bg-surface-2 text-fg",
                    lg && "text-[0.8125rem]",
                  )}
                >
                  {s}
                </span>
                {!last && <span className="text-border-strong" aria-hidden>→</span>}
              </li>
            );
          })}
        </ol>
      );
    case "placeholder":
      return (
        <div className="flex h-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border-strong text-center">
          <ImageIcon className="size-5 text-muted" strokeWidth={1.5} aria-hidden />
          <span className="label text-[0.6875rem]">Placeholder</span>
          <span className="px-4 text-sm text-muted">{preview.caption}</span>
        </div>
      );
    default:
      return null;
  }
}
