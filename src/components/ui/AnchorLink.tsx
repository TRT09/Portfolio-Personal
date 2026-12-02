"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { scrollToId } from "@/components/motion/SmoothScrollProvider";

/**
 * Link to a homepage section ("/#work"). On the homepage it scrolls
 * smoothly in place; from any other route it navigates normally.
 */
export function AnchorLink({
  href,
  onClick,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const [path, hash] = href.split("#");
    if (!hash) return;
    const samePage = path === "" || path === window.location.pathname;
    if (samePage && scrollToId(hash)) e.preventDefault();
  }

  return <a href={href} onClick={handleClick} {...rest} />;
}
