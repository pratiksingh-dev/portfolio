import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  icon?: "right" | "up-right" | "down" | "none";
  className?: string;
};

export const buttonClasses = (variant: "primary" | "secondary" = "primary", className?: string) =>
  cn(
    "group inline-flex h-14 items-center gap-2.5 rounded-lg px-6 text-[1.0625rem] font-semibold transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98]",
    variant === "primary"
      ? "bg-fg text-bg hover:bg-accent hover:text-accent-fg"
      : "border-2 border-border-strong bg-surface text-fg hover:bg-surface-2",
    className,
  );

/** Primary (filled ink) and secondary (thick outline) calls to action. */
export function ButtonLink({ href, children, variant = "primary", external, icon = "right", className }: Props) {
  const Icon = icon === "up-right" ? ArrowUpRight : ArrowRight;
  const classes = buttonClasses(variant, className);
  const arrow =
    icon === "none" ? null : (
      <Icon
        className={cn(
          "size-[1.125rem] transition-transform duration-200 ease-out",
          icon === "down"
            ? "rotate-90 group-hover:translate-y-0.5"
            : icon === "up-right"
              ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              : "group-hover:translate-x-1",
        )}
        aria-hidden
      />
    );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {arrow}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
      {arrow}
    </Link>
  );
}
