import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies, getCaseStudy } from "@/content/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { Badge, Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArchitectureDiagram } from "@/components/sections/ArchitectureDiagram";
import { ScreenshotFrame } from "@/components/sections/ScreenshotFrame";
import { HiArrowLeft, HiArrowUpRight } from "react-icons/hi2";
import { FiGithub } from "react-icons/fi";
import { HiOutlineDocumentText } from "react-icons/hi";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${project.tagline}`,
    description: project.shortDescription,
    alternates: { canonical: `/case-studies/${project.slug}` },
    openGraph: {
      title: `${project.name} — Case Study`,
      description: project.shortDescription,
      url: `/case-studies/${project.slug}`,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();

  const accentTone = project.accent === "amber" ? "amber" : "signal";
  const idx = caseStudies.findIndex((c) => c.slug === project.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const gallery =
    project.galleryScreenshots?.filter((g) => g.src !== project.heroScreenshot?.src) ?? [];

  return (
    <>
      <Navbar />
      <main id="main" className="flex-1 pt-28 md:pt-36">
        {/* Header */}
        <section className="container-page">
          <Reveal>
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink-muted hover:text-ink"
            >
              <HiArrowLeft size={14} /> Back to work
            </Link>

            <div className="mt-6 flex items-center gap-3">
              <Badge tone={accentTone}>{project.tagline}</Badge>
            </div>

            <h1 className="text-display mt-6 text-[clamp(3rem,8vw,6rem)]">
              {project.name}
            </h1>
            <p className="mt-5 max-w-3xl text-[16px] leading-[1.7] text-ink-muted">
              {project.summary}
            </p>
            {project.status && (
              <p className="mt-4 font-mono text-[12px] text-ink-faint">{project.status}</p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <Button href={project.liveUrl} external icon={<HiArrowUpRight />}>
                  {project.liveLabel ?? "View Live Project"}
                </Button>
              )}
              {project.githubUrl && !project.githubUrl.startsWith("TODO") && (
                <Button
                  href={project.githubUrl}
                  external
                  variant="secondary"
                  icon={<FiGithub />}
                  iconPosition="left"
                >
                  GitHub
                </Button>
              )}
              {project.docsUrl && (
                <Button
                  href={project.docsUrl}
                  external
                  variant="ghost"
                  icon={<HiOutlineDocumentText />}
                  iconPosition="left"
                >
                  Documentation
                </Button>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-12">
            <ScreenshotFrame
              src={project.heroScreenshot?.src}
              alt={project.heroScreenshot?.alt ?? `${project.name} dashboard`}
              label={project.heroScreenshot?.label ?? `${project.name} · Overview`}
              priority
            />
          </Reveal>
        </section>

        {/* Problem */}
        {project.problem?.length ? (
        <section className="section-py border-t border-hairline">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>The Problem</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                Why this is hard.
              </h2>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.problem.map((p) => (
                <StaggerItem key={p.title}>
                  <div className="h-full rounded-xl border border-hairline bg-paper-raised p-6">
                    <h3 className="text-[14.5px] font-semibold text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-muted">
                      {p.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
        ) : null}

        {/* Solution */}
        <section className="section-py border-t border-hairline bg-paper-raised/60">
          <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <Eyebrow>The Solution</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                {project.solutionTitle ?? "One platform, one operational picture."}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-ink-muted">
                {project.solution}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="space-y-4">
                {project.solutionPoints.map((point, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="font-mono text-[12px] text-ink-faint">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[14.5px] leading-[1.6] text-ink-muted">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Deployment context */}
        {project.deploymentContext && project.rolloutPhases?.length ? (
        <section className="section-py border-t border-hairline">
          <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <Eyebrow>Deployment Context</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                Built for operators, not demos.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-ink-muted">
                {project.deploymentContext}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-hairline-strong bg-paper-raised p-6 lg:p-8">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
                  Rollout phases
                </h3>
                <ol className="mt-5 space-y-4">
                  {project.rolloutPhases.map((step) => (
                    <li key={step.phase} className="flex gap-4">
                      <span className="font-mono text-[12px] text-signal">
                        {step.phase}
                      </span>
                      <span className="text-[14px] leading-[1.6] text-ink-muted">
                        {step.goal}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </section>
        ) : null}

        {/* Operators */}
        {project.operators?.length ? (
        <section className="section-py border-t border-hairline bg-paper-raised/60">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Operators & Decisions</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                Who uses this, and what&apos;s at stake.
              </h2>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {project.operators.map((op) => (
                <StaggerItem key={op.role}>
                  <div className="h-full rounded-2xl border border-hairline-strong bg-paper-raised p-6">
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                      {op.role}
                    </h3>
                    <p className="mt-3 text-[13px] leading-[1.6] text-ink-muted">
                      <span className="font-medium text-ink">Decision: </span>
                      {op.decision}
                    </p>
                    <p className="mt-2 text-[13px] leading-[1.6] text-ink-muted">
                      <span className="font-medium text-ink">Stakes: </span>
                      {op.stakes}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
        ) : null}

        {/* Deployment stories */}
        {project.deploymentStories?.length ? (
        <section className="section-py border-t border-hairline">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Deployment Stories</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                How the system earns trust in practice.
              </h2>
            </Reveal>

            <div className="mt-10 flex flex-col gap-6">
              {project.deploymentStories.map((story, i) => (
                <Reveal key={story.title} delay={i * 0.06}>
                  <div className="rounded-2xl border border-hairline-strong bg-paper-raised p-7 lg:p-9">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[1.15rem] font-semibold tracking-[-0.015em] text-ink">
                        {story.title}
                      </h3>
                      <span className="font-mono text-[12px] text-ink-faint">
                        {story.operator}
                      </span>
                    </div>
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-faint">
                          Situation
                        </span>
                        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-muted">
                          {story.situation}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-faint">
                          Constraint
                        </span>
                        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-muted">
                          {story.constraint}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-faint">
                          What shipped
                        </span>
                        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-muted">
                          {story.whatShipped}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-faint">
                          Why it matters
                        </span>
                        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-muted">
                          {story.whyItMatters}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        ) : null}

        {/* Current Features */}
        <section className="section-py border-t border-hairline">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Current Features</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                What it does today.
              </h2>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((f) => (
                <StaggerItem key={f.title}>
                  <div className="h-full rounded-2xl border border-hairline-strong bg-paper-raised p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                      {f.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-muted">
                      {f.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* Additional screenshots (only when there are more than the hero) */}
        {gallery.length > 0 && (
          <section className="section-py border-t border-hairline bg-paper-raised/60">
            <div className="container-page">
              <Reveal className="max-w-xl">
                <Eyebrow>Screenshots</Eyebrow>
                <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                  What it looks like.
                </h2>
              </Reveal>
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                {gallery.map((shot, i) => (
                  <Reveal
                    key={shot.src}
                    delay={i * 0.06}
                    className={gallery.length === 1 ? "md:col-span-2" : undefined}
                  >
                    <ScreenshotFrame src={shot.src} alt={shot.alt} label={shot.label} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Architecture */}
        <section className="section-py border-t border-hairline">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Architecture</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                A clean, layered, modular system.
              </h2>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <Reveal>
                <ArchitectureDiagram layers={project.architecture} accent={project.accent} />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline-strong bg-hairline sm:grid-cols-2">
                  {project.architectureNarrative.map((a) => (
                    <div key={a.title} className="h-full bg-paper-raised p-5">
                      <h3 className="text-[13.5px] font-semibold tracking-[-0.01em] text-ink">
                        {a.title}
                      </h3>
                      <p className="mt-2 text-[12.5px] leading-[1.6] text-ink-muted">
                        {a.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {project.integrationNote && (
            <Reveal delay={0.15}>
              <div className="mt-8 rounded-xl border border-hairline bg-paper-raised p-5 lg:p-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
                  {project.noteTitle ?? "On integrations"}
                </h3>
                <p className="mt-3 max-w-3xl text-[13.5px] leading-[1.7] text-ink-muted">
                  {project.integrationNote}
                </p>
              </div>
            </Reveal>
            )}
          </div>
        </section>

        {/* Technology */}
        <section className="section-py border-t border-hairline bg-paper-raised/60">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Technology</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                The stack it&apos;s built on.
              </h2>
            </Reveal>

            <StaggerGroup className="mt-8 flex flex-wrap gap-2.5" stagger={0.03}>
              {project.technology.map((t) => (
                <StaggerItem key={t}>
                  <span className="inline-flex items-center rounded-lg border border-hairline-strong bg-paper-raised px-3.5 py-2 font-mono text-[13px] text-ink-muted">
                    {t}
                  </span>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* Technical Challenges */}
        <section className="section-py border-t border-hairline">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>{project.challengesEyebrow ?? "Technical Challenges"}</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                The hard parts, and how I reasoned about them.
              </h2>
            </Reveal>

            <div className="mt-10 flex flex-col gap-5">
              {project.technicalChallenges.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.06}>
                  <div className="grid grid-cols-1 gap-4 rounded-2xl border border-hairline-strong bg-paper-raised p-7 lg:grid-cols-[0.4fr_1fr] lg:p-9">
                    <h3 className="text-[1.1rem] font-semibold tracking-[-0.015em] text-ink">
                      {c.title}
                    </h3>
                    <p className="text-[14.5px] leading-[1.7] text-ink-muted">
                      {c.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Testing & privacy (optional) */}
        {project.testing || project.privacy ? (
          <section className="section-py border-t border-hairline bg-paper-raised/60">
            <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
              {project.testing && (
                <Reveal>
                  <Eyebrow>Testing</Eyebrow>
                  <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                    {project.testing.title}
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.7] text-ink-muted">
                    {project.testing.intro}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {project.testing.points.map((t) => (
                      <li key={t} className="flex gap-3 text-[14.5px] leading-[1.6] text-ink-muted">
                        <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-signal" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
              {project.privacy && (
                <Reveal delay={0.08}>
                  <Eyebrow>Privacy &amp; UX</Eyebrow>
                  <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                    Nothing leaves the Mac.
                  </h2>
                  <div className="mt-6 flex flex-col gap-px overflow-hidden rounded-2xl border border-hairline-strong bg-hairline">
                    {project.privacy.map((item) => (
                      <div key={item.title} className="bg-paper-raised p-5">
                        <h3 className="text-[14px] font-semibold text-ink">{item.title}</h3>
                        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-muted">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        ) : null}

        {/* Business Value */}
        {project.businessValue?.length ? (
        <section className="section-py border-t border-hairline bg-paper-raised/60">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Business Value</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                Why it matters to an organization.
              </h2>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {project.businessValue.map((b) => (
                <StaggerItem key={b.title}>
                  <div className="h-full rounded-2xl border border-hairline-strong bg-paper-raised p-6">
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                      {b.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-muted">
                      {b.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
        ) : null}

        {/* Deployment constraints */}
        {project.deploymentConstraints?.length ? (
        <section className="section-py border-t border-hairline">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Deployment Constraints</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                What real organizations require.
              </h2>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {project.deploymentConstraints.map((c) => (
                <StaggerItem key={c.title}>
                  <div className="h-full rounded-2xl border border-hairline-strong bg-paper-raised p-6">
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                      {c.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-muted">
                      {c.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
        ) : null}

        {/* Adoption outcomes */}
        {project.adoptionOutcomes?.length ? (
        <section className="section-py border-t border-hairline bg-paper-raised/60">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Adoption Outcomes</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                What changes when the deployment works.
              </h2>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {project.adoptionOutcomes.map((o) => (
                <StaggerItem key={o.title}>
                  <div className="h-full rounded-2xl border border-hairline-strong bg-paper-raised p-6">
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                      {o.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-muted">
                      {o.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
        ) : null}

        {/* Future Roadmap */}
        {project.roadmap?.length ? (
        <section className="section-py border-t border-hairline">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Future Roadmap</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                Where it&apos;s headed next.
              </h2>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {project.roadmap.map((r) => (
                <StaggerItem key={r.title}>
                  <div className="h-full rounded-2xl border border-dashed border-hairline-strong bg-paper-raised p-6">
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                      {r.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-muted">
                      {r.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
        ) : null}

        {/* Lessons Learned */}
        {project.lessonsLearned?.length ? (
        <section className="section-py border-t border-hairline bg-paper-raised/60">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Lessons Learned</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-ink">
                What building it taught me.
              </h2>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {project.lessonsLearned.map((l, i) => (
                <Reveal key={l.title} delay={i * 0.06}>
                  <div className="h-full rounded-2xl border border-hairline-strong bg-paper-raised p-7">
                    <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                      {l.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.65] text-ink-muted">
                      {l.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        ) : null}

        {/* Next project / CTA */}
        <section className="border-t border-hairline">
          <div className="container-page flex flex-col items-start justify-between gap-6 py-16 sm:flex-row sm:items-center">
            <div>
              <Eyebrow>Next project</Eyebrow>
              <h3 className="mt-3 text-[1.6rem] font-semibold tracking-[-0.02em] text-ink">
                {next.name}
                <span className="text-ink-faint"> — {next.tagline}</span>
              </h3>
            </div>
            <Button href={`/case-studies/${next.slug}`} icon={<HiArrowUpRight />}>
              Read case study
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
