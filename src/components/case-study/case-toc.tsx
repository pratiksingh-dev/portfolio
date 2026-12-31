"use client";

import { motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type TocItem = { id: string; label: string; number: string };

/**
 * Sticky contents list with scroll-spy (desktop).
 *
 * Several case studies can stay mounted (hidden) at once, so section lookups
 * are scoped to this page's own article element rather than the whole document.
 */
export function CaseToc({ items, articleId }: { items: TocItem[]; articleId: string }) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id);
  const navRef = useRef<HTMLElement>(null);
  const pill = useId();

  useEffect(() => {
    const article = document.querySelector<HTMLElement>(`[data-article="${articleId}"]`);
    if (!article) return;
    const sections = items
      .map((i) => article.querySelector<HTMLElement>(`[data-section="${i.id}"]`))
      .filter((s): s is HTMLElement => !!s);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActive((visible[0].target as HTMLElement).dataset.section);
        }
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items, articleId]);

  function go(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    const article = document.querySelector<HTMLElement>(`[data-article="${articleId}"]`);
    const target = article?.querySelector<HTMLElement>(`[data-section="${id}"]`);
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
    setActive(id);
    target.focus({ preventScroll: true });
  }

  return (
    <nav ref={navRef} aria-label="Case study contents" className="sticky top-24">
      <p className="label mb-3 text-[0.6875rem]">Contents</p>
      <ol className="space-y-0.5 border-l border-border">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id} className="relative">
              {isActive && (
                <motion.span
                  layoutId={`toc-${pill}`}
                  className="absolute top-0 bottom-0 -left-px w-px bg-accent"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
              <a
                href={`#${item.id}`}
                onClick={(e) => go(e, item.id)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex gap-3 py-1.5 pl-4 text-[0.8125rem] transition-colors duration-200",
                  isActive ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                <span className={cn("font-mono text-[0.6875rem] tabular-nums", isActive ? "text-accent" : "text-muted/70")}>
                  {item.number}
                </span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
