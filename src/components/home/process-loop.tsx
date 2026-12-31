"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { process } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Observe → Understand → Build → Measure.
 * Steps light up once when the visual scrolls into view; after that, hover or
 * focus a step to read what it means. No looping animation.
 */
export function ProcessLoop({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [active, setActive] = useState(0);
  const [lit, setLit] = useState(-1);

  // One pass through the steps on first view, then stop.
  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const t = window.setTimeout(() => setLit(process.length - 1), 0);
      return () => clearTimeout(t);
    }
    const timers = process.map((_, i) =>
      window.setTimeout(() => {
        setLit(i);
        setActive(i);
      }, 250 + i * 260),
    );
    const end = window.setTimeout(() => setActive(0), 250 + process.length * 260 + 500);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(end);
    };
  }, [inView]);

  return (
    <div ref={ref} className={cn("rounded-2xl border-2 border-border-strong bg-surface p-4 sm:p-5", className)}>
      <div className="flex items-center justify-between">
        <p className="text-[0.9375rem] font-semibold">How I work</p>
        <p className="font-mono text-[0.6875rem] text-muted" aria-hidden>
          0{active + 1} / 0{process.length}
        </p>
      </div>

      <ol className="mt-4 grid grid-cols-4 gap-1.5" aria-label="How I work">
        {process.map((step, i) => {
          const isActive = active === i;
          const isLit = lit >= i;
          return (
            <li key={step.label} className="min-w-0">
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                className={cn(
                  "group relative flex w-full flex-col items-start gap-2 rounded-lg px-1.5 py-2.5 text-left transition-colors duration-200",
                  isActive ? "bg-fg text-bg" : "hover:bg-surface-2",
                )}
              >
                <span className={cn("relative flex h-[3px] w-full overflow-hidden rounded-full", isActive ? "bg-bg/25" : "bg-border")}>
                  <motion.span
                    className={cn("absolute inset-0 origin-left", isActive ? "bg-bg" : "bg-accent")}
                    initial={false}
                    animate={{ scaleX: isLit ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                </span>
                <span className={cn("font-mono text-[0.625rem]", isActive ? "text-bg/70" : "text-muted")}>0{i + 1}</span>
                <span
                  className={cn(
                    "w-full font-mono text-[0.625rem] font-medium tracking-[0.02em] uppercase transition-colors duration-200 sm:text-[0.6875rem]",
                    isActive ? "text-bg" : "text-fg",
                  )}
                >
                  {step.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative mt-3 min-h-12 border-t border-border pt-3" aria-live="polite">
        <motion.p
          key={active}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="text-[0.9375rem] text-muted"
        >
          {process[active].detail}
        </motion.p>
      </div>
    </div>
  );
}
