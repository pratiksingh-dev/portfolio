import type { Metadata } from "next";
import { ArrowUpRight, Briefcase, Code, Mail, MapPin } from "lucide-react";
import { PageIntro, PageShell } from "@/components/layout/page-shell";
import { CopyEmail } from "@/components/ui/copy-email";
import { Reveal } from "@/components/ui/reveal";
import { buttonClasses } from "@/components/ui/button-link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Pratik Singh by email or LinkedIn.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Briefcase, label: "LinkedIn", value: "pratik-singh", href: site.linkedin },
  { icon: Code, label: "GitHub", value: "pratiksingh-dev", href: site.github },
];

export default function ContactPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Contact"
        title="Have a problem worth exploring? Let's talk."
        description="Product problems, research questions, early ideas that need shaping. Email is the quickest way to reach me."
      />
      <section aria-label="Ways to reach me" className="container-page grid gap-5 pb-16 md:pb-24 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="flex h-full flex-col rounded-2xl bg-lavender p-7 text-on-pastel md:p-12">
            <p className="text-[0.9375rem] font-medium text-on-pastel-muted">Write to me</p>
            <p className="display mt-4 text-[1.5rem] break-all sm:text-[2rem] xl:text-[2.5rem]">{site.email}</p>
            <div className="mt-10 flex flex-wrap gap-3 lg:mt-auto lg:pt-12">
              <a href={`mailto:${site.email}`} className={buttonClasses("primary")}>
                Send an email
                <ArrowUpRight className="size-[1.125rem] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
              <CopyEmail email={site.email} />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-5">
          <ul className="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-border-strong bg-surface">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="border-b border-border last:border-b-0">
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 p-6 transition-colors hover:bg-surface-2"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="block truncate text-lg font-semibold">{value}</span>
                  </span>
                  <ArrowUpRight className="size-5 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden />
                </a>
              </li>
            ))}
            <li className="mt-auto flex items-center gap-4 bg-surface-2 p-6">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-surface text-muted">
                <MapPin className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block text-sm text-muted">Based in</span>
                <span className="block text-lg font-semibold">{site.location}</span>
              </span>
            </li>
          </ul>
        </Reveal>
      </section>
    </PageShell>
  );
}
