import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Badge({
  children,
  className,
  tone = "neutral",
}: {
  children: ReactNode;
  className?: string;
  tone?: "neutral" | "signal" | "alert" | "amber";
}) {
  const tones: Record<string, string> = {
    neutral: "bg-ink/[0.04] text-ink-muted border-hairline-strong",
    signal: "bg-signal-soft text-signal border-signal/15",
    alert: "bg-alert-soft text-alert border-alert/15",
    amber: "bg-amber-soft text-amber border-amber/15",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-medium tracking-[-0.01em]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-signal-bright" />
      {children}
    </div>
  );
}
