import { ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { CopyEmail } from "@/components/ui/copy-email";
import { Reveal } from "@/components/ui/reveal";
import { BackToTop } from "./back-to-top";

export function SiteFooter() {
  return (
    <footer id="contact" className="mt-32 border-t border-border bg-surface scroll-mt-0">
      <div className="container-page py-20 md:py-28">
        <Reveal>
          <p className="label">
            <span className="text-accent">06</span>
            <span className="mx-2 text-border-strong">/</span>Contact
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-balance md:text-6xl md:leading-[1.02]">
            Have a problem worth exploring? <span className="text-muted">Let&apos;s talk.</span>
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg transition-colors duration-200 hover:bg-accent hover:text-accent-fg"
            >
              Write to me
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
            <CopyEmail email={site.email} />
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-fg transition-colors hover:text-accent"
            >
              LinkedIn
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-6 border-t border-border pt-8 text-sm text-muted md:grid-cols-3 md:items-center">
          <p className="font-mono text-xs">{site.email}</p>
          <p className="inline-flex items-center gap-2 md:justify-center">
            <MapPin className="size-3.5" aria-hidden /> {site.location}
          </p>
          <div className="flex items-center justify-between gap-6 md:justify-end">
            <p>© <Year /> {site.name}</p>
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
