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

/** Primary and secondary call-to-action links with an arrow that nudges on hover. */
export function ButtonLink({ href, children, variant = "primary", external, icon = "right", className }: Props) {
  const Icon = icon === "up-right" ? ArrowUpRight : ArrowRight;
  const classes = cn(
    "group inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,color,border-color,box-shadow,transform] duration-200 active:scale-[0.98]",
    variant === "primary"
      ? "bg-fg text-bg hover:bg-accent hover:text-accent-fg"
      : "border border-border-strong bg-surface text-fg shadow-soft hover:border-fg",
    className,
  );
  const arrow =
    icon === "none" ? null : (
      <Icon
        className={cn(
          "size-4 transition-transform duration-200 ease-out",
          icon === "down" ? "rotate-90 group-hover:translate-y-0.5" : icon === "up-right" ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5" : "group-hover:translate-x-0.5",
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
