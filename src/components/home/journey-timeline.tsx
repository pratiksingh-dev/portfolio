"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { JourneyChapter } from "@/content/types";
import { cn } from "@/lib/utils";

const groups: { key: keyof Pick<JourneyChapter, "doing" | "problems" | "learned" | "built" | "outcomes">; label: string }[] = [
  { key: "doing", label: "What I was doing" },
  { key: "problems", label: "Problems I worked on" },
  { key: "built", label: "What I built" },
  { key: "learned", label: "What I learned" },
  { key: "outcomes", label: "Outcomes" },
];

export function JourneyTimeline({ chapters }: { chapters: JourneyChapter[] }) {
  // The current chapter (Olyv) starts open
  const [open, setOpen] = useState<string | null>(chapters[2]?.id ?? null);

  return (
    <ol className="relative">
      {/* Spine */}
      <span className="absolute top-2 bottom-2 left-[0.6875rem] w-px bg-border md:left-[calc(25%+0.6875rem)]" aria-hidden />
      {chapters.map((c, i) => (
        <Chapter
          key={c.id}
          chapter={c}
          isOpen={open === c.id}
          isCurrent={i === 2}
          onToggle={() => setOpen((o) => (o === c.id ? null : c.id))}
        />
      ))}
    </ol>
  );
}

function Chapter({
  chapter: c,
  isOpen,
  isCurrent,
  onToggle,
}: {
  chapter: JourneyChapter;
  isOpen: boolean;
  isCurrent: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  const panelId = `${id}-panel`;
  return (
    <li className="relative grid gap-x-8 pb-4 md:grid-cols-4">
      <div className="hidden pt-5 md:block">
        <p className="font-mono text-xs text-muted">{c.period}</p>
      </div>

      <div className="relative pl-10 md:col-span-3">
        {/* Node on the spine */}
        <span
          className={cn(
            "absolute top-[1.4rem] left-1.5 grid size-3 place-items-center rounded-full border-2 bg-bg transition-colors duration-200",
            isOpen ? "border-accent" : "border-border-strong",
          )}
          aria-hidden
        >
          {isCurrent && <span className="size-1 rounded-full bg-accent" />}
        </span>

        <h3>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={onToggle}
            className={cn(
              "group flex w-full items-start justify-between gap-4 rounded-lg border px-4 py-4 text-left transition-[background-color,border-color] duration-200 md:px-5",
              isOpen ? "border-border bg-surface shadow-soft" : "border-transparent hover:border-border hover:bg-surface",
            )}
          >
            <span className="min-w-0">
              <span className="label text-[0.6875rem]">
                Ch{c.number}
                <span className="mx-2 text-border-strong">·</span>
                {c.organisation}
                <span className="md:hidden">
                  <span className="mx-2 text-border-strong">·</span>
                  {c.period}
                </span>
              </span>
              <span className="mt-1.5 block text-lg font-semibold tracking-[-0.015em] md:text-xl">{c.title}</span>
              <span className="mt-1 block text-[0.9375rem] text-muted">{c.oneLiner}</span>
            </span>
            <span
              className={cn(
                "mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-border transition-[transform,background-color,color,border-color] duration-300",
                isOpen ? "rotate-45 border-fg bg-fg text-bg" : "group-hover:border-fg",
              )}
              aria-hidden
            >
              <Plus className="size-4" />
            </span>
          </button>
        </h3>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="grid gap-x-8 gap-y-6 px-4 pt-6 pb-8 sm:grid-cols-2 md:px-5">
                {c.note && (
                  <p className="border-l-2 border-accent pl-3 text-sm text-muted sm:col-span-2">{c.note}</p>
                )}
                {groups.map((g) => {
                  const items = c[g.key];
                  return (
                    <div key={g.key}>
                      <p className="label text-[0.6875rem]">{g.label}</p>
                      {items.length ? (
                        <ul className="mt-2.5 space-y-2">
                          {items.map((item) => (
                            <li key={item} className="flex gap-2.5 text-[0.9375rem] leading-relaxed">
                              <span className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-2.5 rounded-md border border-dashed border-border-strong px-3 py-2 text-sm text-muted">
                          To add
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}
