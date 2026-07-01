import { Eyebrow } from "@/components/ui/Badge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { personal } from "@/content/site";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { HiArrowUpRight } from "react-icons/hi2";

const links = [
  {
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
    icon: FiMail,
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/arydub-dev",
    href: personal.github,
    icon: FiGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com",
    href: personal.linkedin,
    icon: FiLinkedin,
    external: true,
  },
];

export function Contact() {
  return (
    <section id="contact" className="section-py border-t border-hairline">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-5 text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-[2.5rem]">
            Get in touch.
          </h2>
        </Reveal>

        <StaggerGroup
          className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline-strong bg-hairline sm:grid-cols-3"
          stagger={0.06}
        >
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <StaggerItem key={link.label}>
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="group flex h-full items-center justify-between gap-4 bg-paper-raised p-7 transition-colors duration-300 hover:bg-paper"
                >
                  <span className="flex items-center gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline-strong text-ink-muted transition-colors group-hover:border-ink group-hover:text-ink">
                      <Icon size={16} />
                    </span>
                    <span>
                      <span className="block text-[14.5px] font-semibold text-ink">
                        {link.label}
                      </span>
                      <span className="block text-[12.5px] text-ink-faint">
                        {link.value}
                      </span>
                    </span>
                  </span>
                  <HiArrowUpRight
                    size={16}
                    className="text-ink-faint transition-colors group-hover:text-ink"
                  />
                </a>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
