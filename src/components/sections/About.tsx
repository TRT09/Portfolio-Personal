import Image from "next/image";
import { Eyebrow } from "@/components/ui/Badge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { personal } from "@/content/site";

const traits = [
  {
    title: "Bridges business & technology",
    text: "I start with how the operation works and who owns each decision, then translate that into requirements and systems engineers can build.",
  },
  {
    title: "Structured problem solver",
    text: "I break ambiguous problems into clear, answerable steps and plan delivery in phases, so each stage earns trust before the next.",
  },
  {
    title: "Hands-on technical depth",
    text: "I've designed and built real systems myself — web platforms, APIs, databases and a native Mac app — so I can lead technical conversations credibly.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-py border-t border-hairline">
      <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-[220px_1fr] lg:gap-20">
        <Reveal>
          <Eyebrow index="01">About</Eyebrow>
          <figure className="mt-8 flex items-center gap-5 lg:block">
            <div className="group relative w-28 shrink-0 sm:w-32 lg:w-[200px]">
              <div
                aria-hidden
                className="absolute -inset-[5px] rounded-full bg-[conic-gradient(from_210deg,rgba(200,240,60,0.55),transparent_30%,transparent_70%,rgba(255,255,255,0.18))] opacity-70 transition-opacity duration-700 group-hover:opacity-100"
              />
              <div className="relative overflow-hidden rounded-full bg-paper p-[3px]">
                <Image
                  src="/images/aryan-dubey.webp"
                  alt="Portrait of Aryan Dubey, smiling, in a denim shirt"
                  width={560}
                  height={560}
                  sizes="(min-width: 1024px) 200px, 128px"
                  className="aspect-square w-full rounded-full object-cover grayscale-[35%] transition-[filter,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
            </div>
            <figcaption className="font-mono text-[12px] leading-relaxed text-ink-faint lg:mt-7">
              <span className="block text-ink-muted">{personal.name}</span>
              {personal.education.degree}
              <br />
              {personal.education.school}
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Reveal>
            <h2
              id="about-title"
              className="max-w-[24ch] text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.03em] text-ink"
            >
              <TextReveal
                stagger={0.025}
                segments={[
                  { text: "I'm Aryan. I work where business operations meet technology" },
                  {
                    text: "and turn messy, real-world problems into systems people can rely on.",
                    className: "text-ink-faint",
                  },
                ]}
              />
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="mt-10 grid max-w-[46rem] grid-cols-1 gap-6 text-[16px] leading-[1.75] text-ink-muted sm:grid-cols-2 sm:gap-10">
            <p>
              I&apos;m interested in how organizations actually run: where decisions get made,
              where information gets stuck, and how the right technology makes the whole
              operation clearer. That&apos;s what led me to build platforms for supply-chain
              and emergency operations.
            </p>
            <p>
              I&apos;m looking for a role in IT and technology management where I can work
              with stakeholders, shape requirements and lead delivery, while staying close
              enough to the technology to make sound decisions about it.
            </p>
          </Reveal>

          <StaggerGroup className="mt-16 grid grid-cols-1 border-t border-hairline sm:grid-cols-3">
            {traits.map((t, i) => (
              <StaggerItem
                key={t.title}
                className="group border-b border-hairline py-7 sm:border-b-0 sm:border-r sm:px-7 sm:first:pl-0 sm:last:border-r-0"
              >
                <span className="font-mono text-[11px] text-ink-faint transition-colors duration-300 group-hover:text-signal">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-[17px] font-medium tracking-[-0.015em] text-ink">
                  {t.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-ink-muted">{t.text}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
