import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-mint text-slate-950 hover:bg-teal-200",
        variant === "secondary" && "border border-border bg-white/8 text-ink hover:bg-white/12",
        variant === "ghost" && "text-muted hover:bg-white/8 hover:text-ink",
        className
      )}
      {...props}
    />
  );
}
