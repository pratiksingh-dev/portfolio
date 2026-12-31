import Image from "next/image";
import { MapPin, User } from "lucide-react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { CaseFile } from "./case-file";

/** Verified results only (see projects.ts and journey.ts). */
const proof = [
  { value: "10% → 7%", label: "single-lender selections after shipping" },
  { value: "+45%", label: "average CTR in a 50/50 A/B test" },
  { value: "10+", label: "PRDs, roadmaps and GTM plans" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <div className="container-page grid gap-10 pt-8 pb-14 md:pt-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-16">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-center gap-3">
              {site.photo ? (
                <span className="relative size-11 overflow-hidden rounded-full border-2 border-border-strong">
                  <Image src={site.photo.src} alt={site.photo.alt} fill sizes="44px" className="object-cover" priority />
                </span>
              ) : (
                <span
                  className="grid size-11 place-items-center rounded-full border-2 border-dashed border-muted/60 bg-lavender/60 text-muted"
                  title="Add your photo: set site.photo in src/content/site.ts"
                >
                  <User className="size-5" aria-hidden />
                  <span className="sr-only">Photo placeholder</span>
                </span>
              )}
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[0.9375rem] font-medium text-muted">
                <span className="text-fg">{site.name}</span>
                <span aria-hidden>·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3.5" aria-hidden />
                  {site.location}
                </span>
                <span aria-hidden>·</span>
                <span>{site.focus.join(", ")}</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1
              id="hero-title"
              className="display mt-6 text-[2.9rem] text-balance sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem]"
            >
              I turn insights into products <span className="text-accent">people&nbsp;use.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">{site.hero.intro}</p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/work">View selected work</ButtonLink>
              <ButtonLink href="/contact" variant="secondary" icon="none">
                Get in touch
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-4 border-t border-border pt-6">
              {proof.map((p) => (
                <div key={p.label}>
                  <dt className="sr-only">{p.label}</dt>
                  <dd>
                    <span className="block text-lg font-bold whitespace-nowrap tracking-[-0.02em] sm:text-[1.375rem] md:text-[1.75rem]">{p.value}</span>
                    <span className="mt-1 block text-[0.8125rem] leading-snug text-muted md:text-sm">{p.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-5">
          <CaseFile />
        </Reveal>
      </div>
    </section>
  );
}
