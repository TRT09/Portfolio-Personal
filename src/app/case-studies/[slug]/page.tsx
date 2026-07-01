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
    description: project.summary,
    openGraph: { title: project.name, description: project.summary },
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

  const accentTone = project.accent === "green" ? "signal" : "amber";

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-28 md:pt-32">
        {/* Header */}
        <section className="container-page">
          <Reveal>
            <a
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink-muted hover:text-ink"
            >
              <HiArrowLeft size={14} /> Back to projects
            </a>

            <div className="mt-6 flex items-center gap-3">
              <Badge tone={accentTone}>{project.tagline}</Badge>
            </div>

            <h1 className="mt-5 text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-[3.2rem]">
              {project.name}
            </h1>
            <p className="mt-5 max-w-3xl text-[16px] leading-[1.7] text-ink-muted">
              {project.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <Button href={project.liveUrl} external icon={<HiArrowUpRight />}>
                  Live Demo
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
              aspect="16/8"
            />
          </Reveal>
        </section>

        {/* Problem */}
        <section className="section-py border-t border-hairline">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>The Problem</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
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

        {/* Solution */}
        <section className="section-py border-t border-hairline bg-paper-raised/60">
          <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <Eyebrow>The Solution</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
                One platform, one operational picture.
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
        <section className="section-py border-t border-hairline">
          <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <Eyebrow>Deployment Context</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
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

        {/* Operators */}
        <section className="section-py border-t border-hairline bg-paper-raised/60">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Operators & Decisions</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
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

        {/* Deployment stories */}
        <section className="section-py border-t border-hairline">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Deployment Stories</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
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

        {/* Current Features */}
        <section className="section-py border-t border-hairline">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Current Features</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
                What it does today.
              </h2>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((f) => (
                <StaggerItem key={f.title}>
                  <div className="h-full rounded-2xl border border-hairline-strong bg-paper-raised p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(11,14,20,0.25)]">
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

        {/* Screenshots */}
        <section className="section-py border-t border-hairline bg-paper-raised/60">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Screenshots</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
                What it looks like.
              </h2>
              {!project.galleryScreenshots?.length && (
                <p className="mt-3 text-[14px] text-ink-faint">
                  Placeholders — drop real screenshots into{" "}
                  <code className="rounded bg-ink/[0.05] px-1.5 py-0.5 font-mono text-[12.5px]">
                    /public/projects/{project.slug}/
                  </code>{" "}
                  and set the{" "}
                  <code className="rounded bg-ink/[0.05] px-1.5 py-0.5 font-mono text-[12.5px]">
                    src
                  </code>{" "}
                  on each frame.
                </p>
              )}
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.galleryScreenshots?.length ? (
                project.galleryScreenshots.map((shot, i) => (
                  <Reveal
                    key={shot.src}
                    delay={i * 0.06}
                    className={
                      project.galleryScreenshots!.length === 1
                        ? "md:col-span-2"
                        : undefined
                    }
                  >
                    <ScreenshotFrame
                      src={shot.src}
                      alt={shot.alt}
                      label={shot.label}
                    />
                  </Reveal>
                ))
              ) : (
                <>
                  <Reveal>
                    <ScreenshotFrame
                      alt={`${project.name} dashboard view`}
                      label="Dashboard"
                    />
                  </Reveal>
                  <Reveal delay={0.06}>
                    <ScreenshotFrame
                      alt={`${project.name} operational view`}
                      label="Operations"
                    />
                  </Reveal>
                  <Reveal delay={0.12}>
                    <ScreenshotFrame
                      alt={`${project.name} simulation view`}
                      label="Simulation"
                    />
                  </Reveal>
                  <Reveal delay={0.18}>
                    <ScreenshotFrame
                      alt={`${project.name} reporting view`}
                      label="Reporting"
                    />
                  </Reveal>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Architecture */}
        <section className="section-py border-t border-hairline">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Architecture</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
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

            <Reveal delay={0.15}>
              <div className="mt-8 rounded-xl border border-hairline bg-paper-raised p-5 lg:p-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
                  On integrations
                </h3>
                <p className="mt-3 max-w-3xl text-[13.5px] leading-[1.7] text-ink-muted">
                  {project.integrationNote}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Technology */}
        <section className="section-py border-t border-hairline bg-paper-raised/60">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Technology</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
                The stack it's built on.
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
              <Eyebrow>Technical Challenges</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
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

        {/* Business Value */}
        <section className="section-py border-t border-hairline bg-paper-raised/60">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Business Value</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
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

        {/* Deployment constraints */}
        <section className="section-py border-t border-hairline">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Deployment Constraints</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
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

        {/* Adoption outcomes */}
        <section className="section-py border-t border-hairline bg-paper-raised/60">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Adoption Outcomes</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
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

        {/* Future Roadmap */}
        <section className="section-py border-t border-hairline">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Future Roadmap</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
                Where it's headed next.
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

        {/* Lessons Learned */}
        <section className="section-py border-t border-hairline bg-paper-raised/60">
          <div className="container-page">
            <Reveal className="max-w-xl">
              <Eyebrow>Lessons Learned</Eyebrow>
              <h2 className="mt-5 text-[1.9rem] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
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

        {/* Next project / CTA */}
        <section className="border-t border-hairline">
          <div className="container-page flex flex-col items-start justify-between gap-6 py-16 sm:flex-row sm:items-center">
            <div>
              <Eyebrow>Keep exploring</Eyebrow>
              <h3 className="mt-3 text-[1.6rem] font-semibold tracking-[-0.02em] text-ink">
                See the other platform
              </h3>
            </div>
            <Button
              href={`/case-studies/${
                caseStudies.find((c) => c.slug !== project.slug)?.slug
              }`}
              icon={<HiArrowUpRight />}
            >
              {caseStudies.find((c) => c.slug !== project.slug)?.name}
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
