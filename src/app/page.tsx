import { ViewTransition } from "react";
import { Hero } from "@/components/home/hero";
import { JourneyTimeline } from "@/components/home/journey-timeline";
import { BuiltGallery } from "@/components/home/built-gallery";
import { PrinciplesList } from "@/components/home/principles-list";
import { AboutSection } from "@/components/home/about-section";
import { ProjectRows } from "@/components/work/project-rows";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/content/projects";
import { journey } from "@/content/journey";
import { built } from "@/content/built";
import { principles } from "@/content/principles";

export default function HomePage() {
  return (
    <ViewTransition
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      <main id="main" data-page="home" tabIndex={-1} className="outline-none">
        <Hero />

        <section id="work" aria-labelledby="work-title" className="container-page scroll-mt-14 py-16 md:py-24">
          <SectionHeading
            index="01"
            label="Selected work"
            title={<span id="work-title">Problems I&apos;ve worked on, and what changed.</span>}
            description="Research, experiments and products, from fintech to my own builds. Each one opens into a full case study."
          />
          <ProjectRows projects={projects} />
        </section>

        <section id="journey" aria-labelledby="journey-title" className="container-page scroll-mt-14 py-16 md:py-24">
          <SectionHeading
            index="02"
            label="Journey"
            title={<span id="journey-title">From a student community to shipped product.</span>}
            description="Four chapters. Open any of them to see what I was doing, what I built and what came out of it."
          />
          <Reveal>
            <JourneyTimeline chapters={journey} />
          </Reveal>
        </section>

        <section id="experiments" aria-labelledby="experiments-title" className="container-page scroll-mt-14 py-16 md:py-24">
          <SectionHeading
            index="03"
            label="Experiments"
            title={<span id="experiments-title">Beyond the job description.</span>}
            description="Products, internal tools and experiments I've built because something should exist. Status is stated plainly: prototypes are called prototypes."
          />
          <Reveal>
            <BuiltGallery items={built} />
          </Reveal>
        </section>

        <section id="thinking" aria-labelledby="thinking-title" className="container-page scroll-mt-14 py-16 md:py-24">
          <SectionHeading
            index="04"
            label="How I think"
            title={<span id="thinking-title">A few things I hold to, and where they showed up.</span>}
          />
          <Reveal>
            <PrinciplesList principles={principles} />
          </Reveal>
        </section>

        <section id="about" aria-labelledby="about-title" className="container-page scroll-mt-14 py-16 md:py-24">
          <SectionHeading index="05" label="About" title={<span id="about-title">Hi, I&apos;m Pratik.</span>} />
          <AboutSection />
        </section>
      </main>
    </ViewTransition>
  );
}
