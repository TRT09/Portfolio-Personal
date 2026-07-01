import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { principles } from "@/content/principles";

export function EngineeringPrinciples() {
  return (
    <section
      id="principles"
      className="section-py border-t border-hairline bg-ink"
    >
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/40">
            <span className="h-1.5 w-1.5 rounded-full bg-signal-bright" />
            Engineering Principles
          </div>
          <h2 className="mt-5 text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.025em] text-paper sm:text-[2.5rem]">
            The ideas I keep coming back to.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.65] text-paper/60">
            Not rules I inherited — convictions I keep arriving at, the ones that
            shape how I approach a system before I write any of it.
          </p>
        </Reveal>

        <StaggerGroup
          className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 sm:grid-cols-2"
          stagger={0.04}
        >
          {principles.map((p) => (
            <StaggerItem key={p.title}>
              <div className="group flex h-full flex-col bg-ink p-7 transition-colors duration-300 hover:bg-paper/[0.03] lg:p-9">
                <span className="font-mono text-[12px] tracking-[0.04em] text-signal-bright/70">
                  {p.index}
                </span>
                <h3 className="mt-4 text-[16.5px] font-semibold leading-[1.3] tracking-[-0.01em] text-paper">
                  {p.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.65] text-paper/55">
                  {p.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
