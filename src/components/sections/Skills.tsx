import { skillCategories } from "@/content/skills";
import { Eyebrow } from "@/components/ui/Badge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Spotlight } from "@/components/motion/Spotlight";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-py border-t border-hairline">
      <div className="container-page">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow index="03">Skills</Eyebrow>
            <h2 id="skills-title" className="text-display mt-6 text-[clamp(2.5rem,6vw,4.5rem)]">
              <TextReveal segments={[{ text: "What I bring." }]} />
            </h2>
          </div>
          <p className="max-w-[22rem] text-[15px] leading-[1.65] text-ink-muted">
            Business analysis and delivery, backed by hands-on technical depth — and
            every item here is put to work in the projects above.
          </p>
        </Reveal>

        <StaggerGroup
          className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.05}
        >
          {skillCategories.map((cat, i) => (
            <StaggerItem key={cat.category} className="group h-full bg-paper transition-colors duration-500 hover:bg-paper-raised">
              <Spotlight size={320} className="h-full p-7 sm:p-8">
              <div className="flex items-baseline justify-between">
                <h3 className="text-[15px] font-medium tracking-[-0.01em] text-ink">
                  {cat.category}
                </h3>
                <span className="font-mono text-[11px] text-ink-faint transition-colors duration-300 group-hover:text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-hairline-strong px-2.5 py-1 font-mono text-[12px] text-ink-muted transition-colors duration-300 group-hover:border-white/15 group-hover:text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              </Spotlight>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
