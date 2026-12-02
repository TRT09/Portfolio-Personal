"use client";

import { motion } from "framer-motion";
import type { ArchitectureLayer } from "@/content/projects";

export function ArchitectureDiagram({
  layers,
  accent,
}: {
  layers: ArchitectureLayer[];
  accent: "green" | "amber" | "mint";
}) {
  const accentColor =
    accent === "amber" ? "var(--color-amber)" : accent === "mint" ? "#9fe3bd" : "var(--color-signal)";

  return (
    <div className="rounded-2xl border border-hairline-strong bg-paper-raised p-6 md:p-8">
      <div className="flex flex-col gap-3">
        {layers.map((layer, i) => (
          <motion.div
            key={layer.name}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4"
          >
            <div className="flex w-full items-center gap-4 rounded-xl border border-hairline bg-paper px-4 py-3.5">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ background: accentColor }}
              />
              <span className="font-mono text-[12.5px] font-medium text-ink">
                {layer.name}
              </span>
              <span className="ml-auto text-[12.5px] text-ink-faint">
                {layer.detail}
              </span>
            </div>
            {i < layers.length - 1 && (
              <span className="hidden font-mono text-ink-faint md:inline">
                ↓
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
