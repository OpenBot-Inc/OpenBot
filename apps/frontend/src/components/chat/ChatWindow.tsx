import { Hash } from "lucide-react";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/illustrations/LogoMark";
import { cn } from "@/lib/cn";
import type { ChatLine } from "@/content/types";

type ChatWindowProps = { channel: string; note?: string; className?: string; children: ReactNode };

/** A frame for mock conversations. Fill it with <ChatMessage>. */
export function ChatWindow({ channel, note, className, children }: ChatWindowProps) {
  return (
    <div className={cn("on-paper overflow-hidden rounded-3xl bg-paper text-ink", className)}>
      <div className="flex items-center gap-2 border-b-2 border-ink/10 px-6 py-4 font-semibold">
        <Hash aria-hidden="true" className="size-5 text-muted" />
        {channel}
        {note && <span className="ml-auto text-sm font-medium text-muted">{note}</span>}
      </div>
      {children}
    </div>
  );
}

const avatarColors = ["bg-sky", "bg-rose", "bg-mint", "bg-tomato"];

export function ChatMessage({ line, accent }: { line: ChatLine; accent?: string }) {
  return (
    <div className="flex animate-rise gap-3.5">
      {line.bot ? (
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-board">
          <LogoMark className="size-7" />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-xl font-display text-lg uppercase",
            avatarColors[line.author.length % avatarColors.length],
          )}
        >
          {line.author[0]}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-bold">
          {line.author}
          {line.bot && <span className="ml-2 rounded bg-board px-1.5 py-0.5 text-xs font-semibold text-paper">Bot</span>}
        </p>
        <p className="leading-snug break-words">{line.text}</p>
        {line.card && (
          <div className="mt-2 max-w-sm rounded-xl bg-paper-dim p-3.5">
            <p className="flex items-center gap-2 font-semibold">
              <span aria-hidden="true" className="size-3 rounded-sm" style={{ background: accent }} />
              {line.card.title}
            </p>
            <p className="mt-0.5 text-[15px] text-muted">{line.card.body}</p>
            {line.card.progress !== undefined && (
              <div className="mt-2.5 h-2.5 rounded-full bg-ink/12">
                <div className="h-full rounded-full" style={{ width: `${line.card.progress}%`, background: accent }} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
