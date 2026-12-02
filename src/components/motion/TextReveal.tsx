"use client";

import { motion } from "framer-motion";
import { Fragment } from "react";

export type TextSegment = { text: string; className?: string; br?: boolean };

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Masked word-by-word reveal for display headings. Each word slides up
 * from behind a clip. Screen readers get the plain sentence.
 */
export function TextReveal({
  segments,
  delay = 0,
  stagger = 0.045,
  inView = true,
}: {
  segments: TextSegment[];
  delay?: number;
  stagger?: number;
  /** false = animate on mount (hero), true = when scrolled into view */
  inView?: boolean;
}) {
  const plain = segments.map((s) => s.text).join(" ");

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const word = {
    hidden: { y: "110%", rotate: 4 },
    visible: { y: "0%", rotate: 0, transition: { duration: 0.95, ease } },
  };

  return (
    <>
      <span className="visually-hidden">{plain}</span>
      <motion.span
        aria-hidden
        className="block"
        variants={container}
        initial="hidden"
        {...(inView
          ? { whileInView: "visible", viewport: { once: true, margin: "-12% 0px" } }
          : { animate: "visible" })}
      >
        {segments.map((seg, si) => (
          <Fragment key={si}>
            {seg.text.split(" ").map((w, wi) => {
              return (
                <Fragment key={`${si}-${wi}`}>
                  <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
                    <motion.span
                      variants={word}
                      className={`inline-block origin-bottom-left will-change-transform ${seg.className ?? ""}`}
                    >
                      {w}
                    </motion.span>
                  </span>{" "}
                </Fragment>
              );
            })}
            {seg.br && <br />}
          </Fragment>
        ))}
      </motion.span>
    </>
  );
}
