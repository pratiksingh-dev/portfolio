import Image from "next/image";
import { MapPin } from "lucide-react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button-link";
import { Placeholder } from "@/components/ui/placeholder";
import { Reveal } from "@/components/ui/reveal";
import { ProcessLoop } from "./process-loop";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="container-page grid gap-12 pt-14 pb-20 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pt-24 lg:pb-28">
        <div className="lg:col-span-7 xl:col-span-7">
          <Reveal>
            <p className="label flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3" aria-hidden />
                {site.location}
              </span>
              <span className="text-border-strong" aria-hidden>
                /
              </span>
              <span>{site.focus.join(" · ")}</span>
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1
              id="hero-title"
              className="mt-7 text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[4.5rem]"
            >
              I turn insights into products <span className="text-accent">people use.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
              {site.hero.intro}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="#work" icon="down">
                View selected work
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" icon="none">
                Get in touch
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5 lg:pl-4 xl:pl-10">
          <Reveal delay={0.1}>
            {site.photo ? (
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-surface-2 sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src={site.photo.src}
                  alt={site.photo.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <Placeholder
                kind="photo"
                label="Professional photo of Pratik"
                hint="Add /public/images/pratik.jpg and set site.photo in src/content/site.ts"
                className="aspect-[5/4] min-h-0 lg:aspect-[4/3.4]"
              />
            )}
          </Reveal>
          <Reveal delay={0.2}>
            <ProcessLoop />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
