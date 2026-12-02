"use client";

import { useRef, type PointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { Magnetic } from "@/components/motion/Magnetic";
import { HiArrowUpRight, HiArrowDown } from "react-icons/hi2";
import { Button } from "@/components/ui/Button";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { TerminalCard } from "@/components/sections/TerminalCard";
import { personal } from "@/content/site";

const ease = [0.16, 1, 0.3, 1] as const;

const headlineMuted = ["From", "business", "problem"];
const headlineStrong = ["to", "working", "solution."];

function Word({ children, i, strong }: { children: string; i: number; strong?: boolean }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      <motion.span
        className={`inline-block origin-bottom-left ${strong ? "text-ink" : "text-ink-faint"}`}
        initial={{ y: "110%", rotate: 5 }}
        animate={{ y: "0%", rotate: 0 }}
        transition={{ duration: 0.9, delay: 0.15 + i * 0.055, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  };
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.1]);
  const terminalY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  // Cursor-following light that brightens the grid under the pointer.
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const gridMask = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, #000 0%, transparent 100%)`;
  const glow = useMotionTemplate`radial-gradient(500px circle at ${mx}px ${my}px, rgba(200,240,60,0.06), transparent 70%)`;

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  }

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        mx.set(-1000);
        my.set(-1000);
      }}
      className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-40 md:pb-32 lg:pt-44"
    >
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <motion.div
          className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(200,240,60,0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgba(200,240,60,0.22)_1px,transparent_1px)] [background-size:64px_64px]"
          style={{ maskImage: gridMask, WebkitMaskImage: gridMask }}
        />
        <motion.div className="absolute inset-0" style={{ background: glow }} />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(200,240,60,0.07),transparent)]" />
        <div className="noise absolute inset-0" />
      </div>

      <div className="container-page">
        <motion.p {...fadeUp(0)} className="text-label flex items-center gap-3 text-ink-muted">
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-60 [animation-duration:2.4s]" />
            <span className="relative h-2 w-2 rounded-full bg-signal" />
          </span>
          {personal.intro}
        </motion.p>

        <motion.h1
          id="hero-title"
          style={{ y: headlineY, opacity: headlineOpacity }}
          className="text-display mt-7 max-w-[18ch] text-[clamp(2.5rem,7.6vw,6rem)]"
        >
          <span className="visually-hidden">{personal.headline}</span>
          <span aria-hidden>
            {headlineMuted.map((w, i) => (
              <span key={w}>
                <Word i={i}>{w}</Word>{" "}
              </span>
            ))}
            <br />
            {headlineStrong.map((w, i) => (
              <span key={w}>
                <Word i={headlineMuted.length + i} strong>
                  {w}
                </Word>{" "}
              </span>
            ))}
          </span>
        </motion.h1>

        <div className="mt-12 grid grid-cols-1 gap-14 lg:mt-16 lg:grid-cols-[1fr_minmax(0,500px)] lg:items-end lg:gap-20">
          <div>
            <motion.p
              {...fadeUp(0.55)}
              className="max-w-[34rem] text-[17px] leading-[1.65] text-ink-muted sm:text-[18px]"
            >
              {personal.description}
            </motion.p>

            <motion.div {...fadeUp(0.65)} className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button href="/#work" anchor size="lg" icon={<HiArrowUpRight size={15} />}>
                  Explore My Work
                </Button>
              </Magnetic>
              <Magnetic>
                <Button href="/#contact" anchor size="lg" variant="secondary">
                  Contact Me
                </Button>
              </Magnetic>
            </motion.div>

            <motion.div {...fadeUp(0.75)} className="mt-10 flex items-center gap-5">
              <SocialLinks />
              <span className="h-px w-10 bg-hairline-strong" aria-hidden />
              <span className="font-mono text-[12px] text-ink-faint">
                Open to IT &amp; technology management roles
              </span>
            </motion.div>
          </div>

          <motion.div style={{ y: terminalY }}>
            <motion.div
              initial={{ opacity: 0, y: 40, rotateX: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.5, ease }}
              style={{ transformPerspective: 1200 }}
            >
              <TerminalCard />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="container-page mt-20 hidden md:block"
      >
        <AnchorLink
          href="/#about"
          className="text-label inline-flex items-center gap-3 text-ink-faint transition-colors hover:text-ink"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline-strong">
            <HiArrowDown size={13} />
          </span>
          Scroll
        </AnchorLink>
      </motion.div>
    </section>
  );
}
