"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";

let lenisInstance: Lenis | null = null;

/**
 * Scrolls to an in-page section. Uses Lenis when it's running (smooth),
 * otherwise falls back to native scrolling (reduced motion / touch).
 * Returns false when the target isn't on this page so callers can let
 * the browser navigate normally.
 */
export function scrollToId(id: string): boolean {
  const el = id === "top" ? document.body : document.getElementById(id);
  if (!el) return false;
  if (lenisInstance) {
    // Lenis honours the CSS scroll-padding-top set on <html> (nav height).
    lenisInstance.scrollTo(id === "top" ? 0 : el);
  } else if (id === "top") {
    window.scrollTo({ top: 0 });
  } else {
    el.scrollIntoView();
  }
  history.replaceState(null, "", id === "top" ? "/" : `#${id}`);
  return true;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisInstance = lenis;

    let rafId = requestAnimationFrame(function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
