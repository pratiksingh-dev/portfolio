import { Bell, Check, Database, FileText, ImageIcon, MessageSquare, Search, Sparkles } from "lucide-react";
import type { ConceptId } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Illustrated concept screens. They explain each idea visually and are NOT
 * screenshots of a real product: names are generic (Lender A, Brand B) and
 * anything that would be a real finding is drawn as grey skeleton lines.
 * Replace with real screenshots via `preview: { kind: "image", ... }`.
 */
export function Concept({ id, className }: { id: ConceptId; className?: string }) {
  switch (id) {
    case "lender":
      return <LenderConcept className={className} />;
    case "emi":
      return <EmiConcept className={className} />;
    case "ai-hub":
      return <AiHubConcept className={className} />;
    case "competitor":
      return <CompetitorConcept className={className} />;
    case "fypi":
      return <FypiConcept className={className} />;
  }
}

/* ---------- frames ---------- */

export function Phone({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "w-[17.5rem] shrink-0 rounded-[2.6rem] border-[0.7rem] border-[#13202a] bg-surface text-fg shadow-lift sm:w-[18.75rem] dark:border-[#30424d]",
        className,
      )}
      aria-hidden
    >
      <div className="flex items-center justify-between px-6 pt-4 pb-1 font-mono text-[0.75rem] font-semibold">
        <span>9:41</span>
        <span className="h-3 w-6 rounded-[3px] border-2 border-current p-px">
          <span className="block h-full w-3/5 rounded-[1px] bg-current" />
        </span>
      </div>
      <div className="px-5 pt-3 pb-6">{children}</div>
    </div>
  );
}

function Browser({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "w-[26rem] max-w-full shrink-0 overflow-hidden rounded-xl border-[0.35rem] border-[#13202a] bg-surface text-fg shadow-lift dark:border-[#30424d]",
        className,
      )}
      aria-hidden
    >
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
        <span className="size-2 rounded-full bg-border" />
        <span className="size-2 rounded-full bg-border" />
        <span className="size-2 rounded-full bg-border" />
        <span className="ml-2 h-4 flex-1 rounded bg-surface-2" />
      </div>
      {children}
    </div>
  );
}

const Skel = ({ w = "100%", className }: { w?: string; className?: string }) => (
  <span className={cn("block h-2 rounded-full bg-surface-2", className)} style={{ width: w }} />
);

/* ---------- screens ---------- */

function LenderConcept({ className }: { className?: string }) {
  const lenders = [
    { name: "Lender A", chance: "High chance", tone: "bg-ok-bg text-ok-fg", dots: 3 },
    { name: "Lender B", chance: "Good chance", tone: "bg-accent-soft text-accent", dots: 2 },
    { name: "Lender C", chance: "Fair chance", tone: "bg-warn-bg text-warn-fg", dots: 1 },
  ];
  return (
    <Phone className={className}>
      <p className="text-[1.3rem] leading-tight font-bold tracking-[-0.02em]">Choose lenders</p>
      <p className="mt-1 text-[0.8125rem] text-muted">Applying to more than one improves your chances.</p>

      <div className="mt-4 flex items-center justify-between rounded-lg bg-surface-2 px-3 py-2.5">
        <span className="text-[0.875rem] font-semibold">Select all eligible</span>
        <span className="grid size-5 place-items-center rounded bg-fg text-bg">
          <Check className="size-3.5" strokeWidth={3} />
        </span>
      </div>

      <ul className="mt-2 divide-y divide-border">
        {lenders.map((l) => (
          <li key={l.name} className="flex items-center gap-3 py-3">
            <span className="grid size-5 shrink-0 place-items-center rounded bg-fg text-bg">
              <Check className="size-3.5" strokeWidth={3} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.9375rem] font-semibold">{l.name}</span>
              <span className="mt-1 flex gap-1">
                {[0, 1, 2].map((d) => (
                  <span key={d} className={cn("h-1 w-5 rounded-full", d < l.dots ? "bg-accent" : "bg-border")} />
                ))}
              </span>
            </span>
            <span className={cn("rounded-md px-2 py-1 text-[0.6875rem] font-semibold", l.tone)}>{l.chance}</span>
          </li>
        ))}
      </ul>

      <div className="mt-3 rounded-lg bg-fg py-3 text-center text-[0.9375rem] font-semibold text-bg">Apply to 3 lenders</div>
    </Phone>
  );
}

