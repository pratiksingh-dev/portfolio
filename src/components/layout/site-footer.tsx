import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { nav, site } from "@/content/site";
import { buttonClasses } from "@/components/ui/button-link";
import { fade } from "@/lib/motion";
import { BackToTop } from "./back-to-top";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="container-page py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="display text-[2.25rem] text-balance md:text-5xl">
              Have a problem worth exploring? <span className="text-accent">Let&apos;s talk.</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" transitionTypes={fade} className={buttonClasses("primary")}>
                Get in touch
                <ArrowRight className="size-[1.125rem] transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </Link>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary")}>
                LinkedIn
                <ArrowUpRight className="size-[1.125rem] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
            </div>
          </div>
          <nav aria-label="Footer" className="lg:col-span-5 lg:justify-self-end">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-[1.0625rem]">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} transitionTypes={fade} className="text-muted transition-colors hover:text-fg">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 grid gap-5 border-t border-border pt-8 text-[0.9375rem] text-muted md:grid-cols-3 md:items-center">
          <a href={`mailto:${site.email}`} className="hover:text-fg">
            {site.email}
          </a>
          <p className="inline-flex items-center gap-2 md:justify-center">
            <MapPin className="size-4" aria-hidden /> {site.location}
          </p>
          <div className="flex items-center justify-between gap-6 md:justify-end">
            <p>
              © <Year /> {site.name}
            </p>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Year is fixed at build time and refreshed on every deploy. */
async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
