"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import { nav, personal } from "@/content/site";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { Button } from "@/components/ui/Button";
import { Monogram } from "@/components/ui/Monogram";
import { cn } from "@/lib/utils";

function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState("top");

  useEffect(() => {
    if (!enabled) return;
    function update() {
      // The active section is the last one whose top has passed 40% of the viewport.
      const line = window.innerHeight * 0.4;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom, the last section is active.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids, enabled]);

  return active;
}

const sectionIds = nav.map((n) => n.id);

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds, isHome);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-signal"
        style={{ scaleX: progress }}
      />
      <div
        className={cn(
          "border-b transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "border-hairline bg-[#0a0a0b]/75 backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent"
        )}
      >
        <div className="container-page flex h-16 items-center justify-between">
          <AnchorLink
            href="/#top"
            className="group flex items-center gap-3"
            aria-label={`${personal.name} — home`}
          >
            <Monogram className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[-6deg]" />
            <span className="hidden text-[14px] font-medium tracking-[-0.01em] text-ink sm:inline">
              {personal.name}
            </span>
          </AnchorLink>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const isActive = isHome && active === item.id;
                return (
                  <li key={item.id}>
                    <AnchorLink
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative isolate block rounded-full px-3.5 py-1.5 text-[13.5px] transition-colors duration-300",
                        isActive ? "text-ink" : "text-ink-faint hover:text-ink"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]"
                          transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        />
                      )}
                      {item.label}
                    </AnchorLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              href="/#contact"
              anchor
              size="sm"
              icon={<HiArrowUpRight size={13} />}
              className="hidden sm:inline-flex"
            >
              Contact Me
            </Button>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-hairline-strong md:hidden"
            >
              <span
                className={cn(
                  "absolute h-px w-4 bg-ink transition-transform duration-300",
                  open ? "rotate-45" : "-translate-y-[3px]"
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-4 bg-ink transition-transform duration-300",
                  open ? "-rotate-45" : "translate-y-[3px]"
                )}
              />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-hairline bg-[#0a0a0b]/95 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile" className="container-page flex flex-col py-4">
              {nav.map((item, i) => (
                <AnchorLink
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between border-b border-hairline py-4 text-[22px] font-medium tracking-[-0.02em] text-ink last:border-0"
                >
                  {item.label}
                  <span className="font-mono text-[11px] text-ink-faint">
                    0{i + 1}
                  </span>
                </AnchorLink>
              ))}
              <Button
                href="/#contact"
                anchor
                onClick={() => setOpen(false)}
                icon={<HiArrowUpRight size={14} />}
                className="mt-5 w-full"
              >
                Contact Me
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
