import { ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { CopyEmail } from "@/components/ui/copy-email";
import { Reveal } from "@/components/ui/reveal";
import { buttonClasses } from "@/components/ui/button-link";
import { BackToTop } from "./back-to-top";

export function SiteFooter() {
  return (
    <footer id="contact" className="container-page mt-16 scroll-mt-20 pb-10">
      <Reveal>
        <div className="rounded-2xl bg-sky px-7 py-14 text-on-pastel md:px-14 md:py-20">
          <p className="text-[0.9375rem] font-medium text-on-pastel-muted">Contact</p>
          <h2 className="display mt-5 max-w-4xl text-[2.75rem] text-balance md:text-7xl">
            Have a problem worth exploring? Let&apos;s talk.
          </h2>
          <div className="mt-11 flex flex-wrap items-center gap-3">
            <a href={`mailto:${site.email}`} className={buttonClasses("primary")}>
              Write to me
              <ArrowUpRight className="size-[1.125rem] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
            <CopyEmail email={site.email} />
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary")}>
              LinkedIn
              <ArrowUpRight className="size-[1.125rem] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          </div>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-5 text-[0.9375rem] text-muted md:grid-cols-3 md:items-center">
        <p>{site.email}</p>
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
    </footer>
  );
}

/** Year is fixed at build time and refreshed on every deploy. */
async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
