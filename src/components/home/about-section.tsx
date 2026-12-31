import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { about } from "@/content/about";
import { recognition } from "@/content/journey";
import { site } from "@/content/site";
import { Placeholder } from "@/components/ui/placeholder";
import { Reveal } from "@/components/ui/reveal";

export function AboutSection() {
  const photo = site.aboutPhoto ?? site.photo;
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <Reveal className="lg:col-span-4">
        {photo ? (
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border-2 border-border-strong bg-surface-2">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 380px, 100vw" className="object-cover" />
          </div>
        ) : (
          <Placeholder
            kind="photo"
            label="A casual photo of Pratik"
            hint="Set site.aboutPhoto in src/content/site.ts"
            className="aspect-[4/5] rounded-2xl bg-sage/50"
          />
        )}
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 hover:text-accent">
            LinkedIn <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 hover:text-accent">
            GitHub <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
          <a href={`mailto:${site.email}`} className="hover:text-accent">
            {site.email}
          </a>
        </div>
      </Reveal>

      <div className="lg:col-span-8">
        <Reveal>
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed md:text-xl md:leading-relaxed">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "text-fg" : "text-muted"}>
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <dl className="mt-12 grid gap-x-8 gap-y-8 border-t border-border pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold text-accent">Education</dt>
              <dd className="mt-2.5">
                <span className="block font-medium">{about.education.degree}</span>
                <span className="block text-muted">
                  {about.education.school} · {about.education.period}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-accent">Experience across</dt>
              <dd className="mt-2.5 flex flex-wrap gap-1.5">
                {about.areas.map((a) => (
                  <span key={a} className="rounded-md bg-surface-2 px-2.5 py-1 text-sm font-medium">
                    {a}
                  </span>
                ))}
              </dd>
            </div>
            {about.toolkit.map((t) => (
              <div key={t.group}>
                <dt className="text-sm font-semibold text-accent">{t.group}</dt>
                <dd className="mt-2.5 text-[0.9375rem] text-muted">{t.items.join(" · ")}</dd>
              </div>
            ))}
            <div>
              <dt className="text-sm font-semibold text-accent">Recognition</dt>
              <dd className="mt-2.5">
                <ul className="space-y-1.5 text-[0.9375rem] text-muted">
                  {recognition.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-accent">Certificates</dt>
              <dd className="mt-2.5">
                <ul className="space-y-1.5 text-[0.9375rem] text-muted">
                  {about.certificates.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </div>
  );
}
