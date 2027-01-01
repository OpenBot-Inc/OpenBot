"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

/** A single shell command with a copy button. */
export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can be blocked. The command is still selectable.
    }
  }

  return (
    <div className="flex items-center gap-2 rounded-xl bg-ink py-2 pr-2 pl-4 text-paper">
      <code className="min-w-0 flex-1 overflow-x-auto py-1 font-mono text-[13px] whitespace-nowrap">{command}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : `Copy command: ${command}`}
        className="grid size-9 shrink-0 place-items-center rounded-lg transition hover:bg-paper/15"
      >
        {copied ? <Check className="size-4 text-mint" /> : <Copy className="size-4" />}
      </button>
    </div>
  );
}
