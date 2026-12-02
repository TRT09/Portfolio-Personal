import { HiArrowUp } from "react-icons/hi2";
import { personal } from "@/content/site";
import { Monogram } from "@/components/ui/Monogram";
import { AnchorLink } from "@/components/ui/AnchorLink";

const links = [
  { label: "GitHub", href: personal.github, external: true },
  { label: "LinkedIn", href: personal.linkedin, external: true },
  { label: "Email", href: `mailto:${personal.email}`, external: false },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline">
      <div className="container-page flex flex-col gap-10 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Monogram />
          <div>
            <p className="text-[14px] font-medium tracking-[-0.01em] text-ink">{personal.name}</p>
            <p className="text-[13px] text-ink-faint">Designed &amp; built with curiosity.</p>
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target={l.external ? "_blank" : undefined}
                  rel={l.external ? "noopener noreferrer" : undefined}
                  className="text-[13.5px] text-ink-muted transition-colors hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-between gap-6 md:justify-end">
          <p className="font-mono text-[12px] text-ink-faint">© {year}</p>
          <AnchorLink
            href="/#top"
            aria-label="Back to top"
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-hairline-strong text-ink-muted transition-colors duration-300 hover:border-signal/50 hover:text-signal"
          >
            <HiArrowUp
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </AnchorLink>
        </div>
      </div>
    </footer>
  );
}
