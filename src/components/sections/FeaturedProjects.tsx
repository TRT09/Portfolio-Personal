import { Eyebrow } from "@/components/ui/Badge";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { caseStudies } from "@/content/projects";

export function FeaturedProjects() {
  return (
    <section id="projects" className="section-py border-t border-hairline">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <Eyebrow>Featured Projects</Eyebrow>
          <h2 className="mt-5 text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[2.5rem]">
            Deployments designed around real operators.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.65] text-ink-muted">
            Each case study walks through the operational problem, who makes
            the decisions, what constraints they face, and what was built so
            they can trust it enough to act — not just features on a dashboard.
          </p>
        </Reveal>

        <div className="mt-14 flex flex-col gap-7">
          {caseStudies.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <ProjectCard project={project} index={i + 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
