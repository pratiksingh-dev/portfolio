"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useId, useState } from "react";
import type { Principle } from "@/content/types";
import { forward } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Editorial list. Each principle opens to show a real example from the work. */
export function PrinciplesList({ principles }: { principles: Principle[] }) {
  const [open, setOpen] = useState<string | null>(principles[0]?.id ?? null);
  return (
    <ol className="border-t border-border">
      {principles.map((p, i) => (
        <Item
          key={p.id}
          principle={p}
          index={i}
          isOpen={open === p.id}
          onToggle={() => setOpen((o) => (o === p.id ? null : p.id))}
        />
      ))}
    </ol>
  );
}

function Item({
  principle: p,
  index,
  isOpen,
  onToggle,
}: {
  principle: Principle;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  return (
    <li className="border-b border-border">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={onToggle}
          className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-6 text-left md:grid-cols-[4rem_1fr_auto] md:py-7"
        >
          <span className={cn("font-mono text-xs transition-colors duration-200", isOpen ? "text-accent" : "text-muted")}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={cn(
              "text-xl font-semibold tracking-[-0.025em] text-balance transition-[color,transform] duration-300 ease-out md:text-3xl",
              isOpen ? "text-fg" : "text-fg/80 group-hover:translate-x-1 group-hover:text-fg dark:text-fg/75",
            )}
          >
            {p.title}
          </span>
          <span className="relative size-4 shrink-0 self-center" aria-hidden>
            <span className="absolute top-1/2 left-0 h-px w-4 bg-current" />
            <span
              className={cn(
                "absolute top-0 left-1/2 h-4 w-px bg-current transition-transform duration-300",
                isOpen && "scale-y-0",
              )}
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={id}
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 pb-8 md:grid-cols-[4rem_1fr_1fr] md:gap-8">
              <span className="hidden md:block" />
              <p className="max-w-md text-base leading-relaxed text-muted md:text-lg">{p.body}</p>
              {p.example && (
                <div className="rounded-lg border border-border bg-surface p-5">
                  <p className="label text-[0.6875rem]">
                    In practice <span className="mx-1 text-border-strong">·</span> {p.example.label}
                  </p>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed">{p.example.body}</p>
                  {p.example.href && (
                    <Link
                      href={p.example.href}
                      transitionTypes={forward}
                      className="group/l mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                    >
                      See the case study
                      <ArrowRight className="size-3.5 transition-transform duration-200 group-hover/l:translate-x-0.5" aria-hidden />
                    </Link>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
