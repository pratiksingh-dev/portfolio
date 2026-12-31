"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { Block } from "@/content/types";
import { Placeholder } from "@/components/ui/placeholder";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-6">
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </div>
  );
}

function BlockView({ block: b }: { block: Block }) {
  switch (b.type) {
    case "text":
      return <p className="max-w-2xl text-[1.0625rem] leading-[1.75] text-fg/90">{b.body}</p>;

    case "list":
      return (
        <ul className="max-w-2xl space-y-2.5">
          {b.items.map((item) => (
            <li key={item} className="flex gap-3 text-[1.0625rem] leading-relaxed text-fg/90">
              <span className="mt-[0.7rem] h-px w-3 shrink-0 bg-accent" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      );

    case "callout":
      return (
        <div className="max-w-2xl rounded-lg border border-border border-l-accent bg-surface p-5 [border-left-width:3px]">
          <p className="label text-[0.6875rem] text-accent">{b.label}</p>
          <p className="mt-2 text-lg leading-relaxed font-medium tracking-[-0.01em]">{b.body}</p>
        </div>
      );

    case "metrics":
      return (
        <dl className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
          {b.items.map((m) => (
            <div key={m.label} className="bg-surface p-5">
              <dt className="sr-only">{m.label}</dt>
              <dd>
                <span className="block text-2xl font-semibold tracking-[-0.02em]">{m.value}</span>
                <span className="mt-1 block text-sm text-muted">{m.label}</span>
                {m.note && <span className="mt-1 block font-mono text-xs text-muted">{m.note}</span>}
              </dd>
            </div>
          ))}
        </dl>
      );

    case "bars": {
      const max = Math.max(...b.items.map((i) => i.value));
      return (
        <figure className="rounded-lg border border-border bg-surface p-5 md:p-6">
          <figcaption className="text-sm font-medium">{b.title}</figcaption>
          <div className="mt-5 space-y-3.5">
            {b.items.map((item, idx) => (
              <div key={item.label} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 md:grid-cols-[7rem_1fr]">
                <span className="text-sm text-muted">{item.label}</span>
                <div className="flex items-center gap-3">
                  <div className="relative h-7 flex-1">
                    <motion.div
                      className={cn("absolute inset-y-0 left-0 origin-left rounded-r-[4px]", item.highlight ? "bg-accent" : "bg-chart-muted")}
                      style={{ width: `${(item.value / max) * 100}%` }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease, delay: idx * 0.08 }}
                    />
                  </div>
                  <span className={cn("w-14 shrink-0 font-mono text-sm", item.highlight ? "text-accent" : "text-fg")}>
                    {item.display}
                  </span>
                </div>
              </div>
            ))}
          </div>
          {b.note && <p className="mt-4 text-xs text-muted">{b.note}</p>}
        </figure>
      );
    }

    case "compare": {
      const max = Math.max(b.before.value, b.after.value);
      return (
        <figure className="rounded-lg border border-border bg-surface p-5 md:p-6">
          <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-medium">
            {b.title}
            <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-xs text-accent">{b.change}</span>
          </figcaption>
          <div className="mt-6 flex h-44 items-end gap-8 border-b border-border pl-2">
            {[b.before, b.after].map((d, idx) => (
              <div key={d.label} className="flex h-full w-20 flex-col items-center justify-end gap-2">
                <span className={cn("font-mono text-sm", idx === 1 ? "text-accent" : "text-fg")}>{d.display}</span>
                <motion.div
                  className={cn("w-full origin-bottom rounded-t-[4px]", idx === 1 ? "bg-accent" : "bg-chart-muted")}
                  style={{ height: `${(d.value / max) * 75}%` }}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease, delay: idx * 0.12 }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-8 pl-2">
            {[b.before, b.after].map((d) => (
              <span key={d.label} className="w-20 text-center text-sm text-muted">
                {d.label}
              </span>
            ))}
          </div>
          {b.note && <p className="mt-4 text-xs text-muted">{b.note}</p>}
        </figure>
      );
    }

    case "flow":
      return (
        <figure className="rounded-lg border border-border bg-surface p-5 md:p-6">
          <figcaption className="text-sm font-medium">{b.title}</figcaption>
          <ol className="mt-5 grid gap-2 md:auto-cols-fr md:grid-flow-col md:gap-0">
            {b.steps.map((s, i) => {
              const last = i === b.steps.length - 1;
              return (
                <motion.li
                  key={s.label}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, ease, delay: i * 0.08 }}
                  className="relative flex md:flex-col"
                >
                  <div className="flex items-center md:w-full">
                    <span
                      className={cn(
                        "grid size-7 shrink-0 place-items-center rounded-full border font-mono text-[0.6875rem]",
                        last ? "border-accent bg-accent text-accent-fg" : "border-border-strong bg-bg text-muted",
                      )}
                    >
                      {i + 1}
                    </span>
                    {!last && <span className="hidden h-px flex-1 bg-border-strong md:block" aria-hidden />}
                  </div>
                  <div className="pb-2 pl-3 md:pt-3 md:pr-4 md:pl-0">
                    <p className="text-sm font-medium">{s.label}</p>
                    {s.detail && <p className="mt-0.5 text-sm text-muted">{s.detail}</p>}
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </figure>
      );

    case "image":
      return (
        <figure>
          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            <Image src={b.src} alt={b.alt} width={b.width} height={b.height} sizes="(min-width: 1024px) 760px, 100vw" className="h-auto w-full" />
          </div>
          {b.caption && <figcaption className="mt-2.5 text-sm text-muted">{b.caption}</figcaption>}
        </figure>
      );

    case "placeholder":
      return <Placeholder kind={b.kind} label={b.label} hint={b.hint} />;
  }
}
