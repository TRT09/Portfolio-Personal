import { Eyebrow } from "@/components/ui/Badge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { currentlyBuilding } from "@/content/currentlyBuilding";

export function CurrentlyBuilding() {
  return (
    <section id="building" className="section-py border-t border-hairline">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <Eyebrow>Currently Building</Eyebrow>
          <h2 className="mt-5 text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[2.5rem]">
            Work in progress.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.65] text-ink-muted">
            These are projects under active development — unfinished by design.
            They're where I'm learning, testing ideas, and figuring out the
            parts I haven't solved yet.
          </p>
        </Reveal>

        <StaggerGroup
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2"
          stagger={0.06}
        >
          {currentlyBuilding.map((project) => (
            <StaggerItem key={project.name}>
              <div className="flex h-full flex-col rounded-2xl border border-dashed border-hairline-strong bg-paper-raised p-7 transition-all duration-300 hover:-translate-y-1 hover:border-solid hover:shadow-[0_24px_50px_-30px_rgba(11,14,20,0.25)]">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[1.15rem] font-semibold tracking-[-0.015em] text-ink">
                    {project.name}
                  </h3>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-hairline-strong bg-paper px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-faint">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-bright opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal-bright" />
                    </span>
                    {project.status}
                  </span>
                </div>

                <p className="mt-3 text-[14px] leading-[1.65] text-ink-muted">
                  {project.description}
                </p>

                <div className="mt-5 border-t border-hairline pt-4">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-faint">
                    Current focus
                  </span>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-muted">
                    {project.focus}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-hairline bg-paper px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
