"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { caseStudies } from "@/content/projects";
import { AnchorLink } from "@/components/ui/AnchorLink";

const stack = ["next.js", "react", "typescript", "fastapi", "postgresql", "swift"];

type Entry = { cmd: string; out: ReactNode };

const script: Entry[] = [
  { cmd: "whoami", out: "aryan dubey · it & technology" },
  {
    cmd: "cat stack.txt",
    out: (
      <span className="flex flex-wrap gap-x-2">
        {stack.map((s, i) => (
          <span key={s}>
            {s}
            {i < stack.length - 1 && <span className="text-ink-faint"> ·</span>}
          </span>
        ))}
      </span>
    ),
  },
  {
    cmd: "ls ~/shipped",
    out: (
      <span className="flex flex-wrap gap-x-6">
        {caseStudies.map((p) => (
          <AnchorLink
            key={p.slug}
            href={`/#project-${p.slug}`}
            className="text-ink underline decoration-white/20 underline-offset-4 transition-colors hover:text-signal hover:decoration-signal"
          >
            {p.slug}/
          </AnchorLink>
        ))}
      </span>
    ),
  },
];

const START_DELAY = 1100;
const CHAR_MS = 55;
const OUTPUT_PAUSE = 380;

function Caret() {
  return <span className="caret ml-0.5 inline-block h-[14px] w-[7px] translate-y-[2px] bg-signal" />;
}

/**
 * Terminal-style identity card. Commands type themselves out once on load;
 * height is reserved up front so nothing shifts while it types.
 */
export function TerminalCard() {
  const reduce = useReducedMotion();
  const [step, setLine] = useState(-1);
  const [chars, setChars] = useState(0);
  const [showOut, setShowOut] = useState(false);

  useEffect(() => {
    if (reduce) return;
    let t: ReturnType<typeof setTimeout>;
    const line = step;
    if (line === -1) {
      t = setTimeout(() => setLine(0), START_DELAY);
    } else if (line < script.length) {
      const cmd = script[line].cmd;
      if (chars < cmd.length) {
        t = setTimeout(() => setChars((c) => c + 1), CHAR_MS + Math.random() * 40);
      } else if (!showOut) {
        t = setTimeout(() => setShowOut(true), 160);
      } else {
        t = setTimeout(() => {
          setLine((l) => l + 1);
          setChars(0);
          setShowOut(false);
        }, OUTPUT_PAUSE);
      }
    }
    return () => clearTimeout(t);
  }, [step, chars, showOut, reduce]);

  const line = reduce ? script.length : step;
  const done = line >= script.length;

  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-px rounded-[18px] bg-[linear-gradient(140deg,rgba(200,240,60,0.35),transparent_35%,transparent_70%,rgba(255,255,255,0.08))]"
      />
      <div className="relative overflow-hidden rounded-[17px] border border-hairline bg-[#0d0d0f]/95 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-2 border-b border-hairline px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="ml-3 font-mono text-[11px] text-ink-faint">aryan@dev — ~/portfolio</span>
          <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
            <span className={`h-1.5 w-1.5 rounded-full ${done ? "bg-signal" : "bg-amber"} transition-colors`} />
            {done ? "ready" : "running"}
          </span>
        </div>

        <div
          className="space-y-1.5 px-5 py-5 font-mono text-[12.5px] leading-[1.75] text-ink-muted sm:text-[13px]"
          role="group"
          aria-label="Developer summary"
        >
          {script.map((entry, idx) => {
            const typed = idx < line ? entry.cmd : idx === line ? entry.cmd.slice(0, chars) : "";
            const visible = idx <= line;
            const outVisible = idx < line || (idx === line && showOut);
            return (
              <div key={entry.cmd} className={visible ? "" : "invisible"}>
                <div>
                  <span className="text-signal">❯</span>{" "}
                  <span className="text-ink">{visible ? typed : entry.cmd}</span>
                  {idx === line && !showOut && <Caret />}
                </div>
                <motion.div
                  initial={false}
                  animate={{ opacity: outVisible ? 1 : 0, y: outVisible ? 0 : 4 }}
                  transition={{ duration: 0.35 }}
                  className="pb-2"
                  aria-hidden={!outVisible}
                >
                  {entry.out}
                </motion.div>
              </div>
            );
          })}
          <div className={done ? "" : "invisible"}>
            <span className="text-signal">❯</span> <Caret />
          </div>
        </div>
      </div>
    </div>
  );
}
