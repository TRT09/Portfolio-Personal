import { Eyebrow } from "@/components/ui/Badge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { whyEnterpriseIntro, whyEnterpriseThemes } from "@/content/whyEnterprise";

export function WhyEnterprise() {
  return (
    <section id="why" className="section-py border-t border-hairline bg-paper-raised/60">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <Eyebrow>Why Enterprise Software</Eyebrow>
          <h2 className="mt-5 text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[2.5rem]">
            The problems worth solving are operational.
          </h2>
          <p className="mt-5 text-[16px] leading-[1.7] text-ink-muted">
            {whyEnterpriseIntro}
          </p>
        </Reveal>

        <StaggerGroup
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.05}
        >
          {whyEnterpriseThemes.map((theme) => (
            <StaggerItem key={theme.title}>
              <div className="h-full rounded-2xl border border-hairline-strong bg-paper-raised p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(11,14,20,0.25)]">
                <h3 className="text-[15.5px] font-semibold tracking-[-0.01em] text-ink">
                  {theme.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.65] text-ink-muted">
                  {theme.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
