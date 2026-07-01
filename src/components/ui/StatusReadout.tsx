"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * The site's signature element: a persistent operational status readout.
 * Mirrors the "Mission Control" status language of the actual products
 * this portfolio showcases (live health scores, uptime, system state).
 */
export function StatusReadout({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      setUptime(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const mins = Math.floor(uptime / 60)
    .toString()
    .padStart(2, "0");
  const secs = (uptime % 60).toString().padStart(2, "0");

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-ink-faint",
        className
      )}
      aria-label="Site status: operational"
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-bright opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal-bright" />
      </span>
      <span className="text-ink-muted">SYS.STATUS</span>
      <span className="text-ink-faint">·</span>
      <span className="text-signal">OPERATIONAL</span>
      {!compact && (
        <>
          <span className="text-ink-faint">·</span>
          <span className="tabular-nums">{mins}:{secs}</span>
        </>
      )}
    </div>
  );
}
