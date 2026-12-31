"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { Principle } from "@/content/types";
import { forward } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Numbered tabs. Each principle shows a real example from the work on a
 * dotted canvas, with the idea itself beside it. Arrow keys move between tabs.
 */
export function PrinciplesList({ principles }: { principles: Principle[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = principles[active];

  function onKey(e: React.KeyboardEvent) {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + principles.length) % principles.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-border-strong bg-surface">
      <div
        role="tablist"
        aria-label="How I think"
        onKeyDown={onKey}
        className="flex overflow-x-auto border-b-2 border-border-strong [scrollbar-width:none]"
      >
        {principles.map((item, i) => {
          const on = i === active;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={on}
              aria-controls={`${base}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "relative flex min-w-[9rem] flex-1 items-center gap-3 border-r border-border px-5 py-5 text-left text-lg font-semibold whitespace-nowrap transition-colors duration-200 last:border-r-0 md:px-6",
                on ? "text-bg" : "text-muted hover:bg-surface-2 hover:text-fg",
              )}
            >
              {on && (
                <motion.span
                  layoutId={`${base}-tab`}
                  className="absolute inset-0 bg-fg"
                  transition={{ type: "spring", stiffness: 480, damping: 42 }}
                />
              )}
              <span
                className={cn(
                  "relative grid size-8 shrink-0 place-items-center rounded-full border-2 text-sm",
                  on ? "border-bg" : "border-current",
                )}
              >
                {i + 1}
              </span>
              <span className="relative">{item.short}</span>
            </button>
          );
        })}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="dotted order-2 flex min-h-[20rem] items-center justify-center border-t border-border bg-surface-2 p-6 md:p-12 lg:order-1 lg:border-t-0 lg:border-r">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-md rounded-xl border-2 border-border-strong bg-surface p-6 shadow-lift md:p-7"
            >
              {p.example ? (
                <>
                  <p className="text-sm font-semibold text-accent">In practice · {p.example.label}</p>
                  <p className="mt-3 text-lg leading-relaxed">{p.example.body}</p>
                  {p.example.href && (
                    <Link
                      href={p.example.href}
                      transitionTypes={forward}
                      className="group/l mt-5 inline-flex items-center gap-2 font-semibold"
                    >
                      See the case study
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover/l:translate-x-1" aria-hidden />
                    </Link>
                  )}
                </>
              ) : (
                <p className="text-muted">Example to add.</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="order-1 p-7 md:p-12 lg:order-2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={p.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <p className="font-mono text-sm text-muted">
                {String(active + 1).padStart(2, "0")} / {String(principles.length).padStart(2, "0")}
              </p>
              <h3 className="display mt-4 text-[2rem] text-balance md:text-[2.75rem]">{p.title}</h3>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{p.body}</p>
              <div className="mt-8 flex gap-2">
                <button
                  type="button"
                  onClick={() => setActive((active - 1 + principles.length) % principles.length)}
                  className="h-11 rounded-md border-2 border-border-strong px-4 text-sm font-semibold transition-colors hover:bg-surface-2"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActive((active + 1) % principles.length)}
                  className="h-11 rounded-md bg-fg px-4 text-sm font-semibold text-bg transition-colors hover:bg-accent hover:text-accent-fg"
                >
                  Next idea
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
