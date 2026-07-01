import { personal, nav } from "@/content/site";
import { StatusReadout } from "@/components/ui/StatusReadout";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="container-page flex flex-col gap-10 py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-[14px] font-semibold tracking-[-0.01em] text-ink">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[12px] font-mono text-paper">
                {personal.initials}
              </span>
              {personal.name}
            </div>
            <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-ink-faint">
              {personal.education.degree}, {personal.education.school}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-2">
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="text-[13.5px] text-ink-muted hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline-strong text-ink-muted transition-colors hover:border-ink hover:text-ink"
            >
              <FiGithub size={15} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline-strong text-ink-muted transition-colors hover:border-ink hover:text-ink"
            >
              <FiLinkedin size={15} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline-strong text-ink-muted transition-colors hover:border-ink hover:text-ink"
            >
              <FiMail size={15} />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
          <p className="text-[12.5px] text-ink-faint">
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
          <StatusReadout />
        </div>
      </div>
    </footer>
  );
}
