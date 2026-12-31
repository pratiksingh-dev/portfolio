import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ViewTransition } from "react";
import type { Project } from "@/content/types";
import { toneBg } from "@/lib/tone";
import { Concept } from "@/components/concepts/concepts";
import { Reveal } from "@/components/ui/reveal";
import { StatusBadge } from "@/components/ui/status-badge";
import { forward } from "@/lib/motion";
import { cn } from "@/lib/utils";
import Image from "next/image";


/**
 * Selected work as large pastel cards. The first project gets a full-width
 * card; the rest sit in pairs. Hovering a card lifts its screen and moves
 * the arrow; the whole card opens the case study.
 */
export function ProjectCards({ projects }: { projects: Project[] }) {
  const [first, ...rest] = projects;
  return (
    <div className="flex flex-col gap-5 md:gap-6">
      <Reveal>
        <ProjectCard project={first} index={0} wide />
      </Reveal>
      <div className="grid gap-5 md:gap-6 lg:grid-cols-2 [&>*]:min-w-0">
        {rest.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.06}>
            <ProjectCard project={p} index={i + 1} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project: p, index, wide }: { project: Project; index: number; wide?: boolean }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      transitionTypes={forward}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl text-on-pastel transition-[transform,box-shadow] duration-300 ease-out hover:shadow-lift",
        toneBg[p.tone],
        wide ? "lg:min-h-[36rem] lg:flex-row" : "lg:min-h-[46rem]",
      )}
    >
      <div className={cn("relative z-10 flex flex-col p-7 md:p-10", wide ? "lg:w-[52%] lg:py-12" : "")}>
        <div className="flex items-center justify-between gap-4">
          <p className="text-[0.9375rem] font-medium">
            <span className="mr-3 font-mono text-[0.8125rem] text-on-pastel-muted">{String(index + 1).padStart(2, "0")}</span>
            {p.category}
          </p>
          <StatusBadge status={p.status} className="bg-surface/70 text-on-pastel dark:bg-black/20" />
        </div>

        <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
          <h3
            className={cn(
              "display mt-5 text-balance",
              wide ? "text-[2.5rem] md:text-5xl lg:text-[3.75rem]" : "text-[2.1rem] md:text-[2.75rem]",
            )}
          >
            {p.title}
          </h3>
        </ViewTransition>

        <p className={cn("mt-5 max-w-lg leading-relaxed text-on-pastel-muted", wide ? "text-lg md:text-xl" : "text-[1.0625rem]")}>
          {p.summary}
        </p>

        {p.snapshot && (
          <dl className="mt-6 max-w-lg divide-y divide-on-pastel/10 rounded-xl bg-surface/60 px-4 dark:bg-black/15">
            {p.snapshot.map((row) => (
              <div key={row.label} className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5 text-[0.9375rem]">
                <dt className="font-mono text-[0.75rem] leading-6 tracking-[0.04em] text-on-pastel-muted uppercase">{row.label}</dt>
                <dd className={row.label === "Result" ? "font-semibold" : ""}>{row.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          {p.metric && !p.snapshot && (
            <p className="inline-flex items-baseline gap-2 rounded-md bg-surface/70 px-3 py-1.5 dark:bg-black/20">
              <span className="text-lg font-bold tracking-[-0.01em]">{p.metric.value}</span>
              <span className="text-sm text-on-pastel-muted">{p.metric.label}</span>
            </p>
          )}
          <p className="text-sm text-on-pastel-muted">{p.organisation}</p>
        </div>

        <span className="mt-8 inline-flex items-center gap-2 text-[1.0625rem] font-semibold lg:mt-auto lg:pt-10">
          View case study
          <ArrowRight className="size-5 transition-transform duration-300 ease-out group-hover:translate-x-1.5" aria-hidden />
        </span>
      </div>

      <div
        className={cn(
          "relative flex min-w-0 flex-1 justify-center px-5 md:px-6",
          wide ? "items-end lg:items-center lg:justify-end lg:pr-16" : "items-end",
        )}
      >
        <div
          className={cn(
            "min-w-0 max-w-full translate-y-10 transition-transform duration-500 ease-out group-hover:translate-y-4 group-hover:-rotate-1",
            wide && "lg:translate-y-0 lg:group-hover:-translate-y-3",
          )}
        >
          {p.preview.kind === "image" ? (
            <div className="relative aspect-[4/3] w-[min(34rem,80vw)] overflow-hidden rounded-xl border border-border bg-surface shadow-lift">
              <Image src={p.preview.src} alt={p.preview.alt} fill sizes="34rem" className="object-cover" />
            </div>
          ) : p.preview.kind === "concept" ? (
            <Concept id={p.preview.id} />
          ) : null}
        </div>
      </div>
    </Link>
  );
}
