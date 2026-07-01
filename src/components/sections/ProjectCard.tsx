"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useRef, useState, type MouseEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/content/projects";
import { HiArrowUpRight } from "react-icons/hi2";
import { FiGithub } from "react-icons/fi";

const accentMap = {
  green: {
    bar: "bg-signal-bright",
    soft: "bg-signal-soft",
    text: "text-signal",
    glow: "rgba(47,143,94,0.12)",
  },
  amber: {
    bar: "bg-amber",
    soft: "bg-amber-soft",
    text: "text-amber",
    glow: "rgba(168,118,47,0.12)",
  },
};

export function ProjectCard({
  project,
  index,
}: {
  project: CaseStudy;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const accent = accentMap[project.accent];

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -3.5, y: px * 3.5 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1400px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
      className="group relative overflow-hidden rounded-[26px] border border-hairline-strong bg-paper-raised transition-shadow duration-500 will-change-transform hover:shadow-[0_40px_90px_-40px_rgba(11,14,20,0.3)]"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-90"
        style={{ background: accent.glow }}
      />

      <div className="relative grid grid-cols-1 gap-0 lg:grid-cols-[1fr_1fr]">
        {/* Visual / status mock side */}
        <div className="relative border-b border-hairline bg-[linear-gradient(135deg,rgba(11,14,20,0.02),transparent)] p-6 lg:border-b-0 lg:border-r lg:p-8">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
              {project.name} · Mission Control
            </span>
            <span className="flex h-1.5 w-1.5 rounded-full bg-signal-bright" />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-hairline bg-paper-raised/70 p-3"
              >
                <div className="font-mono text-[18px] font-medium tracking-[-0.01em] text-ink">
                  {m.value}
                </div>
                <div className="mt-1 text-[10px] leading-tight text-ink-faint">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-2">
            {project.features.slice(0, 3).map((f) => (
              <div
                key={f.title}
                className="flex items-center gap-2.5 rounded-lg border border-hairline bg-paper/60 px-3 py-2.5"
              >
                <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", accent.bar)} />
                <span className="truncate text-[12.5px] font-medium text-ink-muted">
                  {f.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Content side */}
        <div className="relative flex flex-col p-7 lg:p-9">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] text-ink-faint">
              0{index}
            </span>
            <Badge tone={project.accent === "green" ? "signal" : "amber"}>
              {project.category}
            </Badge>
          </div>

          <h3 className="mt-4 text-[1.9rem] font-semibold tracking-[-0.02em] text-ink">
            {project.name}
          </h3>
          <p className="mt-1.5 text-[14px] font-medium text-ink-muted">
            {project.tagline}
          </p>

          <p className="mt-4 text-[14.5px] leading-[1.65] text-ink-muted">
            {project.deploymentContext}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technology.slice(0, 5).map((item) => (
              <span
                key={item}
                className="rounded-md border border-hairline bg-paper px-2.5 py-1 font-mono text-[11px] text-ink-muted"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button href={`/case-studies/${project.slug}`} size="md" icon={<HiArrowUpRight />}>
              View Case Study
            </Button>
            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                external
                variant="secondary"
                size="md"
                icon={<HiArrowUpRight />}
              >
                Live Demo
              </Button>
            )}
            {project.githubUrl && !project.githubUrl.startsWith("TODO") && (
              <Button
                href={project.githubUrl}
                external
                variant="ghost"
                size="md"
                icon={<FiGithub />}
                iconPosition="left"
              >
                GitHub
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectCardLink({ project }: { project: CaseStudy }) {
  return (
    <Link href={`/case-studies/${project.slug}`} className="contents">
      <ProjectCard project={project} index={1} />
    </Link>
  );
}
