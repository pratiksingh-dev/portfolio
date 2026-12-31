import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

/** Big display title on the left, a short explanation on the right. */
export function SectionHeading({
  label,
  title,
  description,
  className,
}: {
  label?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal as="header" className={cn("mb-12 grid gap-6 md:mb-16 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-7">
        {label && <p className="mb-4 text-[0.9375rem] font-medium text-muted">{label}</p>}
        <h2 className="display text-[2.75rem] text-balance md:text-6xl lg:text-[4.25rem]">{title}</h2>
      </div>
      {description && (
        <p className="max-w-xl text-lg leading-relaxed text-muted lg:col-span-5 lg:pb-2 lg:text-xl lg:leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
}
