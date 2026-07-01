import { Eyebrow } from "@/components/ui/Badge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { skillCategories } from "@/content/skills";

export function Skills() {
  return (
    <section id="skills" className="section-py border-t border-hairline">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <Eyebrow>Skills</Eyebrow>
          <h2 className="mt-5 text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[2.5rem]">
            Organized by where it lives in the system.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.65] text-ink-muted">
            Grouped from the language up through the enterprise concepts that
            shape how a platform is designed.
          </p>
        </Reveal>

        <StaggerGroup
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.06}
        >
          {skillCategories.map((cat) => (
            <StaggerItem key={cat.category}>
              <div className="group h-full rounded-2xl border border-hairline-strong bg-paper-raised p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(11,14,20,0.25)]">
                <div className="flex items-center justify-between">
                  <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-ink">
                    {cat.category}
                  </h3>
                  <span className="font-mono text-[11px] text-ink-faint">
                    {String(cat.items.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-hairline bg-paper px-2.5 py-1.5 text-[12.5px] text-ink-muted transition-colors group-hover:border-hairline-strong"
                    >
                      {item}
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
