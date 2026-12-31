import type { Metadata } from "next";
import { PageIntro, PageShell } from "@/components/layout/page-shell";
import { BuiltGallery } from "@/components/home/built-gallery";
import { Reveal } from "@/components/ui/reveal";
import { built } from "@/content/built";

export const metadata: Metadata = {
  title: "Experiments",
  description: "Products, internal tools and experiments Pratik Singh has built beyond the job description.",
  alternates: { canonical: "/experiments" },
};

export default function ExperimentsPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Experiments"
        title="Beyond the job description"
        description="Products, internal tools and experiments I've built because something should exist. Status is stated plainly: prototypes are called prototypes."
      />
      <section aria-label="Gallery" className="container-page pb-16 md:pb-24">
        <Reveal>
          <BuiltGallery items={built} />
        </Reveal>
      </section>
    </PageShell>
  );
}
