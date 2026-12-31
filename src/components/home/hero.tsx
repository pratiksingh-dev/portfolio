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
        <div className="lg:col-span-7 xl:col-span-8">
          <Reveal>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem] font-medium text-muted">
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
              className="display mt-7 text-[3.1rem] leading-[0.96] text-balance sm:text-7xl lg:text-[5.4rem] xl:text-[6rem]"
            >
              I turn insights into products <span className="text-accent">people&nbsp;use.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-[1.375rem] md:leading-relaxed">
              {site.hero.intro}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-11 flex flex-wrap gap-3">
              <ButtonLink href="#work" icon="down">
                View selected work
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" icon="none">
                Get in touch
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5 xl:col-span-4">
          <Reveal delay={0.1}>
            {site.photo ? (
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-border-strong bg-sky sm:aspect-[5/4] lg:aspect-[4/5]">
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
                className="aspect-[5/4] min-h-0 rounded-2xl border-2 bg-sky/50 lg:aspect-[4/3.6]"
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
