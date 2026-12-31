import type { Metadata } from "next";
import { PageIntro, PageShell } from "@/components/layout/page-shell";
import { JourneyTimeline } from "@/components/home/journey-timeline";
import { Reveal } from "@/components/ui/reveal";
import { journey } from "@/content/journey";

export const metadata: Metadata = {
  title: "Journey",
  description: "Pratik Singh's path from HelpStartup to product and user research at Olyv, and independent products.",
  alternates: { canonical: "/journey" },
};

export default function JourneyPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Journey"
        title="From a student community to shipped product"
        description="Four chapters. Open any of them to see what I was doing, what I built, what I learned and what came out of it."
      />
      <section aria-label="Timeline" className="container-page pb-16 md:pb-24">
        <Reveal>
          <JourneyTimeline chapters={journey} />
        </Reveal>
      </section>
    </PageShell>
  );
}
