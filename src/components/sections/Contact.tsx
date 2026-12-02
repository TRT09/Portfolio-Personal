import { HiArrowUpRight } from "react-icons/hi2";
import { Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { personal } from "@/content/site";

const links = [
  { label: "GitHub", value: `github.com/${personal.githubHandle}`, href: personal.github },
  { label: "LinkedIn", value: "in/aryan-d", href: personal.linkedin },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden border-t border-hairline section-py"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -bottom-1/2 left-1/2 h-[700px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(200,240,60,0.08),transparent)]" />
      </div>

      <div className="container-page">
        <Reveal>
          <Eyebrow index="04">Contact</Eyebrow>
          <h2
            id="contact-title"
            className="text-display mt-8 max-w-[20ch] text-[clamp(2.5rem,6.4vw,5.25rem)]"
          >
            <TextReveal
              stagger={0.06}
              segments={[
                { text: "Hiring for an IT or", br: true },
                { text: "technology role?", br: true },
                { text: "Let's talk.", className: "text-signal" },
              ]}
            />
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_minmax(0,30rem)] lg:items-end">
          <Reveal delay={0.05}>
            <p className="max-w-[32rem] text-[17px] leading-[1.7] text-ink-muted">
              I&apos;m looking to join a team in IT and technology management, where I can
              connect business operations with the systems that support them. I&apos;d welcome
              a conversation about your team and how I can contribute.
            </p>
            <div className="mt-9">
              <Magnetic>
                <Button
                  href={`mailto:${personal.email}`}
                  size="lg"
                  icon={<HiArrowUpRight size={15} />}
                >
                  Email Me
                </Button>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="divide-y divide-hairline border-y border-hairline">
              <li className="flex items-center justify-between gap-4 py-5">
                <div className="min-w-0">
                  <span className="text-label text-ink-faint">Email</span>
                  <a
                    href={`mailto:${personal.email}`}
                    className="mt-1.5 block truncate text-[17px] tracking-[-0.01em] text-ink transition-colors hover:text-signal sm:text-[19px]"
                  >
                    {personal.email}
                  </a>
                </div>
                <CopyEmail email={personal.email} />
              </li>
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span className="min-w-0">
                      <span className="text-label block text-ink-faint">{l.label}</span>
                      <span className="mt-1.5 block truncate text-[17px] tracking-[-0.01em] text-ink transition-colors group-hover:text-signal sm:text-[19px]">
                        {l.value}
                      </span>
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline-strong text-ink-muted transition-all duration-300 group-hover:rotate-45 group-hover:border-signal/50 group-hover:text-signal">
                      <HiArrowUpRight size={15} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
