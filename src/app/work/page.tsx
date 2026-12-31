import type { Metadata } from "next";
import { PageIntro, PageShell } from "@/components/layout/page-shell";
import { ProjectCards } from "@/components/work/project-cards";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected work by Pratik Singh: research, experiments and products across fintech and independent builds.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Selected work"
        title="Problems I've worked on"
        description="Research that turned into shipped changes, experiments, and products I've built. Each card opens a full case study. Phone screens are simplified illustrations, not screenshots of Olyv's app."
      />
      <section aria-label="Projects" className="container-page pb-16 md:pb-24">
        <ProjectCards projects={projects} />
      </section>
    </PageShell>
  );
}
