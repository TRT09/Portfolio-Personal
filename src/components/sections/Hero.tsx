"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Badge";
import { Magnetic } from "@/components/motion/Magnetic";
import { personal } from "@/content/site";
import { HiArrowRight } from "react-icons/hi";
import { HiArrowDown } from "react-icons/hi2";
import { FiGithub, FiMail } from "react-icons/fi";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: easeOutExpo },
  };
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28"
    >
      {/* Ambient gradient field */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-12%] h-[560px] w-[920px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(24,80,58,0.08),transparent)]" />
        <div className="absolute right-[-10%] top-[18%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(168,118,47,0.06),transparent)]" />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.4]"
          aria-hidden
        >
          <defs>
            <pattern
              id="grid"
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 56 0 L 0 0 0 56"
                fill="none"
                stroke="var(--color-hairline)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,var(--color-paper)_92%)]" />
      </div>

      <div className="container-page relative grid grid-cols-1 gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        {/* Left: headline */}
        <div>
          <motion.div {...fadeUp(0)}>
            <Eyebrow>{personal.education.school}</Eyebrow>
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-6 text-[2.6rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-[3.4rem] lg:text-[3.85rem]"
          >
            Building software for{" "}
            <span className="relative inline-block">
              <span className="relative z-10">complex operational</span>
            </span>{" "}
            environments.
          </motion.h1>

          <motion.p
            {...fadeUp(0.18)}
            className="mt-7 max-w-[36rem] text-[17px] leading-[1.6] text-ink-muted"
          >
            {personal.subheadline}
          </motion.p>

          <motion.div
            {...fadeUp(0.28)}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <Button href="#projects" size="lg" icon={<HiArrowRight />}>
                View Projects
              </Button>
            </Magnetic>
            <Button
              href={personal.github}
              external
              variant="secondary"
              size="lg"
              icon={<FiGithub />}
              iconPosition="left"
            >
              GitHub
            </Button>
            <Button
              href="#contact"
              variant="ghost"
              size="lg"
              icon={<FiMail />}
              iconPosition="left"
            >
              Contact
            </Button>
          </motion.div>

          <motion.div
            {...fadeUp(0.38)}
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-hairline pt-7 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint"
          >
            <span>Stakeholder workflows</span>
            <span className="hidden sm:inline">·</span>
            <span>Phased deployment</span>
            <span className="hidden sm:inline">·</span>
            <span>Decision support</span>
          </motion.div>
        </div>

        {/* Right: mission-control style status panel */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: easeOutExpo }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[22px] border border-hairline-strong bg-paper-raised shadow-[0_30px_70px_-30px_rgba(11,14,20,0.25)]">
            <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-alert/60" />
                <span className="h-2 w-2 rounded-full bg-amber/60" />
                <span className="h-2 w-2 rounded-full bg-signal-bright/70" />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
                Mission Control
              </span>
            </div>

            <div className="grid grid-cols-2 gap-px bg-hairline">
              {[
                { label: "Operators modeled", value: "6", suffix: "+" },
                { label: "Deployable platforms", value: "2", suffix: "" },
                { label: "Decision workflows", value: "10", suffix: "+" },
                { label: "Demo stand-up", value: "<60", suffix: "s" },
              ].map((stat) => (
                <div key={stat.label} className="bg-paper-raised p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                    {stat.label}
                  </div>
                  <div className="mt-2 font-mono text-[28px] font-medium tracking-[-0.02em] text-ink">
                    {stat.value}
                    <span className="text-[16px] text-ink-faint">
                      {stat.suffix}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-hairline px-5 py-4">
              <div className="flex items-center gap-2 font-mono text-[11px] text-ink-faint">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-bright opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal-bright" />
                </span>
                <span className="text-ink-muted">Live situation report</span>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
                Two deployable operational platforms — supply chain intelligence
                and emergency response coordination — each designed around the
                operators who depend on them.
              </p>
            </div>
          </div>

          <div className="absolute -bottom-5 -right-5 -z-10 h-full w-full rounded-[22px] border border-hairline-strong bg-paper opacity-50" />
        </motion.div>
      </div>

      <motion.a
        href="#projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1, ease: easeOutExpo }}
        aria-label="Scroll to projects"
        className="container-page mt-16 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint transition-colors hover:text-ink md:flex"
      >
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-hairline-strong"
        >
          <HiArrowDown size={13} />
        </motion.span>
        Scroll to explore
      </motion.a>
    </section>
  );
}
