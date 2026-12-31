"use client";

import Link from "next/link";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { forward } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Observe → Understand → Build → Measure, told with one real project
 * (lender selection at Olyv). Steps play through once when the card scrolls
 * into view; after that, hover, focus or click a step. Verified figures only.
 */
const steps = ["Observe", "Understand", "Build", "Measure"] as const;
const ease = [0.22, 1, 0.36, 1] as const;

export function CaseFile({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  // One slow pass through the steps on first view, unless the visitor takes over.
  useEffect(() => {
    if (!inView || touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = [1, 2, 3].map((i) => window.setTimeout(() => setActive(i), 900 + i * 1700));
    const reset = window.setTimeout(() => setActive(0), 900 + 4 * 1700 + 600);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(reset);
    };
  }, [inView, touched]);

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  return (
    <div ref={ref} className={cn("overflow-hidden rounded-2xl border-2 border-border-strong bg-surface", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
        <p className="font-mono text-[0.75rem] tracking-[0.04em] text-muted uppercase">Case file · Lender selection</p>
        <span className="rounded-md bg-ok-bg px-2 py-1 text-[0.75rem] leading-none font-semibold text-ok-fg">Shipped</span>
      </div>

      <ol className="grid grid-cols-4 border-b border-border" aria-label="Steps">
        {steps.map((s, i) => {
          const on = active === i;
          return (
            <li key={s} className="min-w-0">
              <button
                type="button"
                aria-pressed={on}
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                onClick={() => pick(i)}
                className={cn(
                  "relative w-full px-2 pt-3 pb-3.5 text-left transition-colors duration-200 sm:px-3",
                  on ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                <span className="block font-mono text-[0.625rem]">0{i + 1}</span>
                <span className="mt-0.5 block truncate text-[0.8125rem] font-semibold sm:text-sm">{s}</span>
                {on && (
                  <motion.span
                    layoutId="case-file-step"
                    className="absolute inset-x-0 -bottom-px h-[3px] bg-accent"
                    transition={{ type: "spring", stiffness: 480, damping: 40 }}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative min-h-[13.5rem] p-5 sm:min-h-[12.5rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease }}
          >
            {active === 0 && <Observe />}
            {active === 1 && <Understand />}
            {active === 2 && <Build />}
            {active === 3 && <Measure />}
          </motion.div>
        </AnimatePresence>
      </div>

      <Link
        href="/work/lender-selection"
        transitionTypes={forward}
        className="group flex items-center justify-between border-t border-border bg-surface-2 px-5 py-3.5 text-[0.9375rem] font-semibold transition-colors hover:bg-accent-soft"
      >
        Read the full case study
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
      </Link>
    </div>
  );
}

function Bar({ label, value, display, max, hi, delay = 0 }: { label: string; value: number; display: string; max: number; hi?: boolean; delay?: number }) {
  return (
    <div className="grid grid-cols-[5.25rem_1fr_3rem] items-center gap-3">
      <span className="text-sm text-muted">{label}</span>
      <span className="relative h-6">
        <motion.span
          className={cn("absolute inset-y-0 left-0 origin-left rounded-r-[4px]", hi ? "bg-accent" : "bg-chart-muted")}
          style={{ width: `${(value / max) * 100}%` }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, ease, delay }}
        />
      </span>
      <span className={cn("text-right font-mono text-sm font-medium", hi ? "text-accent" : "text-fg")}>{display}</span>
    </div>
  );
}

function Observe() {
  return (
    <>
      <p className="text-[0.9375rem] font-semibold">Funnel analysis: rejection rate by lenders selected</p>
      <div className="mt-5 space-y-3">
        <Bar label="1 lender" value={65} display="~65%" max={65} hi />
        <Bar label="2 lenders" value={50} display="~50%" max={65} delay={0.08} />
      </div>
      <p className="mt-4 text-xs text-muted">Approximate figures, across a funnel with ₹57 Cr monthly disbursals.</p>
    </>
  );
}

function Understand() {
  return (
    <>
      <p className="font-mono text-[0.6875rem] tracking-[0.04em] text-accent uppercase">Insight</p>
      <p className="mt-2 text-xl leading-snug font-semibold tracking-[-0.01em]">
        Borrowers who picked a single lender were rejected more often. More lenders meant better odds.
      </p>
      <p className="mt-3 text-sm text-muted">So the opportunity: help people choose better at the moment they choose.</p>
    </>
  );
}

function Build() {
  return (
    <>
      <p className="text-[0.9375rem] font-semibold">What we shipped</p>
      <ul className="mt-4 space-y-3">
        {["An approval-probability indicator for each lender", "“Select All” to choose every eligible lender in one step"].map((t, i) => (
          <motion.li
            key={t}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, delay: i * 0.08 }}
            className="flex items-start gap-3"
          >
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded bg-fg text-bg">
              <Check className="size-3.5" strokeWidth={3} aria-hidden />
            </span>
            <span className="text-[0.9375rem]">{t}</span>
          </motion.li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-muted">Built with PMs and SPMs at Olyv.</p>
    </>
  );
}

function Measure() {
  return (
    <>
      <p className="text-[0.9375rem] font-semibold">Share of borrowers selecting only one lender</p>
      <div className="mt-5 space-y-3">
        <Bar label="Before" value={10} display="~10%" max={10} />
        <Bar label="After" value={7} display="~7%" max={10} hi delay={0.08} />
      </div>
      <p className="mt-4 text-xs text-muted">Approximate figures.</p>
    </>
  );
}
