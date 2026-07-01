import { Eyebrow } from "@/components/ui/Badge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import {
  deploymentIntro,
  deploymentPillars,
  defaultRolloutPhases,
} from "@/content/deployment";

export function DeploymentApproach() {
  return (
    <section
      id="deployment"
      className="section-py border-t border-hairline bg-paper-raised/60"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <Eyebrow>Deployment Approach</Eyebrow>
            <h2 className="mt-5 text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[2.5rem]">
              How I take software from idea to something operators use.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-ink-muted">
              {deploymentIntro}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-hairline-strong bg-paper-raised p-6 lg:p-8">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
                Typical rollout
              </h3>
              <ol className="mt-5 space-y-4">
                {defaultRolloutPhases.map((step) => (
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

        <StaggerGroup
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline-strong bg-hairline sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.05}
        >
          {deploymentPillars.map((pillar, i) => (
            <StaggerItem key={pillar.title}>
              <div className="h-full bg-paper-raised p-7">
                <span className="font-mono text-[12px] text-ink-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-[15px] font-semibold tracking-[-0.01em] text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-ink-muted">
                  {pillar.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
