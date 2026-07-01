"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { nav, personal } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { StatusReadout } from "@/components/ui/StatusReadout";
import { cn } from "@/lib/utils";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:px-6 md:pt-5">
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "flex w-full max-w-[1100px] items-center justify-between rounded-full border transition-all duration-500",
          scrolled
            ? "border-hairline-strong bg-paper-raised/80 px-4 py-2.5 shadow-[0_8px_30px_-10px_rgba(11,14,20,0.12)] backdrop-blur-xl"
            : "border-transparent bg-transparent px-4 py-3"
        )}
      >
        <Link
          href="#top"
          className="flex items-center gap-2 text-[14px] font-semibold tracking-[-0.01em] text-ink"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[12px] font-mono text-paper">
            {personal.initials}
          </span>
          <span className="hidden sm:inline">{personal.name}</span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {nav
            .filter((item) => item.href !== "#contact")
            .map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="whitespace-nowrap text-[13px] font-medium text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <StatusReadout compact className="hidden xl:flex" />
          <Button href="#contact" size="sm" variant="primary">
            Contact
          </Button>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full text-ink md:hidden"
        >
          {open ? <HiOutlineX size={20} /> : <HiOutlineMenu size={20} />}
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-4 right-4 top-[72px] z-50 rounded-2xl border border-hairline-strong bg-paper-raised p-5 shadow-xl md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {nav.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-ink-muted hover:bg-ink/[0.04] hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 border-t border-hairline pt-4">
                <Button href="#contact" className="w-full" onClick={() => setOpen(false)}>
                  Contact
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
