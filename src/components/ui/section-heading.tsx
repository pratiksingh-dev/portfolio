import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  label,
  title,
  description,
  className,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal as="header" className={cn("mb-10 grid gap-6 md:mb-14 md:grid-cols-12", className)}>
      <p className="label md:col-span-3 md:pt-3">
        <span className="text-accent">{index}</span>
        <span className="mx-2 text-border-strong">/</span>
        {label}
      </p>
      <div className="md:col-span-9">
        <h2 className="max-w-3xl text-3xl font-semibold tracking-[-0.03em] text-balance md:text-5xl md:leading-[1.05]">
          {title}
        </h2>
        {description && <p className="mt-4 max-w-2xl text-base text-muted md:text-lg">{description}</p>}
      </div>
    </Reveal>
  );
}
