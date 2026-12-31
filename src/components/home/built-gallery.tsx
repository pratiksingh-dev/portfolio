"use client";

import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import type { BuiltItem } from "@/content/types";
import { ProjectPreview } from "@/components/work/project-preview";
import { StatusBadge } from "@/components/ui/status-badge";
import { forward } from "@/lib/motion";
import { cn } from "@/lib/utils";

const filters = ["All", "Product", "Tool", "Experiment"] as const;
type Filter = (typeof filters)[number];

export function BuiltGallery({ items }: { items: BuiltItem[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? items : items.filter((i) => i.type === filter);

  return (
    <LayoutGroup>
      <div role="group" aria-label="Filter by type" className="mb-8 flex flex-wrap gap-1.5">
        {filters.map((f) => {
          const count = f === "All" ? items.length : items.filter((i) => i.type === f).length;
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={cn(
                "relative rounded-lg border-2 border-border-strong px-4 py-2 text-[0.9375rem] font-semibold transition-colors duration-200",
                active ? "text-bg" : "text-fg hover:bg-surface-2",
              )}
            >
              {active && (
                <motion.span
                  layoutId="built-filter"
                  className="absolute -inset-[2px] rounded-lg bg-fg"
                  transition={{ type: "spring", stiffness: 480, damping: 40 }}
                />
              )}
              <span className="relative">
                {f === "All" ? "All" : `${f}s`}
                <span className={cn("ml-1.5 font-mono text-xs", active ? "text-bg/70" : "text-muted")}>{count}</span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((item) => (
            <motion.li
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <BuiltCard item={item} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}

function BuiltCard({ item }: { item: BuiltItem }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const href = item.link && "href" in item.link ? item.link : null;

  return (
    <article className="group flex h-full flex-col rounded-2xl border-2 border-border bg-surface p-3 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-lift">
      <div className="overflow-hidden rounded-lg">
        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          <ProjectPreview preview={item.preview} size="sm" className="aspect-[16/10] rounded-lg border-0 bg-surface-2" />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-2 pt-4 pb-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-muted">
              {item.type} · {item.context}
            </p>
            <h3 className="display mt-2 text-[1.5rem]">{item.name}</h3>
          </div>
          <StatusBadge status={item.status} className="mt-0.5 shrink-0" />
        </div>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{item.description}</p>

        <AnimatePresence initial={false}>
          {open && (
            <motion.dl
              id={id}
              key="details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden text-sm"
            >
              <div className="mt-4 grid grid-cols-[6.5rem_1fr] gap-y-2 border-t border-border pt-4">
                <dt className="text-muted">My part</dt>
                <dd>{item.contribution}</dd>
                <dt className="text-muted">Technology</dt>
                <dd>
                  {item.technology?.length ? (
                    item.technology.join(", ")
                  ) : (
                    <span className="rounded border border-dashed border-muted/60 px-1.5 text-muted">To add</span>
                  )}
                </dd>
                <dt className="text-muted">Link</dt>
                <dd>
                  {href ? (
                    <a href={href.href} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                      {href.label}
                    </a>
                  ) : (
                    <span className="text-muted">{item.link && "note" in item.link ? item.link.note : "None"}</span>
                  )}
                </dd>
              </div>
            </motion.dl>
          )}
        </AnimatePresence>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
          >
            {open ? "Hide details" : "Details"}
            <ChevronDown className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")} aria-hidden />
          </button>
          {item.caseStudy ? (
            <Link
              href={`/work/${item.caseStudy}`}
              transitionTypes={forward}
              className="group/link inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-accent"
            >
              Case study
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5" aria-hidden />
            </Link>
          ) : href ? (
            <a
              href={href.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-accent"
            >
              Open
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
