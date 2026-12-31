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
      <header className="container-page pt-10 md:pt-14">
        <Link
          href="/#work"
          transitionTypes={back}
          className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden />
          All work
        </Link>

        <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <p className="label flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{p.organisation}</span>
              <span className="text-border-strong">·</span>
              <span>{p.category}</span>
              <span className="text-border-strong">·</span>
              <span>{p.period}</span>
            </p>
            <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
              <h1 className="mt-5 text-4xl leading-[1.04] font-semibold tracking-[-0.04em] text-balance md:text-6xl">
                {p.title}
              </h1>
            </ViewTransition>
          </div>
          <div className="flex items-end lg:col-span-3 lg:justify-end">
            <StatusBadge status={p.status} />
          </div>
        </div>
      </header>

      <div className="container-page mt-14 grid gap-12 md:mt-20 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <CaseToc items={toc} articleId={p.slug} />
        </aside>

        <div className="min-w-0 lg:col-span-9 xl:col-span-8">
          <Section id="intro" number={num("intro")} label="Intro">
            <p className="max-w-2xl text-xl leading-relaxed tracking-[-0.01em] md:text-2xl md:leading-[1.5]">{p.intro}</p>
            {p.highlights && (
              <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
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
        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2">
          {prev ? (
            <Link href={`/work/${prev.slug}`} transitionTypes={back} className="group bg-surface p-6 transition-colors hover:bg-surface-2 md:p-8">
              <span className="label inline-flex items-center gap-2 text-[0.6875rem]">
                <ArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden /> Previous
              </span>
              <span className="mt-3 block text-lg font-semibold tracking-[-0.015em] md:text-xl">{prev.title}</span>
              <span className="mt-1 block text-sm text-muted">{prev.organisation}</span>
            </Link>
          ) : (
            <Link href="/#work" transitionTypes={back} className="group bg-surface p-6 transition-colors hover:bg-surface-2 md:p-8">
              <span className="label inline-flex items-center gap-2 text-[0.6875rem]">
                <ArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden /> Back
              </span>
              <span className="mt-3 block text-lg font-semibold tracking-[-0.015em] md:text-xl">All selected work</span>
            </Link>
          )}
          {next ? (
            <Link href={`/work/${next.slug}`} transitionTypes={forward} className="group bg-surface p-6 text-right transition-colors hover:bg-surface-2 md:p-8">
              <span className="label inline-flex items-center gap-2 text-[0.6875rem]">
                Next <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </span>
              <span className="mt-3 block text-lg font-semibold tracking-[-0.015em] md:text-xl">{next.title}</span>
              <span className="mt-1 block text-sm text-muted">{next.organisation}</span>
            </Link>
          ) : (
            <Link href="/#journey" transitionTypes={back} className="group bg-surface p-6 text-right transition-colors hover:bg-surface-2 md:p-8">
              <span className="label inline-flex items-center gap-2 text-[0.6875rem]">
                Continue <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </span>
              <span className="mt-3 block text-lg font-semibold tracking-[-0.015em] md:text-xl">The journey so far</span>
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
        <h2 id={`${id}-h`} className="label mb-6 flex items-center gap-3 text-[0.75rem]">
          <span className="text-accent">{number}</span>
          <span className="text-fg">{label}</span>
        </h2>
        {children}
      </Reveal>
    </section>
  );
}
