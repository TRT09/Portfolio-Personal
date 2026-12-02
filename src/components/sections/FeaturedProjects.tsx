import { caseStudies } from "@/content/projects";
import { Eyebrow } from "@/components/ui/Badge";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";

export function FeaturedProjects() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-py border-t border-hairline">
      <div className="container-page">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow index="02">Selected Work</Eyebrow>
            <h2
              id="work-title"
              className="text-display mt-6 text-[clamp(2.5rem,6vw,4.5rem)]"
            >
              <TextReveal
                segments={[
                  { text: "Real products,", br: true },
                  { text: "built end to end.", className: "text-ink-faint" },
                ]}
              />
            </h2>
          </div>
          <p className="max-w-[22rem] text-[15px] leading-[1.65] text-ink-muted">
            Each one started with a real operational problem. I scoped it, designed the
            system and delivered it — from requirements to a working product.
          </p>
        </Reveal>

        <div className="mt-20 flex flex-col gap-28 md:gap-36">
          {caseStudies.map((project, i) => (
            <ProjectShowcase key={project.slug} project={project} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
