import Image from "next/image";
import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";
import type { CaseStudy } from "@/content/projects";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { ScrollTilt } from "@/components/motion/ScrollTilt";
import { Tag } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const accents = {
  green: { glow: "rgba(200,240,60,0.16)", dot: "bg-signal" },
  amber: { glow: "rgba(245,180,84,0.16)", dot: "bg-amber" },
  mint: { glow: "rgba(159,227,189,0.16)", dot: "bg-[#9fe3bd]" },
};

const screenshotSizes: Record<string, { w: number; h: number }> = {
  atlasops: { w: 1024, h: 452 },
  "eocc-hq": { w: 1024, h: 499 },
  motion: { w: 2048, h: 1000 },
};

export function ProjectShowcase({ project, index }: { project: CaseStudy; index: number }) {
  const accent = accents[project.accent];
  const shot = project.heroScreenshot;
  const size = screenshotSizes[project.slug] ?? { w: 1024, h: 512 };
  const host = project.liveUrl?.replace(/^https?:\/\/(www\.)?/, "");

  return (
    <article id={`project-${project.slug}`} aria-labelledby={`${project.slug}-title`}>
      {/* Header */}
      <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-end lg:gap-16">
        <div>
          <div className="flex items-center gap-4 font-mono text-[12px] text-ink-faint">
            <span className="text-ink">{String(index).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-hairline-strong" aria-hidden />
            <span className="flex items-center gap-2 uppercase tracking-[0.12em]">
              <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} aria-hidden />
              {project.tagline}
            </span>
          </div>
          <h3
            id={`${project.slug}-title`}
            className="text-display mt-5 text-[clamp(2.75rem,7.5vw,6rem)]"
          >
            <TextReveal segments={[{ text: project.name }]} />
          </h3>
        </div>
        <p className="text-[16px] leading-[1.7] text-ink-muted">{project.shortDescription}</p>
      </Reveal>

      {/* Visual */}
      <ScrollTilt className="mt-10">
        <Link
          href={`/case-studies/${project.slug}`}
          aria-label={`Read the ${project.name} case study`}
          className="group relative block overflow-hidden rounded-[20px] border border-hairline bg-paper-raised sm:rounded-[28px]"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div
              className="absolute -top-1/3 left-1/2 h-[120%] w-[90%] -translate-x-1/2 rounded-full opacity-70 transition-opacity duration-700 group-hover:opacity-100"
              style={{ background: `radial-gradient(closest-side, ${accent.glow}, transparent)` }}
            />
            <div className="bg-grid absolute inset-0 opacity-60" />
          </div>

          <div className="relative px-3 pt-8 sm:px-10 sm:pt-14 lg:px-16 lg:pt-20">
            <div className="mx-auto max-w-[1024px] overflow-hidden rounded-t-[10px] border border-b-0 border-white/10 bg-[#0d0d0f] shadow-[0_-20px_80px_-30px_rgba(0,0,0,0.8)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 sm:rounded-t-[14px]">
              <div className="flex items-center gap-3 border-b border-white/[0.06] px-3 py-2 sm:px-4 sm:py-2.5">
                <div className="flex gap-1.5" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-white/10" />
                  <span className="h-2 w-2 rounded-full bg-white/10" />
                  <span className="h-2 w-2 rounded-full bg-white/10" />
                </div>
                {host && (
                  <span className="mx-auto truncate rounded-md bg-white/[0.04] px-3 py-0.5 font-mono text-[10.5px] text-ink-faint sm:px-8">
                    {host}
                  </span>
                )}
                <span className="w-[38px]" aria-hidden />
              </div>
              {shot && (
                <div className="overflow-hidden">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={size.w}
                    height={size.h}
                    sizes="(max-width: 1100px) 100vw, 1024px"
                    className="h-auto w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                  />
                </div>
              )}
            </div>
          </div>

          <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-hairline-strong bg-black/40 text-ink opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100 sm:right-6 sm:top-6">
            <HiArrowUpRight size={15} />
          </span>
        </Link>
      </ScrollTilt>

      {/* Details */}
      <Reveal delay={0.05} className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-[1.3fr_1fr_auto] md:gap-12">
        <div>
          <h4 className="text-label text-ink-faint">{project.problemLabel ?? "The problem"}</h4>
          <p className="mt-3 max-w-[36rem] text-[15px] leading-[1.7] text-ink-muted">
            {project.problemLine}
          </p>
        </div>
        <div>
          <h4 className="text-label text-ink-faint">Built with</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap items-start gap-3 md:flex-col md:items-stretch">
          {project.liveUrl && (
            <Button href={project.liveUrl} external icon={<HiArrowUpRight size={14} />}>
              {project.liveLabel ?? "View Live Project"}
            </Button>
          )}
          <Button
            href={`/case-studies/${project.slug}`}
            variant="secondary"
            icon={<HiArrowUpRight size={14} />}
          >
            View Case Study
          </Button>
        </div>
      </Reveal>
    </article>
  );
}
