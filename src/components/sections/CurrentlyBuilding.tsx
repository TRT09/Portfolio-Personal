import { currentlyBuilding } from "@/content/currentlyBuilding";
import { Reveal } from "@/components/motion/Reveal";

export function CurrentlyBuilding() {
  return (
    <section aria-labelledby="building-title" className="border-t border-hairline py-16 md:py-20">
      <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr] lg:gap-20">
        <Reveal>
          <h2 id="building-title" className="text-label flex items-center gap-3 text-ink-muted">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-50 [animation-duration:2.4s]" />
              <span className="relative h-2 w-2 rounded-full bg-signal" />
            </span>
            Currently working on
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <ul className="divide-y divide-hairline border-y border-hairline">
            {currentlyBuilding.map((item) => (
              <li
                key={item.name}
                className="group grid grid-cols-1 gap-1 py-5 sm:grid-cols-[minmax(0,18rem)_1fr] sm:gap-8"
              >
                <span className="text-[15px] font-medium tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-signal">
                  {item.name}
                </span>
                <span className="text-[14.5px] leading-[1.6] text-ink-muted">{item.note}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
