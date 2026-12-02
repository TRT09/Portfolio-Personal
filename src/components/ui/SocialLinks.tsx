import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { socials } from "@/content/site";
import { cn } from "@/lib/utils";

const icons = { github: FiGithub, linkedin: FiLinkedin, mail: FiMail };

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socials.map((s) => {
        const Icon = icons[s.icon];
        return (
          <li key={s.label}>
            <a
              href={s.href}
              target={s.external ? "_blank" : undefined}
              rel={s.external ? "noopener noreferrer" : undefined}
              aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline-strong text-ink-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-signal/50 hover:text-signal"
            >
              <Icon size={16} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
