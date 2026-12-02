import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AnchorLink } from "@/components/ui/AnchorLink";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  /** Opens in a new tab */
  external?: boolean;
  /** In-page section link ("/#work") with smooth scroll */
  anchor?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
};

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-signal text-[#0a0a0b] border border-signal hover:bg-white hover:border-white",
  secondary:
    "bg-white/[0.03] text-ink border border-hairline-strong hover:border-white/30 hover:bg-white/[0.06]",
  ghost:
    "bg-transparent text-ink-muted border border-transparent hover:text-ink hover:bg-white/[0.04]",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px] gap-1.5",
  md: "h-11 px-5 text-[14px] gap-2",
  lg: "h-12 px-6 text-[15px] gap-2",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  icon,
  iconPosition = "right",
  external,
  anchor,
  onClick,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "group/btn inline-flex items-center justify-center rounded-full font-medium tracking-[-0.01em] whitespace-nowrap select-none",
    "transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98]",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const content = (
    <>
      {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <span className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:-translate-y-px group-hover/btn:translate-x-0.5">
          {icon}
        </span>
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  if (anchor) {
    return (
      <AnchorLink href={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </AnchorLink>
    );
  }

  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
