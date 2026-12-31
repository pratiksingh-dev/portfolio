"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { fade } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Compact bar once the page has scrolled
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the route changes or the page is hidden
  useLayoutEffect(() => () => setOpen(false), [pathname]);

  // Mobile menu: Escape closes it, focus moves into it, page stops scrolling
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        compact || open
          ? "border-border bg-bg/85 backdrop-blur-md"
          : "border-border bg-bg",
      )}
    >
      <div
        className={cn(
          "container-page flex items-center justify-between transition-[height] duration-300 ease-out",
          compact ? "h-16" : "h-[4.5rem]",
        )}
      >
        <Link
          href="/"
          transitionTypes={fade}
          className="group display text-xl tracking-[-0.02em] text-fg md:text-[1.375rem]"
          aria-label={`${site.name}, home`}
        >
          Pratik Singh
          <span className="inline-block text-accent transition-transform duration-200 group-hover:translate-x-0.5">.</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex xl:gap-2">
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                transitionTypes={fade}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-2.5 py-2 text-[1.0625rem] transition-colors duration-200",
                  active ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-2.5 -bottom-0.5 h-[3px] rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 480, damping: 40 }}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
          <span className="mx-2 h-5 w-px bg-border" aria-hidden />
          <ThemeToggle />
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="grid size-11 place-items-center rounded-lg border-2 border-border-strong text-fg transition-colors hover:bg-surface lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-[calc(100dvh-4rem)] border-t border-border bg-bg lg:hidden"
          >
            <nav aria-label="Mobile" className="container-page flex flex-col pt-4">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.2 }}
                >
                  <Link
                    href={item.href}
                    transitionTypes={fade}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="display flex items-baseline justify-between border-b border-border py-4 text-3xl aria-[current=page]:text-accent"
                  >
                    {item.label}
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8 flex items-center justify-between">
                <span className="label">Theme</span>
                <ThemeToggle />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
