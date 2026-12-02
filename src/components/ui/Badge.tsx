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
    neutral: "bg-white/[0.03] text-ink-muted border-hairline-strong",
    signal: "bg-signal-soft text-signal border-signal/20",
    alert: "bg-alert-soft text-alert border-alert/20",
    amber: "bg-amber-soft text-amber border-amber/20",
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

/** Small uppercase mono label with an accent tick — used above section titles. */
export function Eyebrow({
  children,
  className,
  index,
}: {
  children: ReactNode;
  className?: string;
  index?: string;
}) {
  return (
    <div className={cn("text-label flex items-center gap-3 text-ink-faint", className)}>
      {index ? (
        <span className="text-signal">{index}</span>
      ) : (
        <span className="h-px w-5 bg-signal" aria-hidden />
      )}
      <span>{children}</span>
    </div>
  );
}

/** Mono tech tag */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-hairline-strong bg-white/[0.02] px-2.5 py-1 font-mono text-[12px] text-ink-muted transition-colors duration-300",
        className
      )}
    >
      {children}
    </span>
  );
}
