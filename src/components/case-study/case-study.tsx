import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ViewTransition } from "react";
import type { Project } from "@/content/types";
import { caseSections } from "@/content/case-sections";
import { Placeholder } from "@/components/ui/placeholder";
import { Reveal } from "@/components/ui/reveal";
import { StatusBadge } from "@/components/ui/status-badge";
import { back, forward } from "@/lib/motion";
import { Blocks } from "./blocks";
import Image from "next/image";
import { Concept } from "@/components/concepts/concepts";
import { toneBg } from "@/lib/tone";
import { cn } from "@/lib/utils";
import { CaseToc, type TocItem } from "./case-toc";

const pad = (n: number) => String(n).padStart(2, "0");

export function CaseStudy({ project: p, prev, next }: { project: Project; prev?: Project; next?: Project }) {
  const toc: TocItem[] = [
    { id: "intro", label: "Intro" },
    { id: "organisation", label: "Organisation & timeline" },
    { id: "role", label: "My role" },
    ...caseSections.map((s) => ({ id: s.key, label: s.label })),
  ].map((t, i) => ({ ...t, number: pad(i + 1) }));

  const num = (id: string) => toc.find((t) => t.id === id)!.number;

  return (
    <article data-article={p.slug} className="pb-10">
      {/* Header */}
      <header className="container-page pt-6 md:pt-8">
        <Link
          href="/work"
          transitionTypes={back}
          className="group inline-flex items-center gap-2 text-[0.9375rem] font-medium text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden />
          All work
        </Link>

        <div className={cn("mt-5 grid overflow-hidden rounded-2xl text-on-pastel lg:grid-cols-12", toneBg[p.tone])}>
          <div className="p-7 md:p-10 lg:col-span-7 lg:py-12">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-[0.9375rem] font-medium">
                {p.organisation} · {p.category} · {p.period}
              </p>
              <StatusBadge status={p.status} className="bg-surface/70 text-on-pastel dark:bg-black/20" />
            </div>
            <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
              <h1 className="display mt-5 text-[2.5rem] text-balance md:text-5xl lg:text-[3.5rem]">{p.title}</h1>
            </ViewTransition>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-on-pastel-muted">{p.summary}</p>
            {p.snapshot && (
              <dl className="mt-6 max-w-xl divide-y divide-on-pastel/10 rounded-xl bg-surface/60 px-4 dark:bg-black/15">
                {p.snapshot.map((row) => (
                  <div key={row.label} className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5 text-[0.9375rem]">
                    <dt className="font-mono text-[0.75rem] leading-6 tracking-[0.04em] text-on-pastel-muted uppercase">{row.label}</dt>
                    <dd className={row.label === "Result" ? "font-semibold" : ""}>{row.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <div className="flex min-w-0 items-end justify-center px-5 md:px-6 lg:col-span-5">
            {p.preview.kind === "concept" ? (
              <div className="min-w-0 max-w-full translate-y-10">
                <Concept id={p.preview.id} />
              </div>
            ) : p.preview.kind === "image" ? (
              <div className="relative mb-10 aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-surface shadow-lift lg:my-12">
                <Image src={p.preview.src} alt={p.preview.alt} fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
              </div>
            ) : null}
          </div>
        </div>
        {p.preview.kind === "concept" && p.preview.id !== "fypi" && (
          <p className="mt-3 text-sm text-muted">Simplified illustration of the idea, not a screenshot of the real product.</p>
        )}
      </header>

      <div className="container-page mt-10 grid gap-12 md:mt-14 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <CaseToc items={toc} articleId={p.slug} />
        </aside>

        <div className="min-w-0 lg:col-span-9 xl:col-span-8">
          <Section id="intro" number={num("intro")} label="Intro">
            <p className="max-w-2xl text-xl leading-relaxed tracking-[-0.01em] md:text-2xl md:leading-[1.5]">{p.intro}</p>
            {p.highlights && (
              <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border-2 border-border-strong bg-border-strong sm:grid-cols-3">
                {p.highlights.map((h) => (
                  <div key={h.label} className="bg-surface p-5">
                    <dt className="sr-only">{h.label}</dt>
                    <dd>
                      <span className="block text-2xl font-semibold tracking-[-0.025em] md:text-[1.75rem]">{h.value}</span>
                      <span className="mt-1.5 block text-sm text-muted">{h.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </Section>

          <Section id="organisation" number={num("organisation")} label="Organisation & timeline">
            <dl className="grid max-w-2xl grid-cols-[8rem_1fr] gap-y-3 text-[1.0625rem]">
              <dt className="text-muted">Organisation</dt>
              <dd>{p.organisation}</dd>
              <dt className="text-muted">Timeline</dt>
              <dd>{p.period}</dd>
              <dt className="text-muted">Area</dt>
              <dd>{p.category}</dd>
              <dt className="text-muted">Status</dt>
              <dd>{p.status}</dd>
            </dl>
          </Section>

          <Section id="role" number={num("role")} label="My role">
            <p className="text-xl font-medium tracking-[-0.01em]">{p.role}</p>
            <p className="mt-2 text-[1.0625rem] text-muted">{p.contribution}</p>
          </Section>

          {caseSections.map((s) => {
            const blocks = p.caseStudy[s.key];
            return (
              <Section key={s.key} id={s.key} number={num(s.key)} label={s.label}>
                {blocks?.length ? (
                  <Blocks blocks={blocks} />
                ) : (
                  <Placeholder kind="text" label={`${s.label} to add`} hint={`Add a "${s.key}" entry for this project in src/content/projects.ts`} />
                )}
              </Section>
            );
          })}
        </div>
      </div>

      {/* Previous / next */}
      <nav aria-label="More work" className="container-page mt-24">
        <div className="grid gap-px overflow-hidden rounded-2xl border-2 border-border-strong bg-border-strong md:grid-cols-2">
          {prev ? (
            <Link href={`/work/${prev.slug}`} transitionTypes={back} className="group bg-surface p-6 transition-colors hover:bg-surface-2 md:p-8">
              <span className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-muted">
                <ArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden /> Previous
              </span>
              <span className="mt-3 block display text-[1.5rem] md:text-[1.875rem]">{prev.title}</span>
              <span className="mt-1 block text-sm text-muted">{prev.organisation}</span>
            </Link>
          ) : (
            <Link href="/work" transitionTypes={back} className="group bg-surface p-6 transition-colors hover:bg-surface-2 md:p-8">
              <span className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-muted">
                <ArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden /> Back
              </span>
              <span className="mt-3 block display text-[1.5rem] md:text-[1.875rem]">All selected work</span>
            </Link>
          )}
          {next ? (
            <Link href={`/work/${next.slug}`} transitionTypes={forward} className="group bg-surface p-6 text-right transition-colors hover:bg-surface-2 md:p-8">
              <span className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-muted">
                Next <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </span>
              <span className="mt-3 block display text-[1.5rem] md:text-[1.875rem]">{next.title}</span>
              <span className="mt-1 block text-sm text-muted">{next.organisation}</span>
            </Link>
          ) : (
            <Link href="/journey" transitionTypes={back} className="group bg-surface p-6 text-right transition-colors hover:bg-surface-2 md:p-8">
              <span className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-muted">
                Continue <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </span>
              <span className="mt-3 block display text-[1.5rem] md:text-[1.875rem]">The journey so far</span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}

function Section({ id, number, label, children }: { id: string; number: string; label: string; children: React.ReactNode }) {
  return (
    <section id={id} data-section={id} tabIndex={-1} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-border py-12 outline-none first:border-t-0 first:pt-0 md:py-14">
      <Reveal>
        <h2 id={`${id}-h`} className="mb-6 flex items-baseline gap-3">
          <span className="font-mono text-sm text-accent">{number}</span>
          <span className="display text-[1.75rem] md:text-[2.25rem]">{label}</span>
        </h2>
        {children}
      </Reveal>
    </section>
  );
}
