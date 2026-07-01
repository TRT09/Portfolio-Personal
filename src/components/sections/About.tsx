import { Eyebrow } from "@/components/ui/Badge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";

const concepts: { title: string; description: string }[] = [
  {
    title: "Stakeholder mapping",
    description:
      "I start by identifying who owns each decision, what they need to see, and what happens if the system is wrong.",
  },
  {
    title: "Workflow decomposition",
    description:
      "Ambiguous operational problems get broken into concrete loops — intake, unify, assess, decide, act — so each step can be deployed and validated.",
  },
  {
    title: "Operational intelligence",
    description:
      "Turning fragmented data into one trustworthy picture is the foundation every downstream recommendation depends on.",
  },
  {
    title: "Phased value delivery",
    description:
      "I ship trust before automation — a read-only picture first, then scoring, then recommendations, then workflow automation.",
  },
  {
    title: "Explainability under pressure",
    description:
      "Operators and executives need to defend decisions. Every signal should trace back to the data and logic that produced it.",
  },
  {
    title: "Adoption & trust",
    description:
      "Software only works if people use it. I design for where adoption breaks down — unclear outputs, wrong role views, or black-box recommendations.",
  },
  {
    title: "AI-assisted decision support",
    description:
      "AI summarizes, explains, and accelerates — but deterministic logic owns the decision path so accountability stays with the operator.",
  },
  {
    title: "Integration reality",
    description:
      "Real deployments meet organizations where their data lives — through documented APIs and configurable connectors, stated honestly.",
  },
];

export function About() {
  return (
    <section id="about" className="section-py border-t border-hairline">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <Eyebrow>How I Think</Eyebrow>
            <h2 className="mt-5 max-w-sm text-[2rem] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
              I start with the operation, not the code.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-5 text-[16px] leading-[1.75] text-ink-muted">
              <p>
                I enjoy understanding how organizations operate before thinking
                about technology. Whether the problem involves supply chains,
                emergency response, healthcare operations, or enterprise
                workflows, I like learning how people make decisions, where
                bottlenecks exist, and how software can simplify those
                processes.
              </p>
              <p>
                What interests me most is the deployment side — how teams
                actually use software, where adoption breaks down, and what it
                takes to make a system trustworthy in someone else&apos;s
                workflow. Building the platform is necessary; making it useful to
                the person accountable for the outcome is the harder part.
              </p>
              <p>
                My focus is on connecting business operations, data, and
                technology so operators can make faster, better-informed
                decisions — with outputs they can explain and defend.
              </p>
              <p className="text-ink">
                Good software starts with understanding people, workflows, and
                operational challenges rather than writing code first.
              </p>
            </div>
          </Reveal>
        </div>

        <StaggerGroup
          className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline-strong bg-hairline sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.04}
        >
          {concepts.map((c) => (
            <StaggerItem key={c.title}>
              <div className="h-full bg-paper-raised p-6">
                <h3 className="text-[14.5px] font-semibold tracking-[-0.01em] text-ink">
                  {c.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-ink-muted">
                  {c.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
