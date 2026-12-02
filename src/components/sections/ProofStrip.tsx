"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal";

/** Every figure here is verifiable from the projects on this page. */
type Proof = { value?: number; text?: string; label: string; note: string };

const proof: Proof[] = [
  { value: 3, label: "Products delivered", note: "Taken from problem definition to a working product" },
  { value: 2, label: "Operational domains", note: "Supply-chain operations and emergency management" },
  { text: "Business + IT", label: "Perspective", note: "Requirements, workflows and stakeholders, plus the systems behind them" },
  { value: 35, label: "Automated tests", note: "Quality built in: Motion's gesture engine, verified without a camera" },
];

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduce) {
      ref.current.textContent = String(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {to}
    </span>
  );
}

export function ProofStrip() {
  return (
    <section aria-label="At a glance" className="pb-4">
      <div className="container-page">
        <StaggerGroup
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline lg:grid-cols-4"
          stagger={0.07}
        >
          {proof.map((p) => (
            <StaggerItem key={p.label} className="bg-paper p-6 sm:p-8">
              <div className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
                {p.value !== undefined ? <CountUp to={p.value} /> : p.text}
              </div>
              <div className="text-label mt-4 text-signal">{p.label}</div>
              <p className="mt-2 max-w-[16rem] text-[13.5px] leading-[1.55] text-ink-muted">
                {p.note}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
