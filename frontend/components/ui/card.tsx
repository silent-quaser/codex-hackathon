import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("glass rounded-lg p-5", className)} {...props} />;
}

export function SectionTitle({ title, eyebrow }: { title: string; eyebrow?: string }) {
  return (
    <div className="mb-5">
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mint">{eyebrow}</p> : null}
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
    </div>
  );
}
