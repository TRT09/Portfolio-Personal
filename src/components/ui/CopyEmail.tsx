"use client";

import { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email copied" : "Copy email address"}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline-strong text-ink-muted transition-colors duration-300 hover:border-white/30 hover:text-ink"
    >
      {copied ? <FiCheck size={15} className="text-signal" /> : <FiCopy size={15} />}
      <span className="visually-hidden" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