function EmiConcept({ className }: { className?: string }) {
  return (
    <Phone className={className}>
      <div className="flex items-center justify-between">
        <p className="text-[1.3rem] font-bold tracking-[-0.02em]">Reminders</p>
        <Bell className="size-5" />
      </div>

      <p className="mt-4 text-[0.6875rem] font-semibold tracking-wide text-muted uppercase">Control</p>
      <div className="mt-1.5 rounded-2xl rounded-tl-sm bg-surface-2 px-3.5 py-3 text-[0.8125rem] leading-snug text-muted">
        Your EMI is due. Please pay on time to avoid charges.
      </div>

      <p className="mt-4 flex items-center justify-between text-[0.6875rem] font-semibold tracking-wide text-accent uppercase">
        Variant
        <span className="rounded bg-accent-soft px-1.5 py-0.5 normal-case">Your language · 1 of 6</span>
      </p>
      <div className="mt-1.5 rounded-2xl rounded-tl-sm border-2 border-accent bg-surface px-3.5 py-3">
        <p className="text-[0.875rem] leading-snug font-medium">
          Your ₹3,250 EMI is due on 8 Oct. Pay in one tap and stay on track.
        </p>
        <div className="mt-3 rounded-lg bg-fg py-2.5 text-center text-[0.875rem] font-semibold text-bg">Pay ₹3,250</div>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-lg bg-butter/60 px-3 py-2.5 text-[0.75rem] font-medium text-on-pastel">
        <Sparkles className="size-4 shrink-0" />
        Tone and timing set by risk segment
      </div>
    </Phone>
  );
}

function AiHubConcept({ className }: { className?: string }) {
  return (
    <Browser className={className}>
      <div className="grid grid-cols-[7.5rem_1fr]">
        <div className="border-r border-border bg-surface-2/60 p-3">
          <p className="text-[0.6875rem] font-semibold tracking-wide text-muted uppercase">Sources</p>
          {[
            { icon: MessageSquare, label: "Research" },
            { icon: Database, label: "Feedback" },
            { icon: FileText, label: "Confluence" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="mt-2 flex items-center gap-1.5 rounded-md bg-surface px-2 py-1.5 text-[0.75rem] font-medium">
              <Icon className="size-3.5 text-accent" />
              {label}
            </div>
          ))}
          <p className="mt-4 text-[0.6875rem] font-semibold tracking-wide text-muted uppercase">Release feed</p>
          <div className="mt-2 space-y-1.5">
            <Skel w="90%" />
            <Skel w="70%" />
            <Skel w="80%" />
          </div>
        </div>
        <div className="flex flex-col gap-3 p-4">
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-fg px-3 py-2 text-[0.8125rem] font-medium text-bg">
            What are users saying about repayments?
          </div>
          <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-surface-2 p-3">
            <div className="space-y-2">
              <Skel w="95%" className="bg-border" />
              <Skel w="88%" className="bg-border" />
              <Skel w="60%" className="bg-border" />
            </div>
            <div className="mt-3 flex flex-wrap gap-1">
              {["Interviews", "Feedback", "Confluence"].map((s) => (
                <span key={s} className="rounded bg-surface px-1.5 py-0.5 text-[0.625rem] font-semibold text-accent">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-auto flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-[0.75rem] text-muted">
            <Search className="size-3.5" /> Ask anything about our users
          </div>
        </div>
      </div>
    </Browser>
  );
}

function CompetitorConcept({ className }: { className?: string }) {
  return (
    <Phone className={className}>
      <p className="text-[0.75rem] font-semibold text-muted">From Meta Ad Library</p>
      <p className="text-[1.3rem] font-bold tracking-[-0.02em]">Competitor ads</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {["Brand A", "Brand B", "Brand C", "Brand D"].map((b, i) => (
          <div key={b} className="rounded-lg border border-border p-2">
            <div className={cn("grid aspect-[4/3] place-items-center rounded", ["bg-sky", "bg-butter", "bg-mint", "bg-peach"][i])}>
              <ImageIcon className="size-4 text-on-pastel/60" />
            </div>
            <p className="mt-1.5 text-[0.75rem] font-semibold">{b}</p>
            <Skel w="70%" className="mt-1" />
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-lg bg-fg p-3 text-bg">
        <p className="flex items-center gap-1.5 text-[0.75rem] font-semibold">
          <Sparkles className="size-3.5" /> Insight for you
        </p>
        <span className="mt-2 block h-2 w-[90%] rounded-full bg-bg/25" />
        <span className="mt-1.5 block h-2 w-[65%] rounded-full bg-bg/25" />
      </div>
    </Phone>
  );
}

function FypiConcept({ className }: { className?: string }) {
  return (
    <Phone className={className}>
      <p className="text-[1.3rem] font-bold tracking-[-0.02em]">FYPI</p>
      <div className="mt-4 grid aspect-[3/4] place-items-center rounded-xl border-2 border-dashed border-border px-6 text-center">
        <span>
          <ImageIcon className="mx-auto size-6 text-muted" />
          <span className="mt-2 block text-[0.6875rem] font-semibold tracking-wide text-muted uppercase">Placeholder</span>
          <span className="mt-1 block text-[0.8125rem] text-muted">Add a FYPI screenshot</span>
        </span>
      </div>
    </Phone>
  );
}
