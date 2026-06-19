import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionCard({
  title, action, children, className,
}: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-border/70 bg-card p-5 shadow-soft sm:p-6", className)}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between">
          {title && <h3 className="text-[15px] font-semibold tracking-tight text-foreground">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function Pill({
  children, tone = "teal",
}: { children: ReactNode; tone?: "teal" | "green" | "yellow" | "red" | "muted" }) {
  const map = {
    teal: "bg-teal/10 text-teal",
    green: "bg-green/15 text-green",
    yellow: "bg-yellow/20 text-[#8a6a17]",
    red: "bg-red/10 text-red",
    muted: "bg-muted text-muted-foreground",
  } as const;
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-semibold", map[tone])}>
      {children}
    </span>
  );
}
