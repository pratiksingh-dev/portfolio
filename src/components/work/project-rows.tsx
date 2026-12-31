"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState, ViewTransition } from "react";
import type { Project } from "@/content/types";
import { StatusBadge } from "@/components/ui/status-badge";
import { forward } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ProjectPreview } from "./project-preview";

/**
 * Selected work as horizontal rows. On desktop, the hovered (or focused) row
 * reveals its preview in a sticky panel on the right. On mobile, each row
 * shows its own preview inline.
 */
export function ProjectRows({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<number | null>(null);
  const shown = active ?? 0;

  return (
    <div className="grid gap-10 lg:grid-cols-12" onMouseLeave={() => setActive(null)}>
      <ol className="border-t border-border lg:col-span-7">
        {projects.map((p, i) => (
          <ProjectRow
            key={p.slug}
            project={p}
            index={i}
            active={active === i}
            dimmed={active !== null && active !== i}
            onActivate={() => setActive(i)}
          />
        ))}
      </ol>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-24">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={projects[shown].slug}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectPreview
                preview={projects[shown].preview}
                label={`${projects[shown].organisation} · ${projects[shown].shortTitle}`}
                className="shadow-lift"
              />
              <div className="mt-4 flex items-start justify-between gap-4">
                <p className="text-sm text-muted">{projects[shown].contribution}</p>
                <StatusBadge status={projects[shown].status} className="shrink-0" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function ProjectRow({
  project: p,
  index,
  active,
  dimmed,
  onActivate,
}: {
  project: Project;
  index: number;
  active: boolean;
  dimmed: boolean;
  onActivate: () => void;
}) {
  return (
    <li className="border-b border-border">
      <Link
        href={`/work/${p.slug}`}
        transitionTypes={forward}
        onMouseEnter={onActivate}
        onFocus={onActivate}
        className={cn(
          "group relative -mx-3 block rounded-lg px-3 py-6 transition-[background-color,opacity] duration-200 md:py-7",
          active && "bg-surface",
          dimmed && "lg:opacity-55",
        )}
      >
        <div className="grid grid-cols-[2rem_1fr_auto] items-start gap-x-4 gap-y-3 md:grid-cols-[2.5rem_1fr_auto]">
          <span className="pt-1 font-mono text-xs text-muted transition-colors duration-200 group-hover:text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0 transition-transform duration-300 ease-out group-hover:translate-x-1">
            <p className="label text-[0.6875rem]">
              {p.organisation} <span className="mx-1 text-border-strong">·</span> {p.category}
            </p>
            <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-balance md:text-2xl">{p.title}</h3>
            </ViewTransition>
            <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-muted">{p.summary}</p>

            {p.metric && (
              <p className="mt-4 inline-flex items-baseline gap-2 rounded-md border border-border bg-bg px-2.5 py-1">
                <span className="font-mono text-sm font-medium text-accent">{p.metric.value}</span>
                <span className="text-xs text-muted">{p.metric.label}</span>
              </p>
            )}

            {/* Mobile and tablet: inline preview */}
            <div className="mt-5 lg:hidden">
              <ProjectPreview preview={p.preview} size="sm" className="aspect-[16/9]" />
            </div>
          </div>

          <span
            className={cn(
              "grid size-9 place-items-center rounded-full border border-border transition-[background-color,border-color,color,transform] duration-200",
              "group-hover:rotate-45 group-hover:border-fg group-hover:bg-fg group-hover:text-bg",
              active && "border-fg",
            )}
            aria-hidden
          >
            <ArrowUpRight className="size-4" />
          </span>
        </div>
        <span className="sr-only">Read the case study</span>
      </Link>
    </li>
  );
}
