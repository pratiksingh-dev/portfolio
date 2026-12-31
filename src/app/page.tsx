import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/home/hero";
import { PageShell } from "@/components/layout/page-shell";
import { ProjectCards } from "@/components/work/project-cards";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/content/projects";
import { fade } from "@/lib/motion";
import { cn } from "@/lib/utils";

const explore = [
  { href: "/journey", title: "Journey", body: "From a student community to shipped product, in four chapters.", tone: "bg-sage" },
  { href: "/experiments", title: "Experiments", body: "Products, tools and experiments beyond the job description.", tone: "bg-apricot" },
  { href: "/thinking", title: "How I think", body: "Six ideas I keep coming back to, with where they showed up.", tone: "bg-powder" },
  { href: "/about", title: "About", body: "Background, education, toolkit and how to reach me.", tone: "bg-rose" },
];

export default function HomePage() {
  return (
    <PageShell>
      <Hero />

      <section aria-labelledby="featured-title" className="container-page py-16 md:py-24">
        <SectionHeading
          label="Featured work"
          title={<span id="featured-title">Research that changed what got built</span>}
          description="Three projects to start with. The phone screens are illustrations I drew to explain each idea, not screenshots of Olyv's app."
        />
        <ProjectCards projects={projects.slice(0, 3)} />
        <Reveal className="mt-10 flex justify-center">
          <ButtonLink href="/work" variant="secondary">
            See all {projects.length} projects
          </ButtonLink>
        </Reveal>
      </section>

      <section aria-labelledby="explore-title" className="container-page py-16 md:py-24">
        <SectionHeading label="Explore" title={<span id="explore-title">More about how I work</span>} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {explore.map((e, i) => (
            <Reveal as="li" key={e.href} delay={i * 0.05}>
              <Link
                href={e.href}
                transitionTypes={fade}
                className={cn(
                  "group flex h-full min-h-56 flex-col rounded-2xl p-7 text-on-pastel transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift",
                  e.tone,
                )}
              >
                <span className="display text-[1.875rem]">{e.title}</span>
                <span className="mt-3 text-[1.0625rem] leading-relaxed text-on-pastel-muted">{e.body}</span>
                <span className="mt-auto inline-flex items-center gap-2 pt-8 font-semibold">
                  Open
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
