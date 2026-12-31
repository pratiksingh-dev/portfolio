import type { Metadata } from "next";
import { PageIntro, PageShell } from "@/components/layout/page-shell";
import { PrinciplesList } from "@/components/home/principles-list";
import { Reveal } from "@/components/ui/reveal";
import { principles } from "@/content/principles";

export const metadata: Metadata = {
  title: "How I think",
  description: "The product principles Pratik Singh works by, each with a real example from his work.",
  alternates: { canonical: "/thinking" },
};

export default function ThinkingPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="How I think"
        title="Six ideas I keep coming back to"
        description="Each one comes with the place it showed up in my work. Use the tabs or your arrow keys."
      />
      <section aria-label="Principles" className="container-page pb-16 md:pb-24">
        <Reveal>
          <PrinciplesList principles={principles} />
        </Reveal>
      </section>
    </PageShell>
  );
}
