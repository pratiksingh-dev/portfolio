"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { back } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<string | null>(null);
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

  // Active section tracking (homepage only)
  useEffect(() => {
    if (!onHome) return;
    const main = document.querySelector<HTMLElement>("[data-page='home']");
    if (!main) return;
    const sections = nav
      .map((n) => main.querySelector<HTMLElement>(`#${n.id}`) ?? document.getElementById(n.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [onHome]);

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

  const shownActive = onHome ? active : null;

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        compact || open
          ? "border-border bg-bg/80 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70"
          : "border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          "container-page flex items-center justify-between transition-[height] duration-300 ease-out",
          compact ? "h-14" : "h-[4.5rem]",
        )}
      >
        <Link
          href="/"
          transitionTypes={onHome ? undefined : back}
          className="group font-mono text-[0.8125rem] font-medium tracking-[0.08em] text-fg"
          aria-label={`${site.name}, home`}
        >
          PRATIK SINGH
          <span className="inline-block text-accent transition-transform duration-200 group-hover:translate-x-0.5">.</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const isActive = shownActive === item.id;
            return (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                transitionTypes={onHome ? undefined : back}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-sm transition-colors duration-200",
                  isActive ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-surface ring-1 ring-border"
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
          className="grid size-10 place-items-center rounded-full text-fg transition-colors hover:bg-surface md:hidden"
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
            className="h-[calc(100dvh-3.5rem)] border-t border-border bg-bg md:hidden"
          >
            <nav aria-label="Mobile" className="container-page flex flex-col pt-4">
              {nav.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.2 }}
                >
                  <Link
                    href={`/#${item.id}`}
                    transitionTypes={onHome ? undefined : back}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between border-b border-border py-4 text-2xl font-medium tracking-tight"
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
