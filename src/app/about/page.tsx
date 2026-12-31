import type { Metadata } from "next";
import { PageIntro, PageShell } from "@/components/layout/page-shell";
import { AboutSection } from "@/components/home/about-section";

export const metadata: Metadata = {
  title: "About",
  description: "About Pratik Singh: Computer Science and Engineering graduate working across fintech, research, entrepreneurship and AI products.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageIntro eyebrow="About" title="Hi, I'm Pratik" />
      <section aria-label="About Pratik" className="container-page pb-16 md:pb-24">
        <AboutSection />
      </section>
    </PageShell>
  );
}
