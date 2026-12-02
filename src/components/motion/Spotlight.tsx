"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Container with a soft light that follows the cursor. Used for the hero
 * background and skill cards. Purely decorative; no effect on touch.
 */
export function Spotlight({
  children,
  className,
  size = 380,
  color = "rgba(200,240,60,0.10)",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  size?: number;
  color?: string;
  as?: "div" | "li" | "section";
}) {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const bg = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, ${color}, transparent 70%)`;

  function move(e: PointerEvent<HTMLElement>) {
    if (e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  }

  const Comp = motion[as];

  return (
    <Comp
      ref={ref as never}
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(-1000);
        y.set(-1000);
      }}
      className={cn("group/spot relative", className)}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{ background: bg }}
      />
      <div className="relative z-[1] h-full">{children}</div>
    </Comp>
  );
}
