"use client";

import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { ChatMessage, ChatWindow } from "@/components/chat/ChatWindow";
import { Robot } from "@/components/illustrations/Robot";
import { Cartridge } from "@/components/ui/Cartridge";
import { parts } from "@/content/parts";
import type { PartId } from "@/content/types";
import { cn } from "@/lib/cn";

type WorkbenchProps = {
  /** Background layers behind the robot. */
  scenery: ReactNode;
  /** The headline block above the robot. */
  children: ReactNode;
};

/**
 * The interactive scene on the landing page. Parts on the bench plug into the
 * robot, and the chat below shows what the plugged-in parts would do.
 */
export function Workbench({ scenery, children }: WorkbenchProps) {
  // Kept in the order they were plugged in, so new chat lines land at the end.
  const [installed, setInstalled] = useState<PartId[]>(["community", "moderation"]);
  const scene = useRef<HTMLDivElement>(null);

  function toggle(id: PartId) {
    setInstalled((current) => (current.includes(id) ? current.filter((other) => other !== id) : [...current, id]));
  }

  function lookAtPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !scene.current) return;
    const box = scene.current.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 2 - 1;
    const y = ((event.clientY - box.top) / box.height) * 2 - 1;
    scene.current.style.setProperty("--look-x", x.toFixed(2));
    scene.current.style.setProperty("--look-y", y.toFixed(2));
  }

  return (
    <>
      <div ref={scene} onPointerMove={lookAtPointer} className="pegboard relative isolate overflow-hidden">
        {scenery}
        {children}
        <Robot installed={new Set(installed)} className="pointer-events-none relative z-20 mx-auto mt-6 -mb-16 block w-[min(92vw,480px)]" />
        <div className="relative z-10 bg-wood pt-20 pb-7 shadow-[inset_0_14px_0_#f2ab72]">
          <ul aria-label="Parts on the bench" className="wrap grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {parts.map((part) => {
              const active = installed.includes(part.id);
              return (
                <li key={part.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    aria-label={`${part.name}: ${active ? "unplug" : "plug in"}`}
                    onClick={() => toggle(part.id)}
                    className="group relative block w-full rounded-xl focus-visible:outline-ink"
                  >
                    <Cartridge
                      part={part}
                      className={cn("transition duration-300", active ? "-translate-y-6 scale-90 opacity-0" : "group-hover:-translate-y-1.5")}
                    />
                    <span
                      className={cn(
                        "absolute inset-0 grid place-items-center rounded-xl border-2 border-dashed border-ink/45 text-sm leading-tight font-semibold text-ink transition",
                        active ? "group-hover:bg-ink/10" : "opacity-0",
                      )}
                    >
                      Unplug {part.name.toLowerCase()}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div aria-hidden="true" className="relative z-10 h-4 bg-wood-dark" />
      </div>
      <BenchChat installed={installed} />
    </>
  );
}

function BenchChat({ installed }: { installed: PartId[] }) {
  const log = useRef<HTMLDivElement>(null);
  const empty = installed.length === 0;

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [installed]);

  return (
    <div className="bg-board-deep">
      <div className="wrap grid items-center gap-10 py-20 md:py-28 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="font-display text-4xl leading-[1.05] md:text-[56px]">Plug in a part. Watch the chat change.</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed opacity-80">
            Each part is meant to stand on its own. Skip the ones you don&rsquo;t need, and your server never sees them.
          </p>
          <p aria-live="polite" className="mt-6 text-lg font-semibold text-marigold">
            {installed.length} of {parts.length} parts plugged in
          </p>
        </div>
        <ChatWindow channel="general" note="Preview of planned features">
          <div ref={log} tabIndex={0} role="log" aria-label="Example conversation" className="h-[430px] space-y-6 overflow-y-auto p-6">
            {empty ? (
              <p className="grid h-full place-items-center text-center text-lg text-muted">
                Nothing plugged in.
                <br />
                The bot is online and keeping very quiet.
              </p>
            ) : (
              installed.flatMap((id) => {
                const part = parts.find((candidate) => candidate.id === id);
                return part ? part.demo.map((line, index) => <ChatMessage key={`${id}-${index}`} line={line} accent={part.color} />) : [];
              })
            )}
          </div>
        </ChatWindow>
      </div>
    </div>
  );
}
