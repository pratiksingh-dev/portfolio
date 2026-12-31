import { ViewTransition } from "react";

/**
 * Wraps every page: animates page changes (fade between top-level pages,
 * slide for case-study navigation) and provides the <main> landmark.
 */
export function PageShell({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", "nav-fade": "nav-fade", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", "nav-fade": "nav-fade", default: "none" }}
      default="none"
    >
      <main id="main" tabIndex={-1} className={className ?? "outline-none"}>
        {children}
      </main>
    </ViewTransition>
  );
}

/** Title block at the top of each top-level page. */
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}) {
  return (
    <header className="container-page grid gap-6 pt-14 pb-12 md:pt-20 md:pb-16 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <p className="mb-5 font-mono text-[0.8125rem] tracking-[0.04em] text-accent uppercase">{eyebrow}</p>
        <h1 className="display text-[3rem] text-balance md:text-7xl lg:text-[5rem]">{title}</h1>
      </div>
      {description && (
        <p className="max-w-xl text-lg leading-relaxed text-muted lg:col-span-5 lg:pb-3 lg:text-xl lg:leading-relaxed">
          {description}
        </p>
      )}
    </header>
  );
}
