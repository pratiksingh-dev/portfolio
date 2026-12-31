"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.querySelector<HTMLElement>("main")?.focus({ preventScroll: true });
      }}
      className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
    >
      Back to top
      <span className="grid size-8 place-items-center rounded-full border border-border transition-[transform,border-color] duration-200 group-hover:-translate-y-0.5 group-hover:border-fg">
        <ArrowUp className="size-3.5" aria-hidden />
      </span>
    </button>
  );
}
