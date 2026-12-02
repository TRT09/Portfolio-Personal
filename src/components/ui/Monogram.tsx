import { cn } from "@/lib/utils";

export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-flex h-8 w-8 items-center justify-center rounded-[9px] bg-signal font-sans text-[13px] font-bold tracking-[-0.06em] text-[#0a0a0b]",
        className
      )}
    >
      AD
    </span>
  );
}
